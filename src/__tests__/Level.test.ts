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
 * @desc Unit tests for the Level class (parsing, obstacles and collisions).
 */

import {Level} from '../model/Level.js';
import {Vector} from '../model/Vector.js';
import {Coin} from '../model/Coin.js';
import {SoundType} from '../model/SoundType.js';

const PLAN: string[] = [
  '        ',
  ' @  o  =',
  'xxxx!!xx',
];

describe('Level', () => {
  describe('constructor', () => {
    it('reads the dimensions of the plan', () => {
      const level = new Level(PLAN, 3);
      expect(level.getWidth()).toBe(8);
      expect(level.getHeight()).toBe(3);
    });

    it('builds the static grid with walls and lava', () => {
      const grid = new Level(PLAN, 3).getGrid();
      expect(grid[2][0]).toBe('wall');
      expect(grid[2][4]).toBe('lava');
      expect(grid[0][0]).toBeNull();
    });

    it('creates the player, coins and moving lava as actors', () => {
      const level = new Level(PLAN, 3);
      const types = level.getActors().map((actor) => actor.getType()).sort();
      expect(types).toEqual(['coin', 'lava', 'player']);
      expect(level.getPlayer().getType()).toBe('player');
      expect(level.getNumberOfCoins()).toBe(1);
      expect(level.getNumberOfCollectedCoins()).toBe(0);
    });

    it('creates one lives indicator per life plus the score', () => {
      const ui = new Level(PLAN, 2).getUiElements();
      expect(ui.filter((element) => element.getType() === 'lives')).toHaveLength(2);
      expect(ui.filter((element) => element.getType() === 'score')).toHaveLength(1);
    });

    it('starts without a status', () => {
      const level = new Level(PLAN, 3);
      expect(level.getStatus()).toBeNull();
      expect(level.isFinished()).toBe(false);
    });
  });

  describe('obstacleAt', () => {
    const level = new Level(PLAN, 3);

    it('detects walls and lava tiles', () => {
      expect(level.obstacleAt(new Vector(0, 2), new Vector(1, 1))).toBe('wall');
      expect(level.obstacleAt(new Vector(4, 2), new Vector(1, 1))).toBe('lava');
    });

    it('returns an empty string for free space', () => {
      expect(level.obstacleAt(new Vector(1, 0), new Vector(1, 1))).toBe('');
    });

    it('treats the sides and top as walls and the bottom as lava', () => {
      expect(level.obstacleAt(new Vector(-1, 0), new Vector(1, 1))).toBe('wall');
      expect(level.obstacleAt(new Vector(8, 0), new Vector(1, 1))).toBe('wall');
      expect(level.obstacleAt(new Vector(0, -1), new Vector(1, 1))).toBe('wall');
      expect(level.obstacleAt(new Vector(0, 3), new Vector(1, 1))).toBe('lava');
    });
  });

  describe('playerTouched', () => {
    it('loses the level when touching lava', () => {
      const sounds: SoundType[] = [];
      const level = new Level(PLAN, 3);
      level.onSoundCallback = (sound) => sounds.push(sound);
      level.playerTouched('lava');
      expect(level.getStatus()).toBe('lost');
      expect(sounds).toEqual(['die']);
    });

    it('collects a coin and wins once every coin is collected', () => {
      const sounds: SoundType[] = [];
      const level = new Level(PLAN, 3);
      level.onSoundCallback = (sound) => sounds.push(sound);
      const coin = level.getActors().find((actor) => actor instanceof Coin);
      level.playerTouched('coin', coin);
      expect(level.getNumberOfCollectedCoins()).toBe(1);
      expect(level.getActors()).not.toContain(coin);
      expect(level.getStatus()).toBe('won');
      expect(sounds).toEqual(['coin', 'levelClear']);
    });

    it('finishes only after the finish delay has elapsed', () => {
      const level = new Level(PLAN, 3);
      level.playerTouched('lava');
      expect(level.isFinished()).toBe(false);
      level.animate(1.1, {});
      expect(level.isFinished()).toBe(true);
    });
  });

  describe('setLives', () => {
    it('updates the lives indicators', () => {
      const level = new Level(PLAN, 3);
      level.setLives(1);
      expect(level.getLives()).toBe(1);
      const lives = level.getUiElements().filter((e) => e.getType() === 'lives');
      expect(lives).toHaveLength(1);
    });
  });
});
