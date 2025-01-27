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

  isWon() {
    for (let i = 0; i < this.board.size; i += 1) {
      for (let j = 0; j < this.board.size; j += 1) {
        if (this.board.gameCells[i][j] !== this.board.templateCells[i][j]) {
          return false;
        }
      }
    }
    return true;
  }

  updateBoard() {
    document.querySelector(".board").addEventListener("click", (e) => {
      if (!this.isWon()) {
        if (e.target.classList.contains("game-cell")) {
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
      }
      if (this.isWon()) {
        document.querySelector(".win-message").classList.remove("hidden");
      }
    })
  }
}