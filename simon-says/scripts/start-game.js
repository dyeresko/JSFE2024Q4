import {
  createElement,
  generateString,
  displayStringWithInterval,
} from "./utility.js";
import { processUserInteraction } from "./interaction.js";
export const gameInfo = { stringToType: "", round: 1, canType: false };
export function startClickHandler() {
  document.querySelector(".button_start").addEventListener("click", startGame);
}

function startGame() {
  const difficulty = document.querySelector(".select-difficulty");
  difficulty.disabled = true;
  const gameManager = document.querySelector(".game-manager");
  const gameUI = document.querySelector(".game-user-interface");
  createElement({
    element: "div",
    classes: ["round-counter"],
    text: `Round: ${gameInfo.round}/5`,
    parent: gameManager.querySelector(".game-manager-wrapper-1"),
  });
  createElement({
    element: "button",
    classes: ["new-game", "input"],
    text: "New game",
    parent: gameManager.querySelector(".game-manager-wrapper-2"),
  });
  createElement({
    element: "button",
    classes: ["repeat-sequence", "input"],
    text: "Repeat the sequence",
    parent: gameManager.querySelector(".game-manager-wrapper-2"),
  });
  createElement({
    element: "button",
    classes: ["next", "input", "button_hidden"],
    text: "Next",
    parent: gameManager.querySelector(".game-manager-wrapper-2"),
  });
  gameUI.querySelector(".button_start").classList.add("button_hidden");
  const userFeedback = createElement({
    element: "div",
    classes: ["user-feedback"],
  });
  const userInput = createElement({
    element: "input",
    classes: ["user-sequence"],
  });
  userInput.type = "text";
  userInput.readOnly = true;
  gameUI.prepend(userFeedback);
  gameUI.prepend(userInput);
  gameInfo.stringToType = generateString(2 * gameInfo.round, difficulty.value);
  displayStringWithInterval(gameInfo);
  processUserInteraction();
}
