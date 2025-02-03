import { Modal } from "../models/Modal.js";

export class BoardView {
  renderCells(board) {
    const gameBoard = createElement({
      classes: ["game-board"],
      element: "div",
      parent: document.body,
    });
    const boardElement = createElement({
      classes: ["board", "white-board"],
      element: "div",
      parent: gameBoard,
    });
    for (let i = 0; i < board.size; i += 1) {
      const row = createElement({
        classes: ["row"],
        element: "div",
        parent: boardElement,
      });
      for (let j = 0; j < board.size; j += 1) {
        const cell = createElement({
          classes: ["game-cell", "cell", "white-cell"],
          element: "div",
          parent: row,
        });
        cell.setAttribute("data-row", i);
        cell.setAttribute("data-col", j);
      }
    }
  }

  renderTips(board) {
    const gameBoard = document.querySelector(".game-board");
    const wrapper = document.querySelector(".wrapper");
    const topClue = createElement({
      classes: ["top-clue", "white-top-clue"],
      element: "div",
      parent: gameBoard,
    });
    const boardWrapper = createElement({
      classes: ["board-wrapper"],
      element: "div",
      parent: wrapper,
    });
    boardWrapper.append(gameBoard);
    const leftClue = createElement({
      classes: ["left-clue", "white-left-clue"],
      element: "div",
      parent: boardWrapper,
    });
    let maxTopClueLength = 0;
    let maxLeftClueLength = 0;
    for (let i = 0; i < board.size; i += 1) {
      if (maxTopClueLength < board.tips[1][i].length) {
        maxTopClueLength = board.tips[1][i].length;
      }
      if (maxLeftClueLength < board.tips[0][i].length) {
        maxLeftClueLength = board.tips[0][i].length;
      }
    }
    for (let i = 0; i < board.size; i += 1) {
      let cells = [];
      let k = board.tips[1][i].length - 1;
      const topTipGroup = createElement({
        classes: ["cell", "tip-top-group", "white-cell"],
        element: "div",
        parent: topClue,
      });
      for (let j = 0; j < maxTopClueLength; j += 1) {
        const tipCell = createElement({
          classes: ["tip-cell"],
          element: "div",
          parent: topTipGroup,
        });
        const height = document.querySelector(".game-cell").offsetHeight;
        tipCell.style.height = `${height}px`;
        if (height === 59) {
          tipCell.style.fontSize = `${height - 15}px`;
        } else if (height === 30) {
          tipCell.style.fontSize = `${height - 10}px`;
        }
        cells.push(tipCell);
      }
      for (let j = 0; j < board.tips[1][i].length; j += 1) {
        cells[cells.length - 1 - j].textContent = board.tips[1][i][k];
        k -= 1;
      }
      cells = [];
      k = board.tips[0][i].length - 1;
      const leftTipGroup = createElement({
        classes: ["cell", "tip-left-group", "white-cell"],
        element: "div",
        parent: leftClue,
      });
      for (let j = 0; j < maxLeftClueLength; j += 1) {
        const tipCell = createElement({
          classes: ["tip-cell"],
          element: "div",
          parent: leftTipGroup,
        });
        const width = +document.querySelector(".game-cell").offsetWidth;
        tipCell.style.width = `${width}px`;
        if (width === 59) {
          tipCell.style.fontSize = `${width - 15}px`;
        } else if (width === 30) {
          tipCell.style.fontSize = `${width - 10}px`;
        }
        cells.push(tipCell);
      }
      for (let j = 0; j < board.tips[0][i].length; j += 1) {
        cells[cells.length - 1 - j].textContent = board.tips[0][i][k];
        k -= 1;
      }
    }
    const tipCells = document.querySelectorAll(".tip-cell");
    for (let i = 0; i < tipCells.length; i += 1) {
      if (tipCells[i].textContent === "") {
        tipCells[i].textContent = "\u200B";
      }
    }
  }
  renderStartMenu(board) {
    const wrapper = createElement({
      classes: ["wrapper"],
      element: "div",
      parent: document.body,
    });
    const userInterface = createElement({
      classes: ["user-interface"],
      element: "div",
      parent: wrapper,
    });
    const wrapperForSwitchScore = createElement({
      element: "div",
      classes: ["input-wrapper"],
      parent: userInterface,
    });
    createElement({
      element: "button",
      classes: ["dark-mode-switch", "button"],
      parent: wrapperForSwitchScore,
      text: "Dark mode (on/off)",
    });
    createElement({
      element: "button",
      classes: ["score-button", "button"],
      parent: wrapperForSwitchScore,
      text: "Score",
    });
    const selectWrapper = createElement({
      element: "div",
      classes: ["input-wrapper"],
      parent: userInterface,
    });
    this.createModeSelection(selectWrapper);
    this.createTemplateSelection(selectWrapper);
    const buttonWrapperForContinueSave = createElement({
      element: "div",
      classes: ["input-wrapper"],
      parent: userInterface,
    });
    const wrapperForRandomSolution = createElement({
      element: "div",
      classes: ["input-wrapper"],
      parent: userInterface,
    });
    const buttonWrapperForStartRestart = createElement({
      element: "div",
      classes: ["input-wrapper"],
      parent: userInterface,
    });
    createElement({
      element: "button",
      classes: ["random-button", "button"],
      parent: wrapperForRandomSolution,
      text: "Random",
    });
    createElement({
      element: "button",
      classes: ["solution-button", "button"],
      parent: wrapperForRandomSolution,
      text: "Solution",
    });
    createElement({
      element: "button",
      classes: ["continue-button", "button"],
      parent: buttonWrapperForContinueSave,
      text: "Continue",
    });
    createElement({
      element: "button",
      classes: ["save-button", "button"],
      parent: buttonWrapperForContinueSave,
      text: "Save",
    });
    createElement({
      element: "button",
      classes: ["restart-button", "button"],
      parent: buttonWrapperForStartRestart,
      text: "Reset",
    });
    createElement({
      element: "button",
      classes: ["sound-button", "button"],
      parent: buttonWrapperForStartRestart,
      text: "Sounds (on/off)",
    });
    createElement({
      element: "div",
      classes: ["stop-watch"],
      parent: buttonWrapperForStartRestart,
      text: "00:00:00",
    });
    createElement({
      classes: ["congrats", "hidden"],
      element: "div",
      parent: userInterface,
      text: "Congratulations!",
    });
    createElement({
      classes: ["win-message", "hidden"],
      element: "div",
      parent: userInterface,
      text: "You have solved the puzzle in ",
    });
  }

  createTableScore() {
    const table = createElement({ element: "div", classes: ["table-score"] });
    if (JSON.parse(localStorage.getItem("score"))) {
      const save = JSON.parse(localStorage.getItem("score"))[1];
      for (let i = 0; i < save.length; i += 1) {
        const score = createElement({
          element: "div",
          classes: ["score"],
          parent: table,
        });
        createElement({
          element: "span",
          classes: [],
          text: save[i]["solvedPuzzle"],
          parent: score,
        });
        createElement({
          element: "span",
          classes: [],
          text: save[i]["difficulty"],
          parent: score,
        });
        createElement({
          element: "span",
          classes: [],
          text: save[i]["time"],
          parent: score,
        });
      }
    }
    return table;
  }

  createModalWindow(content) {
    const modal = new Modal();
    modal.generateModal(content);
  }

  createModeSelection(parent) {
    const selectList = createElement({
      element: "select",
      classes: ["select-template", "white-select-template"],
      id: "template",
      parent: parent,
    });
    const templates = ["5x5", "10x10", "15x15"];
    for (let i = 0; i < templates.length; i += 1) {
      const listOption = createElement({
        element: "option",
        text: `${templates[i]}`,
        classes: [],
        parent: selectList,
      });
      listOption.value = templates[i].split("x")[0];
    }
    return selectList;
  }

  createTemplateSelection(parent) {
    const selectList = createElement({
      element: "select",
      classes: ["select-template", "white-select-template"],
      id: "template",
      parent: parent,
    });
    const templates = [
      "Template 1",
      "Template 2",
      "Template 3",
      "Template 4",
      "Template 5",
    ];
    for (let i = 0; i < templates.length; i += 1) {
      const listOption = createElement({
        element: "option",
        text: `${templates[i]}`,
        classes: [],
        parent: selectList,
      });
      listOption.value = templates[i].split(" ")[1];
    }
    return selectList;
  }
}

function createElement(options) {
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
