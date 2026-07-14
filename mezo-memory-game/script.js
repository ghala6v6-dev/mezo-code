const grid = document.querySelector('#memory-grid');
const timerDisplay = document.querySelector('#timer');
const movesDisplay = document.querySelector('#moves');
const matchesDisplay = document.querySelector('#matches');
const modal = document.querySelector('#win-modal');
const winScore = document.querySelector('#win-score');
const newGameButton = document.querySelector('#new-game');
const playAgainButton = document.querySelector('#play-again');

const cardImages = ['1', '2', '3', '4', '5', '6'];
let firstCard;
let secondCard;
let locked = false;
let moves = 0;
let matches = 0;
let seconds = 0;
let timer;
let gameStarted = false;

function shuffle(cards) {
  for (let index = cards.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [cards[index], cards[randomIndex]] = [cards[randomIndex], cards[index]];
  }
  return cards;
}

function formatTime(value) {
  return `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`;
}

function startTimer() {
  if (gameStarted) return;
  gameStarted = true;
  timer = window.setInterval(() => {
    seconds += 1;
    timerDisplay.textContent = formatTime(seconds);
  }, 1000);
}

function createCard(image) {
  const card = document.createElement('button');
  card.className = 'memory-card';
  card.type = 'button';
  card.dataset.image = image;
  card.setAttribute('aria-label', 'بطاقة ذاكرة مخفية');
  card.innerHTML = `
    <span class="card-inner">
      <span class="card-face card-back"><img src="images/card-back.png" alt="" /></span>
      <span class="card-face card-front"><img src="images/${image}.png" alt="رمز ميزو" /></span>
    </span>`;
  card.addEventListener('click', () => flipCard(card));
  return card;
}

function resetTurn() {
  [firstCard, secondCard] = [null, null];
  locked = false;
}

function checkForMatch() {
  const isMatch = firstCard.dataset.image === secondCard.dataset.image;
  if (isMatch) {
    firstCard.classList.replace('is-flipped', 'is-matched');
    secondCard.classList.replace('is-flipped', 'is-matched');
    matches += 1;
    matchesDisplay.textContent = `${matches} / 6`;
    resetTurn();
    if (matches === cardImages.length) {
      window.clearInterval(timer);
      winScore.textContent = `وقتك ${formatTime(seconds)} — ${moves} حركة`;
      window.setTimeout(() => { modal.hidden = false; playAgainButton.focus(); }, 550);
    }
    return;
  }

  locked = true;
  window.setTimeout(() => {
    firstCard.classList.remove('is-flipped');
    secondCard.classList.remove('is-flipped');
    firstCard.setAttribute('aria-label', 'بطاقة ذاكرة مخفية');
    secondCard.setAttribute('aria-label', 'بطاقة ذاكرة مخفية');
    resetTurn();
  }, 850);
}

function flipCard(card) {
  if (locked || card === firstCard || card.classList.contains('is-matched')) return;
  startTimer();
  card.classList.add('is-flipped');
  card.setAttribute('aria-label', 'بطاقة ذاكرة مكشوفة');
  if (!firstCard) {
    firstCard = card;
    return;
  }
  secondCard = card;
  moves += 1;
  movesDisplay.textContent = moves;
  checkForMatch();
}

function startGame() {
  window.clearInterval(timer);
  resetTurn();
  moves = 0;
  matches = 0;
  seconds = 0;
  gameStarted = false;
  movesDisplay.textContent = '0';
  matchesDisplay.textContent = '0 / 6';
  timerDisplay.textContent = '00:00';
  modal.hidden = true;
  grid.replaceChildren(...shuffle([...cardImages, ...cardImages]).map(createCard));
}

newGameButton.addEventListener('click', startGame);
playAgainButton.addEventListener('click', startGame);
startGame();
