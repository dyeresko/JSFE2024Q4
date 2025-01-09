import { createInitialScreen } from "./initial-screen.js";
import { startClickHandler } from "./start-game.js";

const screen = createInitialScreen();
document.body.append(screen);
startClickHandler();

