import { Board } from "../models/Board.js";

export class BoardController {
  board;
  boardView;
  isPlaying = true;
  isGameStarted= false;
  stopTimer = false;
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

  startStopWatch(boardController) {
    console.log(boardController.stopTimer);
    if (!boardController.stopTimer) {
      const stopWatch = document.querySelector(".stop-watch");
      let hours, minutes, seconds;
      [hours, minutes, seconds] = stopWatch.textContent.split(":");
      hours = +hours;
      minutes = +minutes;
      seconds = +seconds;
      seconds += 1;
      if (seconds == 60) {
        minutes += 1;
        seconds = 0;
      }
      if (+minutes == 60) {
        hours += 1;
        minutes = 0;
      }
      let stringHours = hours;
      let stringMinutes = minutes;
      let stringSeconds = seconds;
      if (seconds < 10) {
        stringSeconds = "0" + stringSeconds;
      }
      if (minutes < 10) {
        stringMinutes = "0" + stringMinutes;
      }
      if (hours < 10) {
        stringHours = "0" + stringHours;
      }
      stopWatch.textContent = `${stringHours}:${stringMinutes}:${stringSeconds}`
      return setTimeout(() => boardController.startStopWatch(boardController), 1000);
    }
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
      this.stopTimer = false;
      this.isGameStarted = false;
      const winMessage = document.querySelector(".win-message");
      winMessage.classList.add("hidden");
      winMessage.textContent = "Congratulations! You have solved the puzzle in ";

    });
  }

  updateBoard() {
    document.querySelector(".board").addEventListener("contextmenu", (e) => {
      if (e.target.classList.contains("game-cell")) {
        const sound = new Audio("./sounds/cross.mp3");
        sound.play();
        if (!this.isGameStarted) {
          this.startStopWatch(this);
          this.isGameStarted = true;
        }
          const cell = e.target;
          const cellRow = +cell.getAttribute("data-row");
          const cellCol = +cell.getAttribute("data-col");
          this.setCellToWhite(cellRow, cellCol);
          if (cell.classList.contains("cross")) {
            cell.classList.remove("cross");
          } else {
            cell.classList.remove("selected");
            cell.classList.add("cross");
          }
      }
      return false;
    });
    document.querySelector(".board").addEventListener("click", (e) => {
      if (!this.isWon()) {
        if (e.target.classList.contains("game-cell")) {
          if (!this.isGameStarted) {
            this.startStopWatch(this);
            this.isGameStarted = true;
          }
          const cell = e.target;
          const cellRow = +cell.getAttribute("data-row");
          const cellCol = +cell.getAttribute("data-col");
          if (cell.classList.contains("selected")) {
            const emptyCellSound = new Audio("./sounds/empty-cell.mp3");
            emptyCellSound.play();
            this.setCellToWhite(cellRow, cellCol);
            cell.classList.remove("selected");
          } else {
            const gameCellSound = new Audio("./sounds/game-cell.mp3");
            gameCellSound.play();
            cell.classList.remove("cross");
            this.setCellToBlack(cellRow, cellCol);
            cell.classList.add("selected");
          }
        }
      }
      if (this.isWon()) {
        const levelWinSound = new Audio("./sounds/level-win.mp3");
        levelWinSound.play();
        const stopWatch = document.querySelector(".stop-watch");
        const winMessage = document.querySelector(".win-message");
        winMessage.textContent += document.querySelector(".stop-watch").textContent;
        this.stopTimer = true;
        stopWatch.textContent = "00:00:00";
        winMessage.classList.remove("hidden");
      }
    })
  }
}