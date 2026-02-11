const choices = ["rock", "paper", "scissors"];

const userChoiceText = document.getElementById("user-choice");
const computerChoiceText = document.getElementById("computer-choice");
const resultMessage = document.getElementById("result-message");

function playGame(userChoice) {
  const computerChoice = choices[Math.floor(Math.random() * choices.length)];

  userChoiceText.textContent = `Your Choice: ${capitalize(userChoice)}`;
  computerChoiceText.textContent = `Computer Choice: ${capitalize(computerChoice)}`;

  const result = getResult(userChoice, computerChoice);
  resultMessage.textContent = result;
}

function getResult(user, computer) {
  if (user === computer) return "It's a Draw! 🤝";

  if (
    (user === "rock" && computer === "scissors") ||
    (user === "paper" && computer === "rock") ||
    (user === "scissors" && computer === "paper")
  ) {
    return "You Win! 🎉";
  }

  return "You Lose! 😢";
}

function resetGame() {
  userChoiceText.textContent = "Your Choice: -";
  computerChoiceText.textContent = "Computer Choice: -";
  resultMessage.textContent = "Make a move!";
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}
