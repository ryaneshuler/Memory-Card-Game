// Define Game Data

const gameBoard = document.getElementById('game-board');
const restartBtn = document.getElementById('restart-btn');

const icons = ["🍎", "🍌", "🍇", "🍒", "🍍", "🥑", "🍓", "🍉"];
let cards = [...icons, ...icons]; // Duplicate icons for pairs

// Shuffle the cards function

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// Render the board

function createBoard() {
  gameBoard.innerHTML = ''; // clear previous game

  shuffle(cards).forEach(icon => {
    const card = document.createElement('div'); // dynamically creates each <div> card
    card.classList.add('card');
    card.textContent = icon;
    card.dataset.icon = icon;  // store the icon value for comparison
    card.addEventListener('click', flipCard);
    gameBoard.appendChild(card);
  })
}

createBoard();

// Flip Logic & Board Locking

let flippedCards = []; // Stores the two cards temporarily
let lockBoard = false; // Prevents player from flipping cards while two cards are flipped

function flipCard() {
  if (lockBoard || this.classList.contains('flipped')) return;
  this.classList.add('flipped');
  flippedCards.push(this);

  if (flippedCards.length === 2) {
    checkMatch();
  }
}

// Score & Matching Logic

let attempts = 0;
const scoreDisplay = document.createElement('p');
document.body.insertBefore(scoreDisplay, gameBoard);

function updateScore() {
  scoreDisplay.textContent = `Attempts: ${attempts}`;
}

updateScore();

function checkMatch() {
  if (flippedCards.length < 2) return;
  const [card1, card2] = flippedCards;
  console.log(card1, card2);
  attempts++;
  updateScore();

  if (card1.dataset.icon === card2.dataset.icon) {
    flippedCards = [];
    checkWin();
  } else {
    lockBoard = true;
    setTimeout(() => {
      card1.classList.remove('flipped');
      card2.classList.remove('flipped');
      flippedCards = [];
      lockBoard = false;
    }, 1000); // 1000 is one second, so 2000 would be 2 seconds
  }
}

checkMatch();

// Restart Button Functionality

restartBtn.addEventListener('click', () => {
  attempts = 0;
  updateScore();
  flippedCards = [];
  lockBoard = false;
  createBoard();
});

// Win Detection

function checkWin() {
  const allFlipped = [...document.querySelectorAll('.card')].every(card => card.classList.contains('flipped'));

  if (allFlipped) {
    setTimeout(() => alert(`You won in ${attempts} attempts!`), 1000);
  }
}