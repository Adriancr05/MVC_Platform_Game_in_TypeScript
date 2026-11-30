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
 * @desc Defines the UI actor that represents remaining lives with a
 * lightweight wobble animation.
 */

import {Actor} from './Actor.js';
import {Vector} from './Vector.js';

/**
 * Represents a UI element that displays the player's remaining
 * lives.
 */
export class Lives extends Actor {
  private readonly basePosition: Vector;
  private wobble: number;

  /**
   * Creates a new Lives UI element at the specified position.
   * @param position - The position vector where the life indicator should be
   * placed
   */
  constructor(position: Vector) {
    super();
    this.basePosition = position;
    this.position = position;
    this.size = new Vector(1, 1);
    this.type = 'lives';
    this.wobble = (this.basePosition.x + this.basePosition.y) % (Math.PI * 2);
  }

  /**
   * Updates the Lives UI element with a subtle floating animation.
   * @param step - Optional time step in seconds since the last frame
   */
  act(step?: number): void {
    if (step === undefined) return;
    const wobbleSpeed = 5;
    const wobbleDist = 0.04;
    this.wobble += step * wobbleSpeed;
    const wobbleOffset = Math.sin(this.wobble) * wobbleDist;
    this.setPosition(this.basePosition.plus(new Vector(0, wobbleOffset)));
  }
}
