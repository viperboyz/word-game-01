// Boot and the one loop: input is read every frame, the clock advances in fixed 1/60 s steps
// while playing, and the renderer paints what is there. The game moves between four screens:
// title, play, paused and game over.
//
// ?seed=N fixes the shuffle. ?shot=start|play|end (with &seed=N) stages that scene instead of
// running the loop, paints it twice and sets window.__shotReady for a screenshot.
import { BEST_KEY, STEP } from './config.js';
import { createWorld, EVENT_OVER } from './world.js';
import { ACTION_CONFIRM, ACTION_PAUSE, createInput } from './input.js';
import { createRenderer, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

const MAX_FRAME = 0.25;
const MAX_TYPED = 15;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const world = createWorld();
const renderer = createRenderer(canvas);

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name, world);
  let painted = 0;
  function paint() {
    renderer.draw(world.state, scene.screen, scene.best);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas, onKey);
  let screen = SCREEN_TITLE;
  let best = readBest();
  let accumulator = 0;
  let last = performance.now();

  function announce(message) {
    status.textContent = message;
  }

  function startGame() {
    world.reset();
    screen = SCREEN_PLAY;
    announce('Permainan dimulai. Kata awal: pasar.');
  }

  function endGame() {
    screen = SCREEN_OVER;
    if (world.state.score > best) {
      best = world.state.score;
      saveBest(best);
    }
    announce(`Waktu habis! Skor akhir ${world.state.score}. Rantai ${world.state.chain.length} kata.`);
  }

  function onKey(action) {
    if (action === ACTION_PAUSE) {
      if (screen === SCREEN_PLAY) {
        screen = SCREEN_PAUSED;
        announce('Jeda.');
      } else if (screen === SCREEN_PAUSED) {
        screen = SCREEN_PLAY;
        announce('Lanjut main.');
      }
      return;
    }
    if (action === ACTION_CONFIRM) {
      if (screen === SCREEN_TITLE || screen === SCREEN_OVER) {
        startGame();
        return;
      }
      if (screen === SCREEN_PLAY) {
        world.submitWord(world.state.typed);
        announce(world.state.feedback);
        return;
      }
      return;
    }
    if (screen !== SCREEN_PLAY) return;
    if (action === 'backspace') {
      world.state.typed = world.state.typed.slice(0, -1);
      return;
    }
    if (typeof action === 'string' && world.state.typed.length < MAX_TYPED) {
      world.state.typed += action;
    }
  }

  canvas.addEventListener('click', (event) => {
    const point = input.clickPoint(event);
    const hit = renderer.buttonAt(screen, point.x, point.y);
    if (hit === 'start' || hit === 'again') startGame();
    else if (hit === 'hint' && screen === SCREEN_PLAY) {
      const word = world.showHint();
      if (word !== null) announce(world.state.hint);
    } else if (screen === SCREEN_PAUSED) {
      screen = SCREEN_PLAY;
    }
  });

  function frame(now) {
    const elapsed = Math.min(MAX_FRAME, (now - last) / 1000);
    last = now;
    if (screen === SCREEN_PLAY) {
      accumulator += elapsed;
      while (accumulator >= STEP) {
        accumulator -= STEP;
        if (world.step(STEP) & EVENT_OVER) {
          endGame();
          break;
        }
      }
    }
    renderer.draw(world.state, screen, best);
    requestAnimationFrame(frame);
  }

  announce('Sambung Kata: Pasar Kata. Tekan Enter untuk mulai.');
  requestAnimationFrame(frame);
}

if (shot !== null) runShot(shot);
else runGame();
