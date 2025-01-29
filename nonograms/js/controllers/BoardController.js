import { Board } from "../models/Board.js";

export class BoardController {
  board;
  boardView;
  templates = {1: [[1, 0, 1, 0, 1], [0, 1, 1, 0, 1], [1, 1, 0, 1, 1], [0, 1, 0, 1, 1], [1, 1, 0, 1, 1]],
    2: [[0, 0, 1, 0, 1], [0, 1, 1, 0, 1], [1, 1, 0, 1, 1], [0, 1, 0, 1, 1], [1, 1, 0, 1, 1]],
     3: [[1, 0, 1, 0, 1], [0, 1, 1, 0, 1], [1, 1, 0, 1, 1], [0, 1, 0, 1, 1], [1, 1, 0, 1, 1]],
      4: [[1, 0, 1, 0, 1], [0, 1, 1, 0, 1], [1, 1, 0, 1, 1], [0, 1, 0, 1, 1], [1, 1, 0, 1, 1]],
       5: [[1, 0, 1, 0, 1], [0, 1, 1, 0, 1], [1, 1, 0, 1, 1], [0, 1, 0, 1, 1], [1, 1, 0, 1, 1]],}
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
    this.boardView.renderStartMenu(this.board);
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
  renderBoard(template) {
    this.board = new Board(5, template);
    this.boardView.renderCells(this.board);
    this.boardView.renderTips(this.board);
  }

  startGame() {
    document.addEventListener("contextmenu", function(event) {
      event.preventDefault();
    });
    const selectTemplate = document.querySelector(".select-template");
    this.renderBoard(this.templates[1]);
    const boardWrapper = document.querySelector(".board-wrapper");
    selectTemplate.addEventListener("change", (e) => {
      const boardWrapper = document.querySelector(".board-wrapper");
      if (boardWrapper) {
        boardWrapper.remove();
      }
      this.renderBoard(this.templates[e.target.value]);
    });
    document.querySelector(".start-button").addEventListener("click", (e) => {
      this.updateBoard();
    });
    document.querySelector(".restart-button").addEventListener("click", (e) => {
      const boardWrapper = document.querySelector(".board-wrapper");
      if (boardWrapper) {
        boardWrapper.remove();
      }
      this.renderBoard(this.templates[selectTemplate.value]);
      this.updateBoard();
    });
  }

  updateBoard() {
    document.querySelector(".board").addEventListener("contextmenu", (e) => {
      if (e.target.classList.contains("game-cell")) {
          const cell = e.target;
          const cellRow = +cell.getAttribute("data-row");
          const cellCol = +cell.getAttribute("data-col");
          this.setCellToWhite(cellRow, cellCol);
          cell.classList.remove("selected");
          cell.classList.add("cross");
      }
      return false;
    });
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
            cell.classList.remove("cross");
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