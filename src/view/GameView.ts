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
 * @desc Defines the game’s view entry point, responsible for initializing the
 * display and forwarding frame rendering calls.
 */

import {CanvasDisplay, DrawFrameData} from './CanvasDisplay.js';

// Re-export display types for convenience
export {CanvasDisplay} from './CanvasDisplay.js';

export type DisplayType = 'canvas' | 'dom';

/** Single entry-point to the view layer. */
export class GameView {
  private canvasDisplay: CanvasDisplay | undefined;
  private readonly canvas: HTMLCanvasElement;
  private readonly displayType: DisplayType;

  /**
   * Creates a new GameView instance with injected rendering
   * dependencies.
   */
  constructor(canvas: HTMLCanvasElement, displayType: DisplayType = 'canvas') {
    this.canvas = canvas;
    this.displayType = displayType;
  }

  /**
   * Creates (or recreates) the display for a given level.
   * @param width - Width of the level in grid units
   * @param height - Height of the level in grid units
   */
  mount(width: number, height: number): void {
    if (this.displayType !== 'canvas') {
      throw new Error(
        `GameView: unsupported display type "${this.displayType}"`);
    }
    this.unmount();
    this.canvasDisplay = new CanvasDisplay(this.canvas, width, height);
  }

  /** Removes the current display and cleans up resources. */
  unmount(): void {
    this.canvasDisplay = undefined;
  }

  /**
   * Renders one complete frame of the game.
   * @param frameData - Aggregated frame rendering data
   * @throws {Error} If no display is mounted before calling drawFrame
   */
  drawFrame(frameData: DrawFrameData): void {
    if (!this.canvasDisplay) throw new Error('GameView: no display mounted');
    this.canvasDisplay.drawFrame(frameData);
  }
}
