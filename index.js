// Get references to HTML elements
let displayHead = document.querySelector("#display-el");
let cardsEle = document.querySelector("#card-el");
let sumEle = document.querySelector("#sum-el");
let startBtn = document.querySelector("#start-el");
let newCardBtn = document.querySelector("#newCard-el");

// Game state variables
let cards = [];
let sum = 0;
let hasBlackJack = false;
let isAlive = false;

// 🎴 Function to get a random card value
function getRandomCard() {
  let random = Math.floor(Math.random() * 13) + 1;
  if (random > 10) {
    return 10; // Jack, Queen, King = 10
  } else if (random === 1) {
    return 11; // Ace = 11
  } else {
    return random;
  }
}

// ▶️ Start game function
function startGame() {
  isAlive = true;
  hasBlackJack = false;
  // draw two cards
  let firstCard = getRandomCard();
  let secondCard = getRandomCard();
  cards = [firstCard, secondCard];
  sum = firstCard + secondCard;
  renderGame();
}

// 💬 Render (update UI)
function renderGame() {
  // Show all cards
  cardsEle.textContent = "Cards: " + cards.join(" ");
  // Show sum
  sumEle.textContent = "Sum: " + sum;

  // Game messages
  if (sum < 21) {
    displayHead.textContent = "Do you want to draw a new card?";
  } else if (sum === 21) {
    displayHead.textContent = "Wohoo! You got Blackjack! 🃏";
    hasBlackJack = true;
  } else {
    displayHead.textContent = "You're out of the game 😢";
    isAlive = false;
  }
}

// 🃏 Draw new card
function newCard() {
  if (isAlive && !hasBlackJack) {
    let card = getRandomCard();
    cards.push(card);
    sum += card;
    renderGame();
  }
}

// 🎮 Button actions
startBtn.addEventListener("click", startGame);
newCardBtn.addEventListener("click", newCard);



