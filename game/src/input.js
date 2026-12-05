// Keyboard + mouse input: letters type into the word box, Enter submits, Backspace deletes,
// Escape pauses, and the hint / start / again buttons are clickable rectangles the renderer owns.
export const ACTION_CONFIRM = 'confirm';
export const ACTION_PAUSE = 'pause';

export function createInput(canvas, onKey) {
  function isLetter(key) {
    return key.length === 1 && key >= 'a' && key <= 'z';
  }

  function onKeyDown(event) {
    if (event.key === 'Enter') {
      onKey(ACTION_CONFIRM);
      event.preventDefault();
      return;
    }
    if (event.key === 'Escape' || event.key === 'p' || event.key === 'P') {
      onKey(ACTION_PAUSE);
      event.preventDefault();
      return;
    }
    if (event.key === 'Backspace') {
      onKey('backspace');
      event.preventDefault();
      return;
    }
    const key = event.key.toLowerCase();
    if (isLetter(key)) onKey(key);
  }

  window.addEventListener('keydown', onKeyDown);

  function clickPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return { x: (event.clientX - rect.left) * (canvas.width / rect.width), y: (event.clientY - rect.top) * (canvas.height / rect.height) };
  }

  return { clickPoint };
}
