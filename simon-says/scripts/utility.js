export function createElement(options) {
  const element = document.createElement(options.element);
  if (options.text) {
    element.textContent = options.text;
  }
  for (let i = 0; i < options.classes.length; i += 1) {
    element.classList.add(options.classes[i]);
  }
  if (options.parent) {
    options.parent.append(element);
  }
  if (options.id) {
    element.id = options.id;
  }
  return element;
}

function randomInt(a, b) {
  return Math.floor(Math.random() * (a - b + 1) + b);
}


export function getAllowedCharacters(difficulty) {
  let allowedCharacters = "";
  if (difficulty == "easy") {
    allowedCharacters = "0123456789";
  } else if (difficulty == "medium"){
    allowedCharacters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  } else {
    allowedCharacters = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  }
  return allowedCharacters;
}

export function generateString(length, difficulty) {
  const allowedCharacters = getAllowedCharacters(difficulty)
  let res = "";
  for (let i = 0; i < length; i += 1) {
    let index = randomInt(0, allowedCharacters.length - 1);
    res += allowedCharacters[index];
  }
  return res;
}

export function displayStringWithInterval(gameInfo, ...callbacks) {
  console.log(gameInfo.stringToType);
  gameInfo.canType = false;
  if (callbacks[1]) {
    callbacks[1]();
  }
  let i = 0;
  const inputs = document.querySelectorAll(".input");
  for (let i = 0; i < inputs.length; i += 1) {
    inputs[i].disabled = true;
  }
  const timer = setInterval(() => {
    if (i < gameInfo.stringToType.length) {
      document.querySelector(`[data-char="${gameInfo.stringToType[i]}"]`).classList.add("button_selected");
      i += 1;
      setTimeout(() => {
        document.querySelector(`[data-char="${gameInfo.stringToType[i - 1]}"]`).classList.remove("button_selected");
      }, 300);
    } else {
      clearInterval(timer);
      for (let i = 0; i < inputs.length; i += 1) {
        inputs[i].disabled = false;
      }
      if (callbacks[0]) {
        callbacks[0]();
      }
      gameInfo.canType = true;
    }
  }, 1000)
}

export function isKeySelected() {
  return [...document
    .querySelectorAll(".keyboard__button")]
    .some(element => element.classList
      .contains("button_selected"));
}