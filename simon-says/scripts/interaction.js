import { isKeySelected, getAllowedCharacters} from "./utility.js";
import { stringToType } from "./start-game.js";

export function processUserInteraction() {
  clickVirtualKeyboardButtonHandler();
  clickKeyboardButtonHandler();
}

function highlightKey(element) {
  element.classList.add("button_selected");
  setTimeout(() => {
    element.classList.remove("button_selected");
  }, 100);
}

function insertLetterInField(letter) {
  const inputField = document.querySelector(".user-sequence");
  if (inputField.value === stringToType) {
    return;
  }
  if (inputField.value == "") {
    if (letter !== stringToType[0]) {
      return;
    }
  }
  for (let i = 0; i < inputField.value.length; i += 1) {
    if (inputField.value[i] !== stringToType[i]) {
      return;
    }
  }
  inputField.value += letter;
}

function isKeyValid(key) {
  const difficulty = document.querySelector(".select-difficulty");
  const allowedCharacters = getAllowedCharacters(difficulty.value);
  return allowedCharacters.includes(key);
}

function clickKeyboardButtonHandler() {
  document.addEventListener("keydown", (e) => {
    if (document.querySelector(".button_start").classList.contains("button_hidden")) {
      const char = e.code[e.code.length - 1];
      const key = document.querySelector(`[data-char="${char}"]`);
      if (key && !isKeySelected() && isKeyValid(char)) {
        insertLetterInField(char);
        highlightKey(key);
      }
    }
  })
}

function clickVirtualKeyboardButtonHandler() {
  document.querySelector(".keyboard").addEventListener("mousedown", (e) => {
    if (document.querySelector(".button_start").classList.contains("button_hidden")) {
      const key = e.target;
      if (key.classList.contains("keyboard__button") && !isKeySelected()) {
        insertLetterInField(key.textContent);
        highlightKey(key);
      }
    }
  })
}