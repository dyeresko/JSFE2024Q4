import { createElement, generateString, displayStringWithInterval} from "./utility.js";
import { createInitialScreen } from "./initial-screen.js";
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
  const newGameButton = createElement({element: "button", classes: ["new-game", "input"], text: "New game", parent: gameManager});
  const repeatSequenceButton = createElement({element: "button", classes: ["repeat-sequence", "input"], text: "Repeat the sequence", parent: gameManager});
  gameUI.querySelector(".button_start").classList.add("button_hidden");
  const userInput = createElement({element: "input", classes: ["user-sequence"]});
  userInput.type = "text";
  userInput.readOnly = true;
  gameUI.prepend(userInput);
  clickRepeatSequenceHandler(repeatSequenceButton, userInput);
  clickNewGameHandler(newGameButton, difficulty);
  stringToType = generateString(2, difficulty.value);
  displayStringWithInterval(stringToType);
}

function clickNewGameHandler(newGameButton, difficulty) {
  newGameButton.addEventListener("click", (e) => {
    createInitialScreen(difficulty.value);
  })
}

function clickRepeatSequenceHandler(repeatSequenceButton, userSequenceInput) {
  repeatSequenceButton.addEventListener("click", (e) => {
    displayStringWithInterval(stringToType, () => {
      e.target.disabled = true;
    }, () => {
      if (userSequenceInput.value.length > 0) {
        userSequenceInput.value = "";
      }
    });
  })
}



