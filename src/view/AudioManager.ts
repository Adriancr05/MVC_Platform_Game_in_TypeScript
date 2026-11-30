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
 * @desc Manages game audio by mapping and playing sound effects and background
 * music with safe browser playback behavior.
 */

import {SoundType} from '../model/SoundType.js';
import {assetUrl} from './assetUrl.js';

/**
 * Manages audio playback for sound effects and background music in
 * the game.
 */
export class AudioManager {
  private readonly map: Map<SoundType, string> = new Map();
  private readonly sound: HTMLAudioElement;
  private readonly music: HTMLAudioElement;
  private readonly musicSource: string = assetUrl('sound/overworld.mp3');

  /**
   * Creates a new AudioManager instance and initializes audio
   * elements.
   */
  constructor() {
    this.music = new Audio();
    this.sound = new Audio();

    this.map.set('coin', assetUrl('sound/coin.wav'));
    this.map.set('jump', assetUrl('sound/jump-small.wav'));
    this.map.set('die', assetUrl('sound/mario-die.wav'));
    this.map.set('levelClear', assetUrl('sound/stage-clear.wav'));
    this.map.set('gameOver', assetUrl('sound/game-over.wav'));
  }

  /**
   * Plays a sound effect of the specified type.
   * @param soundType - The type of sound effect to play
   */
  play(soundType: SoundType): void {
    const source = this.map.get(soundType);
    if (source === undefined) return;
    this.sound.src = source;
    // The browser rejects playback until the user has interacted with the page.
    this.sound.play().catch(() => undefined);
  }

  /** Starts or resumes background music playback. */
  playBackground(): void {
    this.music.src = this.musicSource;
    this.music.loop = true;
    this.music.play().catch(() => undefined);
  }
}
