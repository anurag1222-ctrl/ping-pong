const canvas = document.getElementById('pongCanvas');
const ctx = canvas.getContext('2d');

// Game settings
const paddleWidth = 15;
const paddleHeight = 100;
const ballSize = 15;
const playerX = 30;
const aiX = canvas.width - playerX - paddleWidth;

// Game objects
let playerY = (canvas.height - paddleHeight) / 2;
let aiY = (canvas.height - paddleHeight) / 2;
let ballX = canvas.width / 2 - ballSize / 2;
let ballY = canvas.height / 2 - ballSize / 2;
let ballSpeedX = 6 * (Math.random() < 0.5 ? 1 : -1);
let ballSpeedY = 4 * (Math.random() < 0.5 ? 1 : -1);

// Score
let playerScore = 0;
let aiScore = 0;

// Mouse control for player paddle
canvas.addEventListener('mousemove', (e) => {
  const rect = canvas.getBoundingClientRect();
  let mouseY = e.clientY - rect.top;
  playerY = mouseY - paddleHeight / 2;
  if (playerY < 0) playerY = 0;
  if (playerY + paddleHeight > canvas.height) playerY = canvas.height - paddleHeight;
});

function drawRect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawCircle(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2, false);
  ctx.closePath();
  ctx.fill();
}

function resetBall() {
  ballX = canvas.width / 2 - ballSize / 2;
  ballY = canvas.height / 2 - ballSize / 2;
  ballSpeedX = 6 * (Math.random() < 0.5 ? 1 : -1);
  ballSpeedY = 4 * (Math.random() < 0.5 ? 1 : -1);
}

function drawScore() {
  ctx.font = "32px Segoe UI, Arial";
  ctx.fillStyle = "#fff";
  ctx.fillText(playerScore, canvas.width / 4, 50);
  ctx.fillText(aiScore, canvas.width * 3 / 4, 50);
}

function drawNet() {
  ctx.strokeStyle = "#fff";
  ctx.setLineDash([10, 15]);
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2, 0);
  ctx.lineTo(canvas.width / 2, canvas.height);
  ctx.stroke();
  ctx.setLineDash([]);
}

function aiMove() {
  let aiCenter = aiY + paddleHeight / 2;
  if (aiCenter < ballY - 35) {
    aiY += 6;
  } else if (aiCenter > ballY + 35) {
    aiY -= 6;
  }
  // Clamp AI paddle
  if (aiY < 0) aiY = 0;
  if (aiY + paddleHeight > canvas.height) aiY = canvas.height - paddleHeight;
}

function updateBall() {
  ballX += ballSpeedX;
  ballY += ballSpeedY;

  // Top and bottom wall collision
  if (ballY <= 0 || ballY + ballSize >= canvas.height) {
    ballSpeedY = -ballSpeedY;
  }

  // Left paddle collision
  if (
    ballX <= playerX + paddleWidth &&
    ballY + ballSize > playerY &&
    ballY < playerY + paddleHeight
  ) {
    ballSpeedX = -ballSpeedX;
    // Add a little randomness to bounce
    ballSpeedY += (Math.random() - 0.5) * 2;
    ballX = playerX + paddleWidth; // Prevent sticking
  }

  // Right paddle collision (AI)
  if (
    ballX + ballSize >= aiX &&
    ballY + ballSize > aiY &&
    ballY < aiY + paddleHeight
  ) {
    ballSpeedX = -ballSpeedX;
    // Add a little randomness to bounce
    ballSpeedY += (Math.random() - 0.5) * 2;
    ballX = aiX - ballSize; // Prevent sticking
  }

  // Left wall (AI scores)
  if (ballX < 0) {
    aiScore++;
    resetBall();
  }

  // Right wall (Player scores)
  if (ballX + ballSize > canvas.width) {
    playerScore++;
    resetBall();
  }
}

function draw() {
  // Clear
  drawRect(0, 0, canvas.width, canvas.height, "#181818");
  drawNet();

  // Paddles
  drawRect(playerX, playerY, paddleWidth, paddleHeight, "#f39c12");
  drawRect(aiX, aiY, paddleWidth, paddleHeight, "#3498db");

  // Ball
  drawCircle(ballX + ballSize / 2, ballY + ballSize / 2, ballSize / 2, "#fff");

  drawScore();
}

function gameLoop() {
  aiMove();
  updateBall();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();