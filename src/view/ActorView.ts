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
 * @desc Declares the minimal actor data contract used by the rendering layer
 * to draw game entities.
 */

import {Vector} from '../model/Vector.js';
import {ActorType} from '../model/Actor.js';

/**
 * Minimal data structure needed by the view to render any actor in the
 * game world.
 */
export interface ActorView {
  type: ActorType;
  position: Vector;
  size: Vector;
}
