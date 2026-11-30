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
 * @desc Declares the sound events the model emits so the view can play them.
 */

/** Sound events emitted by the model during gameplay. */
export type SoundType =
  | 'coin'
  | 'jump'
  | 'die'
  | 'levelClear'
  | 'gameOver';
