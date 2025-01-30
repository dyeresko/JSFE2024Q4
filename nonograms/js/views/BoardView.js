export class BoardView {
  renderCells(board) {
    const gameBoard = createElement({classes: ["game-board"], element: "div", parent: document.body});
    const boardElement = createElement({classes: ["board"], element: "div", parent: gameBoard});
    for (let i = 0; i < board.size; i += 1) {
      const row = createElement({classes: ["row"], element: "div", parent: boardElement});
      for (let j = 0; j < board.size; j += 1) {
        const cell = createElement({classes: ["game-cell", "cell"], element: "div", parent: row});
        cell.setAttribute("data-row", i);
        cell.setAttribute("data-col", j);
      }
    }
  }

  renderTips(board) {
    const gameBoard = document.querySelector(".game-board");
    const wrapper = document.querySelector(".wrapper");
    const topClue = createElement({classes: ["top-clue"], element: "div", parent: gameBoard});
    const boardWrapper = createElement({classes: ["board-wrapper"], element: "div", parent: wrapper});
    boardWrapper.append(gameBoard);
    const leftClue = createElement({classes: ["left-clue"], element: "div", parent: boardWrapper});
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
    for(let i = 0; i < board.size; i += 1) {
      let cells = [];
      let k = board.tips[1][i].length - 1;
      const topTipGroup = createElement({classes: ["cell", "tip-top-group"], element: "div", parent: topClue});
      for (let j = 0; j < maxTopClueLength; j += 1) {
        cells.push(createElement({classes: ["tip-cell"], element: "div", parent: topTipGroup}));
      }
      for (let j = 0; j < board.tips[1][i].length; j += 1) {
        cells[cells.length - 1 - j].textContent =  board.tips[1][i][k];
        k -= 1;
      }
      cells = [];
      k = board.tips[0][i].length - 1;
      const leftTipGroup = createElement({classes: ["cell", "tip-left-group"], element: "div", parent: leftClue});
      for (let j = 0; j < maxLeftClueLength; j += 1) {
        cells.push(createElement({classes: ["tip-cell"], element: "div", parent: leftTipGroup}));
      }
      for (let j = 0; j < board.tips[0][i].length; j += 1) {
        cells[cells.length - 1 - j].textContent =  board.tips[0][i][k];
        k -= 1;
      }
    }
  }
  renderStartMenu(board) {
    const wrapper = createElement({classes: ["wrapper"], element: "div", parent: document.body});
    const userInterface = createElement({classes: ["user-interface"], element: "div", parent: wrapper});
    this.createTemplateSelection(userInterface);
    createElement({element: "button", classes: ["start-button"], parent: userInterface, text: "Start"});
    createElement({element: "button", classes: ["restart-button"], parent: userInterface, text: "Restart"});
    createElement({element: "div", classes: ["stop-watch"], parent: userInterface, text: "00:00:00"});
    createElement({element: "button", classes: ["continue-button"], parent: userInterface, text: "Continue last game"});
    createElement({element: "button", classes: ["save-button"], parent: userInterface, text: "Save"});
    createElement({classes: ["congrats", "hidden"], element: "div", parent: userInterface, text: "Congratulations!"});
    createElement({classes: ["win-message", "hidden"], element: "div", parent: userInterface, text: "You have solved the puzzle in "});

  }

  createTemplateSelection(parent) {
    const selectList = createElement({
      element: "select",
      classes: ["select-template"],
      id: "template",
      parent: parent,
    });
    const templates = ["Template 1", "Template 2", "Template 3", "Template 4", "Template 5",];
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