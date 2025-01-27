export class BoardController {
  board;
  boardView;
  constructor(board, boardView) {
    this.board = board;
    this.boardView = boardView;
  }

  setCellToBlack(row, col) {
    this.board.gameCells[row][col] = 1;
  }
  setCellToWhite(row, col) {
    this.board.gameCells[row][col] = 0;
  }

  renderBoardView() {
    this.boardView.renderCells(this.board);
    this.boardView.renderTips(this.board);
  }

  updateBoard() {
    document.querySelector(".board").addEventListener("click", (e) => {
      if (e.target.classList.contains("cell")) {
        const cell = e.target;
        const cellRow = +cell.getAttribute("data-row");
        const cellCol = +cell.getAttribute("data-col");
        if (cell.classList.contains("selected")) {
          this.setCellToWhite(cellRow, cellCol);
          cell.classList.remove("selected");
        } else {
          this.setCellToBlack(cellRow, cellCol);
          cell.classList.add("selected");
        }
      }
    })
  }
}