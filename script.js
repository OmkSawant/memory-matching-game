const emojis = ['🍎', '🍌', '🍇', '🍓', '🍒', '🥝', '🍍', '🥥'];
let cards = [...emojis, ...emojis];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matched = 0;
let timer = 0;
let timerInterval;

const board = document.getElementById('game-board');
const movesCounter = document.getElementById('moves');
const timerDisplay = document.getElementById('timer');
const popup = document.getElementById('popup');
const finalStats = document.getElementById('final-stats');

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function startTimer() {
  timer = 0;
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timer++;
    timerDisplay.textContent = timer;
  }, 1000);
}

function createBoard() {
  board.innerHTML = '';
  shuffle(cards);
  cards.forEach(emoji => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.emoji = emoji;
    card.textContent = '?';
    card.addEventListener('click', handleFlip);
    board.appendChild(card);
  });
}

function handleFlip() {
  if (lockBoard || this === firstCard) return;

  this.classList.add('flipped');
  this.textContent = this.dataset.emoji;

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  lockBoard = true;
  moves++;
  movesCounter.textContent = moves;

  if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
    matched += 2;
    resetCards();
    if (matched === cards.length) {
      clearInterval(timerInterval);
      finalStats.textContent = `You completed the game in ${moves} moves and ${timer} seconds.`;
      popup.style.display = 'flex';
    }
  } else {
    setTimeout(() => {
      firstCard.textContent = '?';
      secondCard.textContent = '?';
      firstCard.classList.remove('flipped');
      secondCard.classList.remove('flipped');
      resetCards();
    }, 1000);
  }
}

function resetCards() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

function restartGame() {
  moves = 0;
  matched = 0;
  movesCounter.textContent = 0;
  popup.style.display = 'none';
  createBoard();
  startTimer();
}

document.getElementById('restart-btn').addEventListener('click', restartGame);

// Start game on page load
createBoard();
startTimer();
