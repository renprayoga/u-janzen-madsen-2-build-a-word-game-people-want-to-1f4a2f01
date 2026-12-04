// MAKNA — boot and wiring. The page is a thin skin: main.js owns the
// frame loop and the controls, game.js owns the rules, render.js owns the
// DOM. With ?shot=start|play|end&seed=N the page stages one deterministic
// scene for a screenshot instead of starting the loop, and sets
// window.__shotReady once the frame is painted.
import { createRandom } from './random.js';
import {
  SCREEN_OVER,
  SCREEN_PLAY,
  SCREEN_TITLE,
  createGame,
  startGame,
  submitWord,
  swapWord,
  tick,
  toTitle,
  writeBest,
} from './game.js';
import { grabElements, render, updateClock } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number(params.get('seed'));
const seed = Number.isFinite(seedParam) && seedParam !== 0
  ? seedParam
  : (Date.now() % 2147483647) || 7;

const game = createGame(createRandom(seed));
const els = grabElements();
const statusEl = document.getElementById('status');

function announce(text) {
  statusEl.textContent = text;
}

/** What the loop watches to know the DOM needs a rebuild. */
function signature() {
  return [
    game.screen, game.links, game.score, game.streak, game.level,
    game.current, game.feedback ? game.feedback.text : '',
  ].join('|');
}

function doSubmit(raw) {
  const res = submitWord(game, raw);
  els['guess-input'].value = '';
  els['guess-input'].focus();
  render(game, els);
  announce(res.message);
  return res;
}

function wireControls() {
  els['btn-start'].addEventListener('click', () => {
    startGame(game);
    render(game, els);
    els['guess-input'].focus();
    announce('Game dimulai. Kata pertama: ' + (game.current ?? '').toUpperCase());
  });
  els['btn-submit'].addEventListener('click', () => doSubmit(els['guess-input'].value));
  els['guess-input'].addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') {
      ev.preventDefault();
      doSubmit(els['guess-input'].value);
    }
  });
  els.chips.addEventListener('click', (ev) => {
    const button = ev.target.closest('.chip');
    if (button && button.dataset.word) doSubmit(button.dataset.word);
  });
  els['btn-swap'].addEventListener('click', () => {
    const res = swapWord(game);
    render(game, els);
    announce(res.message);
  });
  els['btn-again'].addEventListener('click', () => {
    startGame(game);
    render(game, els);
    els['guess-input'].focus();
  });
  els['btn-menu'].addEventListener('click', () => {
    toTitle(game);
    render(game, els);
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Enter') return;
    if (game.screen === SCREEN_TITLE) els['btn-start'].click();
    else if (game.screen === SCREEN_OVER) els['btn-again'].click();
  });
}

if (shot) {
  // Screenshot mode: stage one deterministic scene, paint it once, and
  // never start the clock — the frame must not move under the camera.
  stageShot(shot, game);
  render(game, els);
  requestAnimationFrame(() => {
    window.__shotReady = true;
  });
} else {
  wireControls();
  render(game, els);
  let last = signature();
  let bestWritten = false;
  let prev = performance.now();
  const loop = (now) => {
    const dt = Math.min(0.25, (now - prev) / 1000);
    prev = now;
    if (game.screen === SCREEN_PLAY) {
      tick(game, dt);
      updateClock(game, els);
    }
    if (game.screen === SCREEN_OVER && !bestWritten) {
      bestWritten = true;
      writeBest(game.score);
      announce(`Waktu habis. Skor akhir ${game.score}.`);
    }
    const sig = signature();
    if (sig !== last) {
      last = sig;
      render(game, els);
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
