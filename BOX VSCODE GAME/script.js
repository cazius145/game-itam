const target = document.getElementById("target");
const gameArea = document.getElementById("gameArea");
const gameOverScreen = document.getElementById("gameOverScreen");

const levelText = document.getElementById("level");
const caughtText = document.getElementById("caught");
const timeText = document.getElementById("time");

const playerNameText = document.getElementById("playerName");
const highScoreText = document.getElementById("highScore");

// SOUND
const hitSound = new Audio("sounds/hit.mp3");
const moveSound = new Audio("sounds/move.mp3");
const gameOverSound = new Audio("sounds/gameover.mp3");

moveSound.loop = true;
moveSound.volume = 0.25;
hitSound.volume = 0.8;
gameOverSound.volume = 0.8;

// GAME STATE
let playerName = "";
let level = 1;
let caught = 0;
let timeLeft = 20;

let posX = 100;
let posY = 100;
let speed = 2;
let angle = Math.random() * Math.PI * 2;

let animationId;
let timerInterval;
let isRunning = false;

// MAX LEVEL
const maxLevel = 5;

// HIGH SCORE
let highScore = localStorage.getItem("highScore") || 0;
highScoreText.textContent = highScore;

// ASK NAME
function askName() {
  playerName = prompt("Masukkan nama kau 😈") || "Player";
  playerNameText.textContent = playerName;
}

// FULLSCREEN
function goFullscreen() {
  if (document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen();
  }
}

// GAME LOOP
function gameLoop() {
  if (!isRunning) return;

  const size = target.clientWidth;
  const maxX = gameArea.clientWidth - size;
  const maxY = gameArea.clientHeight - size;

  posX += Math.cos(angle) * speed;
  posY += Math.sin(angle) * speed;

  if (posX <= 0 || posX >= maxX) angle = Math.PI - angle;
  if (posY <= 0 || posY >= maxY) angle = -angle;

  target.style.left = posX + "px";
  target.style.top = posY + "px";

  animationId = requestAnimationFrame(gameLoop);
}

// TIMER
function startTimer() {
  clearInterval(timerInterval);
  timeLeft = 20;
  timeText.textContent = timeLeft;
  document.body.classList.remove("panic");

  timerInterval = setInterval(() => {
    timeLeft--;
    timeText.textContent = timeLeft;

    if (timeLeft <= 5) document.body.classList.add("panic");
    if (timeLeft <= 0) gameOver();
  }, 1000);
}

// HIT TARGET
function hitTarget() {
  hitSound.currentTime = 0;
  hitSound.play();

  caught++;
  caughtText.textContent = caught;

  const size = target.clientWidth;
  const maxX = gameArea.clientWidth - size;
  const maxY = gameArea.clientHeight - size;

  posX = Math.random() * maxX;
  posY = Math.random() * maxY;
  angle = Math.random() * Math.PI * 2;

  target.style.left = posX + "px";
  target.style.top = posY + "px";

  if (caught >= 5) nextLevel();
}

target.addEventListener("click", hitTarget);
target.addEventListener("touchstart", (e) => {
  e.preventDefault();
  hitTarget();
});

// NEXT LEVEL
function nextLevel() {
  if (level >= maxLevel) {
    gameOver();
    return;
  }

  level++;
  caught = 0;
  speed *= 1.5; // naik kelajuan

  levelText.textContent = level;
  caughtText.textContent = caught;

  startTimer();
}

// GAME OVER
function gameOver() {
  isRunning = false;
  cancelAnimationFrame(animationId);
  clearInterval(timerInterval);

  moveSound.pause();
  gameOverSound.play();
  document.body.classList.remove("panic");

  if (level > highScore) {
    highScore = level;
    localStorage.setItem("highScore", highScore);
    highScoreText.textContent = highScore;
  }

  gameOverScreen.style.display = "flex";
}

// START GAME
function startGame() {
  if (!playerName) askName();
  goFullscreen();

  gameOverScreen.style.display = "none";
  document.body.classList.remove("panic");

  level = 1;
  caught = 0;
  timeLeft = 20;

  speed = 2;
  angle = Math.random() * Math.PI * 2;
  posX = Math.random() * 200;
  posY = Math.random() * 200;

  levelText.textContent = level;
  caughtText.textContent = caught;

  isRunning = true;
  moveSound.currentTime = 0;
  moveSound.play();

  startTimer();
  gameLoop();
}
