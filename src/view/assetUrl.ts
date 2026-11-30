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
 * @desc Resolves static asset paths against the base URL the app is served
 * from, so they work both locally and on GitHub Pages.
 */

/**
 * Builds the URL of a file stored in `public/assets/`.
 * @param path - Path relative to the assets folder (e.g. `img/player.png`)
 * @returns URL prefixed with the Vite base path
 */
export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}assets/${path}`;
}
