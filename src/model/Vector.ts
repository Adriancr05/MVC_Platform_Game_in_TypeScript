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
 * @desc Provides a basic 2D vector math helper for positions, velocities, and
 * scaling.
 */

/** Represents a 2D vector with x and y components. */
export class Vector {
  /**
   * Creates a new Vector instance.
   * @param x - The x-coordinate (horizontal component)
   * @param y - The y-coordinate (vertical component)
   */
  constructor(public x: number, public y: number) {}

  /**
   * Adds another vector to this vector.
   * @param other - The vector to add to this one
   * @returns A new Vector representing the sum
   */
  plus(other: Vector): Vector {
    return new Vector(this.x + other.x, this.y + other.y);
  }

  /**
   * Multiplies this vector by a scalar factor.
   * @param factor - The scalar value to multiply by
   * @returns A new Vector with each component multiplied by the factor
   */
  times(factor: number): Vector {
    return new Vector(this.x * factor, this.y * factor);
  }
}
