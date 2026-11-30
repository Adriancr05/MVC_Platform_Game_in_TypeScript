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
 * @desc Defines the UI score actor, including update logic for score-increase
 * animation feedback.
 */

import {Actor} from './Actor.js';
import {Vector} from './Vector.js';

/**
 * Represents a UI element that displays the player's current
 * score.
 */
export class Score extends Actor {
  private animationTimer = 0;
  private isAnimating = false;

  /**
   * Creates a new Score UI element at the specified position.
   * @param position - The position vector where the score display should be
   * placed.
   */
  constructor(position: Vector) {
    super();
    this.position = position;
    this.size = new Vector(1, 1);
    this.type = 'score';
  }

  /**
   * Updates the Score UI element's animation state.
   * @param step - Optional time step in seconds since the last frame
   */
  act(step?: number): void {
    if (this.isAnimating && step) {
      this.animationTimer += step;
      if (this.animationTimer >= 0.3) {
        this.isAnimating = false;
        this.animationTimer = 0;
      }
    }
  }

  /** Triggers a visual effect when the score increases. */
  onScoreIncrease(): void {
    this.isAnimating = true;
    this.animationTimer = 0;
  }

  /**
   * Checks if the score increase animation is currently playing.
   * @returns `true` if animation is active, `false` otherwise
   */
  isAnimatingScore(): boolean {
    return this.isAnimating;
  }

  /**
   * Gets the animation progress (0 to 1).
   * @returns Animation progress where 0 = start, 1 = complete
   */
  getAnimationProgress(): number {
    if (!this.isAnimating) return 0;
    return Math.min(1, this.animationTimer / 0.3);
  }
}
