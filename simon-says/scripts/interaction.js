import { isKeySelected } from "./utility.js";

export function processUserInteraction() {
  clickVirtualKeyboardButtonHandler();
  clickKeyboardButtonHandler();
}

function clickKeyboardButtonHandler() {
  document.addEventListener("keydown", (e) => {

    if (document.querySelector(".button_start").classList.contains("button_hidden")) {
      const key = document.querySelector(`[data-char="${e.code[e.code.length - 1]}"]`);
      if (key && !isKeySelected()) {
        key.classList.add("button_selected");
        setTimeout(() => {
          key.classList.remove("button_selected");
        }, 100);
      }
    }
  })
}

function clickVirtualKeyboardButtonHandler() {
  document.querySelector(".keyboard").addEventListener("mousedown", (e) => {
    if (document.querySelector(".button_start").classList.contains("button_hidden")) {
      if (e.target.classList.contains("keyboard__button") && !isKeySelected()) {
        e.target.classList.add("button_selected");
        setTimeout(() => {
          e.target.classList.remove("button_selected");
        }, 100);
      }
    }
  })
}