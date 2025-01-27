import { Board } from "./models/Board.js";
import { BoardController } from "./controllers/BoardController.js";
import { BoardView } from "./views/BoardView.js";

const board = new Board(5, [[0, 1, 1, 0, 0], [0, 1, 1, 0, 0], [1, 1, 1, 0, 0], [1, 1, 0, 1, 1], [1, 0, 0, 0, 1]]);
const boardView = new BoardView();
const boardController = new BoardController(board, boardView);
boardController.renderBoardView();
boardController.updateBoard();
