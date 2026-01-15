// Game constants
const canvas = document.getElementById('pong');
const ctx = canvas.getContext('2d');
const W = canvas.width, H = canvas.height;

// Paddle setup
const paddleWidth = 12, paddleHeight = 70, paddleSpeed = 6;
let leftPaddleY = H/2 - paddleHeight/2;
let rightPaddleY = H/2 - paddleHeight/2;

// Ball setup
let ballX = W/2, ballY = H/2;
let ballRadius = 10;
let ballSpeedX = Math.random() > 0.5 ? 4 : -4;
let ballSpeedY = (Math.random() - 0.5) * 6;

// Game state
let leftScore = 0, rightScore = 0;
const winningScore = 5;

// Controls
let upPressed = false, downPressed = false;

// Mouse controls left paddle
canvas.addEventListener('mousemove', (e) => {
  const rect = canvas.getBoundingClientRect();
  const y = e.clientY - rect.top;
  leftPaddleY = y - paddleHeight/2;
  leftPaddleY = Math.max(0, Math.min(H - paddleHeight, leftPaddleY));
});

// Arrow keys control left paddle
document.addEventListener('keydown', (e) => {
  if(e.code === 'ArrowUp') upPressed = true;
  if(e.code === 'ArrowDown') downPressed = true;
});
document.addEventListener('keyup', (e) => {
  if(e.code === 'ArrowUp') upPressed = false;
  if(e.code === 'ArrowDown') downPressed = false;
});

// Draw functions
function drawRect(x, y, w, h, color='#fff') {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}
function drawBall(x, y, r) {
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI*2);
  ctx.fill();
}
function drawCenterLine() {
  ctx.strokeStyle = '#666';
  ctx.setLineDash([8, 16]);
  ctx.beginPath();
  ctx.moveTo(W/2, 0);
  ctx.lineTo(W/2, H);
  ctx.stroke();
  ctx.setLineDash([]);
}
function draw() {
  ctx.clearRect(0, 0, W, H);
  drawCenterLine();
  drawRect(0, leftPaddleY, paddleWidth, paddleHeight); // Left
  drawRect(W - paddleWidth, rightPaddleY, paddleWidth, paddleHeight); // Right
  drawBall(ballX, ballY, ballRadius);
}

function updateScore() {
  document.getElementById('score').textContent = `${leftScore} : ${rightScore}`;
}

// Game mechanics
function resetBall(direction = 1) {
  ballX = W/2;
  ballY = H/2;
  ballSpeedX = (Math.random() > 0.5 ? 4 : -4) * direction;
  ballSpeedY = (Math.random() - 0.5) * 6;
}

function gameLoop() {
  // Move left paddle by keyboard
  if(upPressed) {
    leftPaddleY -= paddleSpeed;
    if(leftPaddleY < 0) leftPaddleY = 0;
  }
  if(downPressed) {
    leftPaddleY += paddleSpeed;
    if(leftPaddleY > H - paddleHeight) leftPaddleY = H - paddleHeight;
  }

  // Move computer paddle (right)
  let paddleCenter = rightPaddleY + paddleHeight/2;
  if(paddleCenter < ballY - 18) rightPaddleY += Math.min(4, ballY - paddleCenter);
  else if(paddleCenter > ballY + 18) rightPaddleY -= Math.min(4, paddleCenter - ballY);
  rightPaddleY = Math.max(0, Math.min(H-paddleHeight, rightPaddleY));

  // Move ball
  ballX += ballSpeedX;
  ballY += ballSpeedY;

  // Bounce top/bottom
  if(ballY - ballRadius < 0 || ballY + ballRadius > H){
    ballSpeedY = -ballSpeedY;
    ballY = Math.max(ballRadius, Math.min(H-ballRadius, ballY));
  }

  // Left paddle collision
  if(ballX - ballRadius < paddleWidth &&
     ballY > leftPaddleY &&
     ballY < leftPaddleY + paddleHeight) {
    ballSpeedX = -ballSpeedX * 1.07;
    let intersect = ballY - (leftPaddleY + paddleHeight/2);
    ballSpeedY += intersect * 0.15;
    ballX = paddleWidth + ballRadius;
  }

  // Right paddle collision
  if(ballX + ballRadius > W - paddleWidth &&
     ballY > rightPaddleY &&
     ballY < rightPaddleY + paddleHeight) {
    ballSpeedX = -ballSpeedX * 1.07;
    let intersect = ballY - (rightPaddleY + paddleHeight/2);
    ballSpeedY += intersect * 0.15;
    ballX = W - paddleWidth - ballRadius;
  }

  // Left miss
  if(ballX - ballRadius < 0) {
    rightScore++;
    updateScore();
    if(rightScore >= winningScore) {
      endGame('Computer');
      return;
    }
    resetBall(-1);
  }

  // Right miss
  if(ballX + ballRadius > W) {
    leftScore++;
    updateScore();
    if(leftScore >= winningScore) {
      endGame('Player');
      return;
    }
    resetBall(1);
  }

  draw();
  requestAnimationFrame(gameLoop);
}

function endGame(winner) {
  setTimeout(() => {
    if(confirm(`${winner} wins!\nPlay again?`)) {
      leftScore = rightScore = 0;
      updateScore();
      resetBall();
      gameLoop();
    }
  }, 100);
}

// Start game
updateScore();
draw();
setTimeout(gameLoop, 300);