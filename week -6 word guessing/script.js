let selectedWord = "";
let guessedLetters = [];
let wrongLetters = [];
let attemptsLeft = 6;

const wordDisplay = document.getElementById("word-display");
const wrongDisplay = document.getElementById("wrong-letters");
const attemptsDisplay = document.getElementById("attempts");
const message = document.getElementById("message");
const input = document.getElementById("letter-input");
const guessBtn = document.getElementById("guess-btn");
const restartBtn = document.getElementById("restart-btn");

/* Fetch a random English word */
async function getRandomWord() {
  try {
    message.textContent = "Loading word...";
    const response = await fetch("https://random-word-api.herokuapp.com/word?number=1");
    const data = await response.json();

    selectedWord = data[0].toLowerCase();
    guessedLetters = [];
    wrongLetters = [];
    attemptsLeft = 6;

    message.textContent = "";
    updateDisplay();
  } catch (error) {
    message.textContent = "Failed to load word. Check internet.";
  }
}

/* Update UI */
function updateDisplay() {
  wordDisplay.textContent = selectedWord
    .split("")
    .map(letter => (guessedLetters.includes(letter) ? letter : "_"))
    .join(" ");

  wrongDisplay.textContent = wrongLetters.join(", ");
  attemptsDisplay.textContent = attemptsLeft;
}

/* Handle guess */
guessBtn.addEventListener("click", () => {
  const guess = input.value.toLowerCase();
  input.value = "";

  if (!guess || !/^[a-z]$/.test(guess)) return;
  if (guessedLetters.includes(guess) || wrongLetters.includes(guess)) return;

  if (selectedWord.includes(guess)) {
    guessedLetters.push(guess);
  } else {
    wrongLetters.push(guess);
    attemptsLeft--;
  }

  updateDisplay();
  checkGameStatus();
});

/* Game status */
function checkGameStatus() {
  if (!wordDisplay.textContent.includes("_")) {
    message.textContent = "🎉 You Win!";
    guessBtn.disabled = true;
  } else if (attemptsLeft === 0) {
    message.textContent = `💀 Game Over! Word was "${selectedWord}"`;
    guessBtn.disabled = true;
  }
}

/* Restart game */
restartBtn.addEventListener("click", () => {
  guessBtn.disabled = false;
  message.textContent = "";
  getRandomWord();
});

/* Start game */
getRandomWord();
