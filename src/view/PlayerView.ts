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
 * @desc Defines the player data contract used by the rendering layer
 * (position, size, and movement speed).
 */

import {Vector} from '../model/Vector.js';

/**
 * Minimal data structure needed by the view to render the player
 * character.
 */
export interface PlayerView {
  position: Vector;
  size: Vector;
  speed: Vector;
}
