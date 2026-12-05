// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules forward
// from a fresh world, submitting real valid words from the word list, so the frame is what a
// short game really looks like and the same seed always gives the same frame.
import { firstWordStarting } from './words.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

/** Submit the first valid next word, if one exists. */
function playOneWord(world) {
  const state = world.state;
  const letter = world.requiredLetter();
  const word = world.freeLetter()
    ? firstWordStarting('a', state.used)
    : firstWordStarting(letter, state.used);
  if (word === null) return false;
  world.submitWord(word);
  return true;
}

export function stageShot(name, world) {
  world.reset();
  if (name !== 'play' && name !== 'end') {
    return { screen: SCREEN_TITLE, best: 0 };
  }
  if (name === 'play') {
    // Six real words, a few seconds apart: a lively mid-game frame.
    for (let i = 0; i < 6 && !world.state.over; i += 1) {
      playOneWord(world);
      world.step(3);
    }
    return { screen: SCREEN_PLAY, best: world.state.score };
  }
  // End: keep playing until the clock runs out, then the game-over screen shows real stats.
  let guard = 0;
  while (!world.state.over && guard < 200) {
    playOneWord(world);
    world.step(3);
    guard += 1;
  }
  return { screen: world.state.over ? SCREEN_OVER : SCREEN_PLAY, best: world.state.score };
}
