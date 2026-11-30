/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @author Bruno Morales Hernández
 * @author Ezequiel Juan Canale Oliva
 * @since Apr 27 2026
 * @desc Application entry point that wires up game levels, MVC instances, and
 * launches gameplay.
 */

import {GAME_LEVELS} from './model/GameLevels.js';
import {GameController} from './controller/GameController.js';
import {GameModel} from './model/GameModel.js';
import {GameView} from './view/GameView.js';

/** Entry point of the game application. */
function main(): void {
  const canvas = document.getElementById('main-canvas');
  if (!(canvas instanceof HTMLCanvasElement)) {
    throw new TypeError('Main: #main-canvas not found or invalid');
  }

  const model = new GameModel(GAME_LEVELS);
  const view = new GameView(canvas, 'canvas');
  const controller = new GameController(model, view);

  controller.start();
}

main();
