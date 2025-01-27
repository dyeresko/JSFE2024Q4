export class BoardView {
  renderCells(board) {
    const boardElement = createElement({classes: ["board"], element: "div", parent: document.body});
    for (let i = 0; i < board.gameCells.length; i += 1) {
      const row = createElement({classes: ["row"], element: "div", parent: boardElement});
      for (let j = 0; j < board.gameCells[i].length; j += 1) {
        const cell = createElement({classes: ["cell"], element: "div", parent: row});
        cell.setAttribute("data-row", i);
        cell.setAttribute("data-col", j);
      }
    }
  }
  renderTips(board) {
    console.log(board.tips);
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