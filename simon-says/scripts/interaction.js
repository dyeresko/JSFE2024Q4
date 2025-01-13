import {
  isKeySelected,
  getAllowedCharacters,
  displayStringWithInterval,
  generateString,
} from "./utility.js";
import { createInitialScreen } from "./initial-screen.js";
import { gameInfo } from "./start-game.js";

export function processUserInteraction() {
  const newGameButton = document.querySelector(".new-game");
  const difficulty = document.querySelector(".select-difficulty");
  clickButtonHandler();
  clickNewGameHandler(newGameButton, difficulty);
}

function highlightKey(element) {
  element.classList.add("button_selected");
  setTimeout(() => {
    element.classList.remove("button_selected");
  }, 100);
}

function insertLetterInField(letter) {
  const inputField = document.querySelector(".user-sequence");
  const userFeedback = document.querySelector(".user-feedback");
  const repeatSequence = document.querySelector(".repeat-sequence");
  inputField.value += letter;
  if (inputField.value == gameInfo.stringToType) {
    if (gameInfo.round < 5) {
      repeatSequence.classList.add("button_hidden");
      document.querySelector(".next").classList.remove("button_hidden");
      userFeedback.textContent = "Your sequence is correct!";
      userFeedback.className = "user-feedback";
      userFeedback.classList.add("correct");
      inputField.classList.add("correct");
    } else {
      repeatSequence.disabled = true;
      userFeedback.textContent = "You completed the game!";
      userFeedback.className = "user-feedback";
      userFeedback.classList.add("win");
    }
    return false;
  }
  if (
    inputField.value !== gameInfo.stringToType.slice(0, inputField.value.length)
  ) {
    userFeedback.className = "user-feedback";
    userFeedback.textContent = "Your sequence is incorrect!";
    userFeedback.classList.add("incorrect");
    inputField.classList.add("incorrect");
    return false;
  }
  return true;
}

function isKeyValid(key) {
  const difficulty = document.querySelector(".select-difficulty");
  const allowedCharacters = getAllowedCharacters(difficulty.value);
  return allowedCharacters.includes(key);
}

function getKeyFromKeyCode(key) {
  const keyCodesMap = {
    Digit0: "0",
    Digit1: "1",
    Digit2: "2",
    Digit3: "3",
    Digit4: "4",
    Digit5: "5",
    Digit6: "6",
    Digit7: "7",
    Digit8: "8",
    Digit9: "9",
    KeyA: "A",
    KeyB: "B",
    KeyC: "C",
    KeyD: "D",
    KeyE: "E",
    KeyF: "F",
    KeyG: "G",
    KeyH: "H",
    KeyI: "I",
    KeyJ: "J",
    KeyK: "K",
    KeyL: "L",
    KeyM: "M",
    KeyN: "N",
    KeyO: "O",
    KeyP: "P",
    KeyQ: "Q",
    KeyR: "R",
    KeyS: "S",
    KeyT: "T",
    KeyU: "U",
    KeyV: "V",
    KeyW: "W",
    KeyX: "X",
    KeyY: "Y",
    KeyZ: "Z",
  };
  return keyCodesMap[key] || "Invalid";
}

function clickButtonHandler() {
  let isWonOrLost = true;
  const buttonStart = document.querySelector(".button_start");
  const userFeedback = document.querySelector(".user-feedback");
  const userSequence = document.querySelector(".user-sequence");
  const nextButton = document.querySelector(".next");
  const difficulty = document.querySelector(".select-difficulty");
  function addEventListener() {
    document.addEventListener("keydown", (e) => {
      if (buttonStart.classList.contains("button_hidden") && isWonOrLost) {
        const char = getKeyFromKeyCode(e.code);
        const key = document.querySelector(`[data-char="${char}"]`);
        if (key && !isKeySelected() && isKeyValid(char) && gameInfo.canType) {
          isWonOrLost = insertLetterInField(char);
          highlightKey(key);
        }
      }
    });
    document.querySelector(".keyboard").addEventListener("mousedown", (e) => {
      if (buttonStart.classList.contains("button_hidden") && isWonOrLost) {
        const key = e.target;
        if (
          key.classList.contains("keyboard__button") &&
          !isKeySelected() &&
          gameInfo.canType
        ) {
          isWonOrLost = insertLetterInField(key.textContent);
          highlightKey(key);
        }
      }
    });
    document
      .querySelector(".repeat-sequence")
      .addEventListener("click", (e) => {
        displayStringWithInterval(
          gameInfo,
          () => {
            e.target.disabled = true;
          },
          () => {
            userSequence.classList.remove("incorrect");
            userFeedback.textContent = "";
            isWonOrLost = true;
            if (userSequence.value.length > 0) {
              userSequence.value = "";
            }
          },
        );
      });
    nextButton.addEventListener("click", () => {
      document
        .querySelector(".repeat-sequence")
        .classList.remove("button_hidden");
      nextButton.classList.add("button_hidden");
      isWonOrLost = true;
      userSequence.value = "";
      userSequence.classList.remove("correct");
      userFeedback.textContent = "";
      gameInfo.round += 1;
      document.querySelector(".round-counter").textContent =
        `Round: ${gameInfo.round}/5`;
      gameInfo.stringToType = generateString(
        2 * gameInfo.round,
        difficulty.value,
      );
      displayStringWithInterval(gameInfo);
    });
  }
  addEventListener();
}

function clickNewGameHandler(newGameButton, difficulty) {
  newGameButton.addEventListener("click", () => {
    gameInfo.round = 1;
    gameInfo.stringToType = "";
    createInitialScreen(difficulty.value);
  });
}
