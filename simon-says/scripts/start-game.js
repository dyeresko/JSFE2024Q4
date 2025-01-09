import { createElement, generateString, displayStringWithInterval} from "./utility.js";
const difficulty = document.querySelector(".select-difficulty");
export var stringToType;
export function startClickHandler() {
  document.querySelector(".button_start").addEventListener("click", startGame)
}

function startGame() {
  const difficulty = document.querySelector(".select-difficulty");
  difficulty.disabled = true;
  const gameManager = document.querySelector(".game-manager");
  const gameUI = document.querySelector(".game-user-interface");
  const roundCounter = createElement({element: "div", classes: ["round-counter"], text: "1", parent: gameManager});
  createElement({element: "button", classes: ["new-game", "input"], text: "New game", parent: gameManager});
  createElement({element: "button", classes: ["repeat-sequence", "input"], text: "Repeat the sequence", parent: gameManager});
  gameUI.querySelector(".button_start").classList.add("button_hidden");
  const userInput = createElement({element: "input", classes: ["user-sequence"]});
  userInput.type = "text";
  userInput.readOnly = true;
  gameUI.prepend(userInput);
  stringToType = generateString(2, difficulty.value);
  displayStringWithInterval(stringToType);
}





