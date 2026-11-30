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
 * @desc Unit tests for the GameModel class (level flow and lives).
 */

import {GameModel} from '../model/GameModel.js';
import {GAME_LEVELS} from '../model/GameLevels.js';

const PLANS: string[][] = [
  [' @ o ', 'xxxxx'],
  [' @  o ', 'xxxxxx'],
];

describe('GameModel', () => {
  it('throws if no level has been loaded', () => {
    expect(() => new GameModel(PLANS).getCurrentLevel()).toThrow();
  });

  it('resets to the first level with the given lives', () => {
    const model = new GameModel(PLANS);
    const level = model.reset(3);
    expect(model.getLevelIndex()).toBe(0);
    expect(model.getLives()).toBe(3);
    expect(level.getLives()).toBe(3);
    expect(model.getCurrentLevel()).toBe(level);
  });

  it('advances to the next level and detects the last one', () => {
    const model = new GameModel(PLANS);
    model.reset();
    expect(model.getIsLastLevel()).toBe(false);
    const next = model.loadNextLevel();
    expect(model.getLevelIndex()).toBe(1);
    expect(next.getWidth()).toBe(6);
    expect(model.getIsLastLevel()).toBe(true);
  });

  it('loses lives down to zero', () => {
    const model = new GameModel(PLANS);
    model.reset(2);
    model.loseLife();
    expect(model.getLives()).toBe(1);
    expect(model.getHasLivesRemaining()).toBe(true);
    model.loseLife();
    model.loseLife();
    expect(model.getLives()).toBe(0);
    expect(model.getHasLivesRemaining()).toBe(false);
  });

  it('reloads the current level as a fresh copy', () => {
    const model = new GameModel(PLANS);
    const first = model.reset();
    const reloaded = model.reloadCurrentLevel();
    expect(reloaded).not.toBe(first);
    expect(model.getLevelIndex()).toBe(0);
  });

  it('ships rectangular levels with exactly one player and at least one coin', () => {
    expect(GAME_LEVELS.length).toBeGreaterThan(0);
    for (const plan of GAME_LEVELS) {
      const width = plan[0].length;
      expect(plan.every((row) => row.length === width)).toBe(true);
      expect(plan.join('').split('@')).toHaveLength(2);
      expect(plan.join('')).toContain('o');
    }
  });
});
