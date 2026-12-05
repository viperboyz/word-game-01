// Tunables for Sambung Kata: Pasar Kata.
export const STEP = 1 / 60;
export const GAME_SECONDS = 90;
export const MIN_WORD = 3;
export const WRONG_PENALTY_SECONDS = 5;
export const HINT_PENALTY_SECONDS = 3;
export const POINTS_PER_LETTER = 10;
export const RARE_BONUS = 25;
export const MAX_COMBO_MULTIPLIER = 5;
export const BEST_KEY = 'sambung-kata-pasar-kata-best';
export const START_WORD = 'pasar';
/** Letters that earn the rare-letter bonus when a submitted word contains one. */
export const RARE_LETTERS = new Set(['f', 'j', 'k', 'q', 'v', 'w', 'x', 'z']);
