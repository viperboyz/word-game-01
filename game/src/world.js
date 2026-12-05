// The game state: a 90-second chain of Indonesian words. Each new word must start with the
// last letter of the previous word and be in the word list. Correct words score, grow the combo
// and keep the chain going; wrong words cost time and break the combo.
import {
  GAME_SECONDS,
  HINT_PENALTY_SECONDS,
  MAX_COMBO_MULTIPLIER,
  MIN_WORD,
  POINTS_PER_LETTER,
  RARE_BONUS,
  RARE_LETTERS,
  START_WORD,
  WRONG_PENALTY_SECONDS,
} from './config.js';
import { WORD_SET, WORDS_BY_LETTER, firstWordStarting } from './words.js';

export const EVENT_NONE = 0;
export const EVENT_RIGHT = 1;
export const EVENT_WRONG = 2;
export const EVENT_OVER = 4;

export function createWorld() {
  const state = {
    timeLeft: GAME_SECONDS,
    score: 0,
    combo: 0,
    bestCombo: 0,
    chain: [],
    used: new Set(),
    typed: '',
    feedback: '',
    feedbackGood: true,
    hint: '',
    over: false,
    started: false,
  };

  function requiredLetter() {
    if (state.chain.length === 0) return '';
    return state.chain[state.chain.length - 1].slice(-1);
  }

  function freeLetter() {
    const letter = requiredLetter();
    return letter !== '' && (WORDS_BY_LETTER[letter] ?? []).length === 0;
  }

  function reset() {
    state.timeLeft = GAME_SECONDS;
    state.score = 0;
    state.combo = 0;
    state.bestCombo = 0;
    state.chain = [START_WORD];
    state.used = new Set([START_WORD]);
    state.typed = '';
    state.hint = '';
    state.feedback = `Kata awal: ${START_WORD.toUpperCase()} — lanjutkan dengan huruf “${requiredLetter().toUpperCase()}”!`;
    state.feedbackGood = true;
    state.over = false;
    state.started = true;
  }

  function hasRareLetter(word) {
    for (const ch of word) if (RARE_LETTERS.has(ch)) return true;
    return false;
  }

  /** Check a typed word; returns an event bit. Never throws on odd input. */
  function submitWord(raw) {
    if (state.over) return EVENT_NONE;
    const word = String(raw ?? '').trim().toLowerCase();
    const letter = requiredLetter();
    const free = freeLetter();
    if (word.length < MIN_WORD) {
      return wrong(`“${word || '…'}” terlalu pendek — minimal ${MIN_WORD} huruf.`);
    }
    if (!free && word[0] !== letter) {
      return wrong(`Harus diawali huruf “${letter.toUpperCase()}”, bukan “${word[0].toUpperCase()}”.`);
    }
    if (state.used.has(word)) {
      return wrong(`“${word}” sudah dipakai — cari kata lain!`);
    }
    if (!WORD_SET.has(word)) {
      return wrong(`“${word}” tidak ada di daftar kata kami. Coba kata lain!`);
    }
    const rare = hasRareLetter(word);
    state.combo += 1;
    if (state.combo > state.bestCombo) state.bestCombo = state.combo;
    const multiplier = Math.min(state.combo, MAX_COMBO_MULTIPLIER);
    const gained = word.length * POINTS_PER_LETTER * multiplier + (rare ? RARE_BONUS : 0);
    state.score += gained;
    state.chain.push(word);
    state.used.add(word);
    state.typed = '';
    state.hint = '';
    state.feedback = `+${gained} poin! “${word}” (${word.length} huruf × ${multiplier})${rare ? ' + huruf langka!' : ''} → lanjut huruf “${requiredLetter().toUpperCase()}”`;
    state.feedbackGood = true;
    return EVENT_RIGHT;
  }

  function wrong(message) {
    state.combo = 0;
    state.timeLeft = Math.max(0, state.timeLeft - WRONG_PENALTY_SECONDS);
    state.typed = '';
    state.feedback = `${message} (−${WRONG_PENALTY_SECONDS} detik)`;
    state.feedbackGood = false;
    if (state.timeLeft <= 0) state.over = true;
    return EVENT_WRONG;
  }

  /** Show one valid next word; costs time. Returns the word or null. */
  function showHint() {
    if (state.over) return null;
    const letter = requiredLetter();
    const word = freeLetter() ? firstWordStarting('a', state.used) : firstWordStarting(letter, state.used);
    if (!word) return null;
    state.hint = `Petunjuk: “${word}” (−${HINT_PENALTY_SECONDS} detik)`;
    state.timeLeft = Math.max(0, state.timeLeft - HINT_PENALTY_SECONDS);
    if (state.timeLeft <= 0) state.over = true;
    return word;
  }

  function step(dt) {
    if (state.over || !state.started) return EVENT_NONE;
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.over = true;
      return EVENT_OVER;
    }
    return EVENT_NONE;
  }

  return { state, reset, submitWord, showHint, step, requiredLetter, freeLetter };
}
