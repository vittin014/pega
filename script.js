const holes = document.querySelectorAll('.hole');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const startBtn = document.getElementById('startBtn');

let score = 0;
let currentMole;
let timer = 30;
let moleTimer;
let countdownTimer;

function randomHole() {
  holes.forEach(hole => hole.classList.remove('mole'));
  const index = Math.floor(Math.random() * holes.length);
  currentMole = holes[index];
  currentMole.classList.add('mole');
}

function startGame() {
  score = 0;
  timer = 30;
  scoreDisplay.textContent = score;
  timeDisplay.textContent = timer;
  startBtn.disabled = true;

  moleTimer = setInterval(randomHole, 800);
  countdownTimer = setInterval(() => {
    timer--;
    timeDisplay.textContent = timer;
    if (timer <= 0) endGame();
  }, 1000);
}

function endGame() {
  clearInterval(moleTimer);
  clearInterval(countdownTimer);
  holes.forEach(hole => hole.classList.remove('mole'));
  alert(`⏰ Fim de jogo! Sua pontuação foi: ${score}`);
  startBtn.disabled = false;
}

holes.forEach(hole => {
  hole.addEventListener('click', () => {
    if (hole === currentMole) {
      score++;
      scoreDisplay.textContent = score;
      hole.classList.remove('mole');
    }
  });
});

startBtn.addEventListener('click', startGame);
