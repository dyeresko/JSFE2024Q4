import { createInitialScreen } from "./initial-screen.js";
import { startClickHandler } from "./start-game.js";
import { processUserInteraction } from "./interaction.js";

const screen = createInitialScreen();
document.body.append(screen);
startClickHandler();
processUserInteraction();

