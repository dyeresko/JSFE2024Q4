import { isKeySelected, getAllowedCharacters, displayStringWithInterval} from "./utility.js";
import { stringToType } from "./start-game.js";

export function processUserInteraction() {
  clickButtonHandler();
}

function highlightKey(element) {
  element.classList.add("button_selected");
  setTimeout(() => {
    element.classList.remove("button_selected");
  }, 100);
}

function insertLetterInField(letter) {
  const inputField = document.querySelector(".user-sequence");
  if (inputField.value + letter == stringToType) {
    inputField.value += letter;
    return false;
  }
  if (inputField.value == "") {
    if (letter !== stringToType[0]) {
      return false;
    }
  }
  for (let i = 0; i < inputField.value.length; i += 1) {
    if (inputField.value[i] + letter !== stringToType[i]) {
      return false;
    }
  }
  inputField.value += letter;
  return true;
}

function isKeyValid(key) {
  const difficulty = document.querySelector(".select-difficulty");
  const allowedCharacters = getAllowedCharacters(difficulty.value);
  return allowedCharacters.includes(key);
}

function clickButtonHandler() {
  let isWonOrLost = true;
  function addEventListener() {
    document.addEventListener("keydown", (e) => {
      if (document.querySelector(".button_start").classList.contains("button_hidden") && isWonOrLost) {
        const char = e.code[e.code.length - 1];
        const key = document.querySelector(`[data-char="${char}"]`);
        if (key && !isKeySelected() && isKeyValid(char)) {
          isWonOrLost = insertLetterInField(char);
          highlightKey(key);
        }
      }
    })
    document.querySelector(".keyboard").addEventListener("mousedown", (e) => {
      if (document.querySelector(".button_start").classList.contains("button_hidden") && isWonOrLost) {
        const key = e.target;
        if (key.classList.contains("keyboard__button") && !isKeySelected()) {
          isWonOrLost = insertLetterInField(key.textContent);
          highlightKey(key);
        }
      }
    })
  }
  addEventListener();
}

