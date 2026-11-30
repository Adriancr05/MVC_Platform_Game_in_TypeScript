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
 * @desc Unit tests for the Player class (movement, gravity and jumping).
 */

import {Level} from '../model/Level.js';
import {SoundType} from '../model/SoundType.js';

const PLAN: string[] = [
  '          ',
  '          ',
  '          ',
  '    @     ',
  'xxxxxxxxxx',
];

/**
 * Lets the player fall until it rests on the floor.
 * @param level - Level to simulate
 */
function settle(level: Level): void {
  for (let i = 0; i < 60; i++) level.animate(1 / 60, {});
}

describe('Player', () => {
  it('stands on the floor because of gravity and collisions', () => {
    const level = new Level(PLAN, 3);
    settle(level);
    const player = level.getPlayer();
    expect(player.getSpeed().y).toBe(0);
    expect(player.getPosition().y + player.getSize().y).toBeCloseTo(4, 1);
  });

  it('moves right and left with the arrow keys', () => {
    const level = new Level(PLAN, 3);
    settle(level);
    const player = level.getPlayer();
    const startX = player.getPosition().x;
    level.animate(0.1, {right: true});
    expect(player.getPosition().x).toBeGreaterThan(startX);
    const midX = player.getPosition().x;
    level.animate(0.1, {left: true});
    expect(player.getPosition().x).toBeLessThan(midX);
  });

  it('jumps from the floor and plays the jump sound', () => {
    const sounds: SoundType[] = [];
    const level = new Level(PLAN, 3);
    level.onSoundCallback = (sound) => sounds.push(sound);
    settle(level);
    const player = level.getPlayer();
    const floorY = player.getPosition().y;
    level.animate(1 / 60, {up: true});
    level.animate(0.1, {});
    expect(player.getPosition().y).toBeLessThan(floorY);
    expect(sounds).toContain('jump');
  });
});
