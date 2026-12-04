// The page is a thin skin over the state machine in game.js: render()
// rebuilds every screen from the game state, and updateClock() moves only
// the timer bar, so the frame loop never rebuilds the DOM. All text is
// plain DOM (no canvas), which is what makes the screenshots readable.
import { START_TIME } from './config.js';
import {
  SCREEN_OVER,
  SCREEN_PLAY,
  SCREEN_TITLE,
  contractOf,
  readBest,
  suggestions,
} from './game.js';
import { familyNameOf, glossOf } from './graph.js';

/** Grab every element render() touches, once, by id. */
export function grabElements() {
  const ids = [
    'stage',
    'screen-title', 'screen-play', 'screen-over',
    'hud-score', 'hud-best', 'hud-level', 'hud-streak',
    'timer-fill', 'timer-text',
    'title-best', 'btn-start',
    'chain-trail', 'current-word', 'current-gloss', 'current-family',
    'contract-label', 'contract-en', 'contract-progress',
    'guess-input', 'btn-submit', 'chips', 'feedback', 'btn-swap',
    'over-reason', 'final-score', 'final-links', 'final-streak',
    'final-best', 'over-chain', 'btn-again', 'btn-menu',
  ];
  const els = {};
  for (const id of ids) els[id] = document.getElementById(id);
  return els;
}

function show(els, screen) {
  els.stage.dataset.screen = screen;
  els['screen-title'].hidden = screen !== SCREEN_TITLE;
  els['screen-play'].hidden = screen !== SCREEN_PLAY;
  els['screen-over'].hidden = screen !== SCREEN_OVER;
}

function chip(word, gloss, note) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'chip';
  b.dataset.word = word;
  b.innerHTML = `<span class="chip-word">${word.toUpperCase()}</span>`
    + `<span class="chip-gloss">${gloss}${note ? ` · ${note}` : ''}</span>`;
  return b;
}

/** The chain trail: the opening word plus each link, joined by arrows. */
function renderTrail(els, game) {
  const trail = els['chain-trail'];
  trail.textContent = '';
  if (game.chain.length === 0 && !game.current) return;
  const words = [];
  if (game.chain.length === 0) words.push(game.current);
  else {
    words.push(game.chain[0].from);
    for (const link of game.chain) words.push(link.word);
  }
  const shown = words.slice(-9);
  shown.forEach((word, i) => {
    if (i > 0) {
      const arrow = document.createElement('span');
      arrow.className = 'trail-arrow';
      arrow.textContent = '→';
      trail.appendChild(arrow);
    }
    const tile = document.createElement('span');
    tile.className = 'trail-word' + (i === shown.length - 1 ? ' trail-current' : '');
    tile.textContent = word.toUpperCase();
    trail.appendChild(tile);
  });
  if (words.length > shown.length) {
    const more = document.createElement('span');
    more.className = 'trail-more';
    more.textContent = `+${words.length - shown.length} lagi`;
    trail.prepend(more);
  }
}

/** Rebuild every screen from the game state. Call after each move. */
export function render(game, els) {
  show(els, game.screen);
  els['hud-score'].textContent = String(game.score);
  els['hud-best'].textContent = String(Math.max(readBest(), game.score));
  els['hud-level'].textContent = String(game.level);
  els['hud-streak'].textContent = String(game.streak);
  els['title-best'].textContent = String(readBest());

  if (game.screen === SCREEN_PLAY) {
    const contract = contractOf(game);
    els['contract-label'].textContent = contract.label;
    els['contract-en'].textContent = contract.english;
    const intoLevel = game.links % 6;
    els['contract-progress'].textContent =
      contract.id === 'bebas'
        ? `tautan ${intoLevel}/6 menuju level ${game.level + 1} · semua hubungan diterima`
        : `tautan ${intoLevel}/6 menuju level ${game.level + 1} · ${contract.label} = poin ×2`;
    els['current-word'].textContent = (game.current ?? '').toUpperCase();
    els['current-gloss'].textContent = glossOf(game.current ?? '');
    els['current-family'].textContent = `Keluarga: ${familyNameOf(game.current ?? '')}`;
    renderTrail(els, game);
    const box = els.chips;
    box.textContent = '';
    for (const opt of suggestions(game)) {
      const note = opt.relation === 'sejenis' ? 'sejenis'
        : opt.relation === 'sinonim' ? 'sinonim' : 'lawan kata';
      const star = contract.accepts !== 'any' && opt.relation === contract.accepts ? ' ★ ×2' : '';
      box.appendChild(chip(opt.word, glossOf(opt.word), note + star));
    }
    if (box.childElementCount === 0) {
      const hint = document.createElement('p');
      hint.className = 'chips-empty';
      hint.textContent = 'Semua kata sekitar sudah dipakai — tekan ↻ Kata baru.';
      box.appendChild(hint);
    }
    const fb = els.feedback;
    if (game.feedback) {
      fb.textContent = game.feedback.text;
      fb.className = `feedback feedback-${game.feedback.kind}`;
    } else {
      fb.textContent = 'Ketik kata yang berhubungan makna, lalu Enter — atau klik salah satu saran.';
      fb.className = 'feedback';
    }
  }

  if (game.screen === SCREEN_OVER) {
    els['over-reason'].textContent = game.overReason;
    els['final-score'].textContent = String(game.score);
    els['final-links'].textContent = String(game.links);
    els['final-streak'].textContent = String(game.bestStreak);
    els['final-best'].textContent = String(Math.max(readBest(), game.score));
    const list = els['over-chain'];
    list.textContent = '';
    const words = game.chain.length === 0
      ? (game.current ? [game.current] : [])
      : [game.chain[0].from, ...game.chain.map((l) => l.word)];
    words.forEach((word, i) => {
      if (i > 0) {
        const arrow = document.createElement('span');
        arrow.className = 'trail-arrow';
        arrow.textContent = '→';
        list.appendChild(arrow);
      }
      const tile = document.createElement('span');
      tile.className = 'trail-word';
      tile.textContent = word.toUpperCase();
      list.appendChild(tile);
    });
  }
  updateClock(game, els);
}

/** Move the timer bar and text only — cheap enough to run every frame. */
export function updateClock(game, els) {
  const left = Math.max(0, game.timeLeft);
  const frac = left / START_TIME;
  els['timer-fill'].style.width = `${(frac * 100).toFixed(1)}%`;
  els['timer-fill'].classList.toggle('timer-low', left <= 10);
  els['timer-text'].textContent = `${Math.ceil(left)} dtk`;
}
