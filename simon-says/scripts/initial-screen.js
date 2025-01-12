import { createElement } from "./utility.js";
import { startClickHandler } from "./start-game.js";

export function createInitialScreen(difficulty = "easy") {
  const existingGameScreen = document.querySelector(".game-screen");
  if (existingGameScreen) {
    existingGameScreen.remove();
  }
  const wrapper = createElement({
    element: "div",
    classes: ["wrapper"],
    parent: document.body,
  });
  const startScreen = createElement({
    element: "div",
    classes: ["game-screen"],
    parent: wrapper,
  });
  const gameManager = createElement({
    element: "div",
    classes: ["game-manager"],
    parent: startScreen,
  });
  const gameUI = createElement({
    element: "div",
    classes: ["game-user-interface"],
    parent: startScreen,
  });
  const wrapper1 = createElement({
    element: "div",
    classes: ["wrapper", "game-manager-wrapper-1"],
    parent: gameManager,
  });
  createElement({
    element: "div",
    classes: ["wrapper", "game-manager-wrapper-2"],
    parent: gameManager,
  });
  const difficulties = createDifficultySelection(wrapper1);
  difficulties.value = difficulty;
  const keyboard = createKeyboard(gameUI);
  initialToggleKeyboardVisibility(keyboard, difficulties);
  createElement({
    element: "button",
    text: "Start",
    classes: ["button", "button_start"],
    parent: gameUI,
  });
  toggleKeyboardVisibilityBySelect(keyboard, difficulties);
  startClickHandler();
}

function createDifficultySelection(parent) {
  const selectList = createElement({
    element: "select",
    classes: ["select-difficulty"],
    id: "difficulty",
    parent: parent,
  });
  const difficulties = ["Easy", "Medium", "Hard"];
  for (let i = 0; i < difficulties.length; i += 1) {
    const listOption = createElement({
      element: "option",
      text: `${difficulties[i]}`,
      classes: [],
      parent: selectList,
    });
    listOption.value = difficulties[i].toLowerCase();
  }
  return selectList;
}

function createKeyboard(parent) {
  const digits = "0123456789";
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const keyboardElement = createElement({
    element: "div",
    classes: ["keyboard"],
    parent: parent,
  });
  const digitsElement = createElement({
    element: "div",
    classes: ["digits"],
    parent: keyboardElement,
  });
  const lettersElement = createElement({
    element: "div",
    classes: ["letters", "letters_hidden"],
    parent: keyboardElement,
  });
  for (let i = 0; i < digits.length; i += 1) {
    const digitElement = createElement({
      element: "button",
      classes: ["input", "button", "keyboard__button"],
      parent: digitsElement,
      text: digits[i],
    });
    digitElement.setAttribute("data-char", digits[i]);
  }
  for (let i = 0; i < letters.length; i += 1) {
    const letterElement = createElement({
      element: "button",
      classes: ["input", "button", "keyboard__button"],
      parent: lettersElement,
      text: letters[i],
    });
    letterElement.setAttribute("data-char", letters[i]);
  }
  return keyboardElement;
}

function initialToggleKeyboardVisibility(keyboard, select) {
  const digits = keyboard.querySelector(".digits");
  const letters = keyboard.querySelector(".letters");
  if (select.value === "easy") {
    digits.classList.remove("digits_hidden");
    letters.classList.add("letters_hidden");
  }
  if (select.value === "medium") {
    letters.classList.remove("letters_hidden");
    digits.classList.add("digits_hidden");
  }
  if (select.value === "hard") {
    digits.classList.remove("digits_hidden");
    letters.classList.remove("letters_hidden");
  }
}

function toggleKeyboardVisibilityBySelect(keyboard, select) {
  const digits = keyboard.querySelector(".digits");
  const letters = keyboard.querySelector(".letters");
  select.addEventListener("change", (e) => {
    if (e.target.value === "easy") {
      digits.classList.remove("digits_hidden");
      letters.classList.add("letters_hidden");
    }
    if (e.target.value === "medium") {
      letters.classList.remove("letters_hidden");
      digits.classList.add("digits_hidden");
    }
    if (e.target.value === "hard") {
      digits.classList.remove("digits_hidden");
      letters.classList.remove("letters_hidden");
    }
  });
}
