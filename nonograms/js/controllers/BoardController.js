import { Board } from "../models/Board.js";

export class BoardController {
  board;
  boardView;
  isDarkMode = false;
  isGameStarted= false;
  activeStopWatches = [];
  templates = {1: [[0, 1, 1, 1, 1], [0, 0, 0, 1, 1], [0, 1, 0, 0, 0], [1, 1, 1, 0, 0], [1, 1, 1, 0, 0]],
    2: [[1, 1, 0, 0, 0], [1, 1, 1, 0, 0], [1, 0, 0, 0, 0], [1, 1, 0, 1, 1], [0, 1, 0, 1, 1]],
     3: [[0, 1, 0, 1, 1], [1, 1, 1, 0, 0], [0, 0, 1, 1, 1], [0, 0, 0, 1, 1], [0, 0, 0, 1, 1]],
      4: [[1, 0, 1, 1, 1], [0, 0, 1, 1, 1], [0, 0, 0, 0, 1], [1, 0, 0, 0, 1], [1, 1, 1, 0, 0]],
       5: [[0, 0, 0, 1, 1], [1, 0, 1, 1, 1], [1, 0, 0, 1, 1], [1, 1, 0, 0, 1], [0, 1, 0, 0, 0]],}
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
    let id = setTimeout(() => boardController.startStopWatch(boardController), 1000);
    boardController.activeStopWatches.push(id);
    return id;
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

  hideWinMessage() {
    const winMessage = document.querySelector(".win-message");
    const congrats = document.querySelector(".congrats");
    winMessage.classList.add("hidden");
    congrats.classList.add("hidden");
    winMessage.textContent = "You have solved the puzzle in ";
  }

  renderBoard(template) {
    this.board = new Board(5, template);
    this.boardView.renderCells(this.board);
    this.boardView.renderTips(this.board);
  }
  clearTimeouts() {
    for (let i = 0; i < this.activeStopWatches.length; i += 1) {
      clearTimeout(this.activeStopWatches[i]);
    }
    this.activeStopWatches = [];
  }
  clearStopWatch() {
    const stopWatch = document.querySelector(".stop-watch");
    this.clearTimeouts();
    stopWatch.textContent = "00:00:00";
  }

  darkModeButtonHandler() {
    const selectTemplate = document.querySelector(".select-template");
    document.querySelector(".dark-mode-switch").addEventListener("click", () => {
      if (!this.isDarkMode) {
        this.isDarkMode = true;
        document.body.classList.add("dark-mode-background");
        const buttons = document.querySelectorAll(".button");
        selectTemplate.classList.add("dark-mode-background");
        document.querySelector(".board").classList.add("dark-mode-board");
        document.querySelector(".board").classList.remove("white-board");
        const cells = document.querySelectorAll(".cell");
        for (const cell of cells) {
          if (cell.classList.contains("white-selected")) {
              cell.classList.add("dark-selected");
              cell.classList.remove("white-selected");
          }
          cell.classList.add("dark-mode-cell");
          cell.classList.remove("white-cell");
        }
        document.querySelector(".top-clue").classList.add("dark-top-clue");
        document.querySelector(".top-clue").classList.remove("white-top-clue");
        document.querySelector(".left-clue").classList.add("dark-left-clue");
        document.querySelector(".left-clue").classList.remove("white-left-clue");
        for (const button of buttons) {
          button.classList.remove("button");
          button.classList.add("dark-mode-button");
        }
      } else {
        this.isDarkMode = false;
        document.body.classList.remove("dark-mode-background");
        const buttons = document.querySelectorAll(".dark-mode-button");
        selectTemplate.classList.remove("dark-mode-background");
        document.querySelector(".board").classList.remove("dark-mode-board");
        document.querySelector(".board").classList.add("white-board");
        const cells = document.querySelectorAll(".cell");
        for (const cell of cells) {
          if (cell.classList.contains("dark-selected")) {
              cell.classList.remove("dark-selected");
              cell.classList.add("white-selected");
          }
          cell.classList.remove("dark-mode-cell");
          cell.classList.add("white-cell");
        }
        document.querySelector(".top-clue").classList.remove("dark-top-clue");
        document.querySelector(".top-clue").classList.add("white-top-clue");
        document.querySelector(".left-clue").classList.remove("dark-left-clue");
        document.querySelector(".left-clue").classList.add("white-left-clue");
        for (const button of buttons) {
          button.classList.add("button");
          button.classList.remove("dark-mode-button");
        }
      }
    });
  }

  startGame() {
    this.darkModeButtonHandler();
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
      let sound = new Audio("./sounds/cross.mp3");
      sound.volume = 0;
      sound.play();
      this.isGameStarted = false;
      this.hideWinMessage();
      this.updateBoard();
      this.clearStopWatch();
    });
    document.querySelector(".restart-button").addEventListener("click", (e) => {
      const boardWrapper = document.querySelector(".board-wrapper");
      if (boardWrapper) {
        boardWrapper.remove();
      }
      this.renderBoard(this.templates[selectTemplate.value]);
      this.updateBoard();
      this.isGameStarted = false;
      this.hideWinMessage();
    });
    document.querySelector(".continue-button").addEventListener("click", (e) => {
      this.hideWinMessage();
      this.clearTimeouts();
      const save = JSON.parse(localStorage.getItem("board"));
      const boardWrapper = document.querySelector(".board-wrapper");
      if (boardWrapper) {
        boardWrapper.remove();
      }
      this.renderBoard(save.board.templateCells);
      const cells = document.querySelectorAll(".game-cell");
      for (const cell of cells) {
        const cellRow = +cell.getAttribute("data-row");
        const cellCol = +cell.getAttribute("data-col");
        if (save.board.gameCells[cellRow][cellCol] === 1) {
          this.setCellToBlack(cellRow, cellCol);
          cell.classList.add("selected");
        }
        for (let i = 0; i < save.crossIndexes.length; i += 1) {
          if (cellRow === save.crossIndexes[i][0] && cellCol === save.crossIndexes[i][1]) {
            cell.classList.add("cross");
          }
        }
      }
      document.querySelector(".stop-watch").textContent = save.time;
      this.stopTimer = false;
      this.startStopWatch(this);
      this.isGameStarted = true;
      this.updateBoard();
    })
    document.querySelector(".save-button").addEventListener("click", (e) => {
      const cells = document.querySelectorAll(".game-cell");
      const crossIndexes = [];
      for (const cell of cells) {
        const cellRow = +cell.getAttribute("data-row");
        const cellCol = +cell.getAttribute("data-col");
        if (cell.classList.contains("cross")) {
          crossIndexes.push([cellRow, cellCol]);
        }
      }
      localStorage.setItem("board",  JSON.stringify({board: this.board, time: document.querySelector(".stop-watch").textContent, crossIndexes: crossIndexes}));
    })
  }

  gameBoardRightClickHandler() {
    document.querySelector(".board").addEventListener("contextmenu", (e) => {
      if (e.target.classList.contains("game-cell")) {
        const sound = new Audio("./sounds/cross.mp3");
        sound.play();
        if (!this.isGameStarted) {
          this.clearTimeouts();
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
            if (this.isDarkMode) {
              cell.classList.remove("dark-selected");
            } else {
              cell.classList.remove("white-selected");
            }
            cell.classList.add("cross");
          }
      }
      return false;
    });
  }

  gameBoardClickHandler() {
    document.querySelector(".board").addEventListener("click", (e) => {
      if (!this.isWon()) {
        if (e.target.classList.contains("game-cell")) {
          if (!this.isGameStarted) {
            this.clearTimeouts();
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
            if (this.isDarkMode) {
              cell.classList.add("dark-selected");
              cell.classList.remove("white-selected");
            } else {
              cell.classList.remove("dark-selected");
              cell.classList.add("white-selected");
            }
            cell.classList.add("selected");
          }
        }
      }
      if (this.isWon()) {
        document.querySelector(".save-button").disabled = true;
        const levelWinSound = new Audio("./sounds/level-win.mp3");
        levelWinSound.play();
        const winMessage = document.querySelector(".win-message");
        winMessage.textContent += document.querySelector(".stop-watch").textContent;
        this.clearStopWatch();
        const congrats = document.querySelector(".congrats");
        congrats.classList.remove("hidden");
        winMessage.classList.remove("hidden");
      }
    })
  }

  updateBoard() {
    this.gameBoardRightClickHandler();
    this.gameBoardClickHandler();
  }
}

