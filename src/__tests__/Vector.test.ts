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
 * @desc Unit tests for the Vector class.
 */

import {Vector} from '../model/Vector.js';

describe('Vector', () => {
  it('adds two vectors without mutating them', () => {
    const a = new Vector(1, 2);
    const b = new Vector(3, -4);
    const sum = a.plus(b);
    expect(sum).toEqual(new Vector(4, -2));
    expect(a).toEqual(new Vector(1, 2));
  });

  it('scales a vector by a factor', () => {
    expect(new Vector(2, -3).times(2)).toEqual(new Vector(4, -6));
    expect(new Vector(2, -3).times(-1)).toEqual(new Vector(-2, 3));
  });
});
