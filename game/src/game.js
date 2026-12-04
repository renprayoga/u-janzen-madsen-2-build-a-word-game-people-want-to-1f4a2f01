// MAKNA — the game itself, as a pure state machine with no DOM in it, so
// the screenshot scenes can drive it headlessly and the page is a thin
// skin over it. One game: a chain of Indonesian words, each linked to the
// last by meaning. The clock is the opponent: every accepted word buys a
// few seconds back, every mistake costs some, and the contract card names
// which relation doubles the next link's points.
import {
  BEST_KEY,
  CHIP_COUNT,
  CONTRACTS,
  CONTRACT_MULTIPLIER,
  LEVEL_TIME_BONUS,
  LINKS_PER_LEVEL,
  POINTS_PER_LETTER,
  RELATION_POINTS,
  START_TIME,
  STREAK_BONUS_CAP,
  TIME_COST_SWAP,
  TIME_PENALTY_WRONG,
  TIME_PER_WORD,
} from './config.js';
import {
  allWords,
  familyNameOf,
  glossOf,
  isKnown,
  relationBetween,
  validNextWords,
} from './graph.js';
import { pickOne, shuffled } from './random.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

/**
 * A fresh game in the title state. `random` drives every choice the game
 * makes (start word, suggestion chips, swap word) so a seeded game replays.
 */
export function createGame(random) {
  return {
    random,
    screen: SCREEN_TITLE,
    current: null,
    chain: [],
    used: new Set(),
    score: 0,
    streak: 0,
    bestStreak: 0,
    links: 0,
    level: 1,
    contractIndex: 0,
    timeLeft: START_TIME,
    feedback: null,
    lastGain: 0,
    overReason: '',
  };
}

/** The active contract: { id, label, english, accepts }. */
export function contractOf(game) {
  const [id, label, english, accepts] = CONTRACTS[game.contractIndex % CONTRACTS.length];
  return { id, label, english, accepts };
}

/** Start a round: pick a random opening word and reset the clock. */
export function startGame(game) {
  game.screen = SCREEN_PLAY;
  game.chain = [];
  game.used = new Set();
  game.score = 0;
  game.streak = 0;
  game.bestStreak = 0;
  game.links = 0;
  game.level = 1;
  game.contractIndex = 0;
  game.timeLeft = START_TIME;
  game.feedback = null;
  game.lastGain = 0;
  game.overReason = '';
  game.current = pickOne(game.random, allWords());
  game.used.add(game.current);
  return game;
}

/** Back to the title screen, keeping nothing from the last round. */
export function toTitle(game) {
  game.screen = SCREEN_TITLE;
  game.current = null;
  game.chain = [];
  game.used = new Set();
  game.feedback = null;
  return game;
}

/**
 * Advance the clock by `dt` seconds. The game ends the moment the clock
 * hits zero; the caller stops ticking once the screen is 'over'.
 */
export function tick(game, dt) {
  if (game.screen !== SCREEN_PLAY) return game;
  game.timeLeft -= dt;
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    game.screen = SCREEN_OVER;
    game.overReason = 'Waktu habis — the clock ran out.';
  }
  return game;
}

/**
 * Clean a raw typed guess: lowercase, trim, keep letters only (Indonesian
 * words here use plain a–z). Returns '' for input with no letters at all.
 */
export function cleanGuess(raw) {
  return String(raw ?? '').toLowerCase().replace(/[^a-z]/g, '');
}

/**
 * Try to extend the chain with `raw` (typed text or a clicked chip).
 * Returns { ok, message } and updates the game: on success the word joins
 * the chain, scores, and buys time; on failure the clock is fined and the
 * streak resets. `message` is the feedback line the screen shows.
 */
export function submitWord(game, raw) {
  if (game.screen !== SCREEN_PLAY) return { ok: false, message: '' };
  const word = cleanGuess(raw);
  if (word === '') {
    return { ok: false, message: 'Ketik sebuah kata dulu — type a word first.' };
  }
  if (!isKnown(word)) {
    return reject(game, `“${word.toUpperCase()}” tidak ada di kamus game — not in the game's word list. Coba kata lain.`);
  }
  if (game.used.has(word)) {
    return reject(game, `“${word.toUpperCase()}” sudah dipakai di rantai ini — already used in this chain.`);
  }
  const relation = relationBetween(game.current, word);
  if (relation === null) {
    return reject(game, `“${word.toUpperCase()}” tidak berhubungan makna dengan “${game.current.toUpperCase()}” — no meaning link. Cari sinonim, lawan kata, atau kata sekeluarga.`);
  }
  return accept(game, word, relation);
}

function reject(game, message) {
  game.timeLeft = Math.max(0, game.timeLeft - TIME_PENALTY_WRONG);
  game.streak = 0;
  game.feedback = { kind: 'bad', text: message };
  if (game.timeLeft <= 0) {
    game.screen = SCREEN_OVER;
    game.overReason = 'Waktu habis — the clock ran out.';
  }
  return { ok: false, message };
}

function accept(game, word, relation) {
  const letters = word.length * POINTS_PER_LETTER;
  const bonus = RELATION_POINTS[relation];
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  const streakBonus = Math.min(game.streak, STREAK_BONUS_CAP);
  const contract = contractOf(game);
  const matches = contract.accepts !== 'any' && relation === contract.accepts;
  const gained = (letters + bonus + streakBonus) * (matches ? CONTRACT_MULTIPLIER : 1);
  game.score += gained;
  game.lastGain = gained;
  game.links += 1;
  game.timeLeft = Math.min(START_TIME, game.timeLeft + TIME_PER_WORD);
  const from = game.current;
  game.chain.push({ word, from, relation, points: gained });
  game.used.add(word);
  game.current = word;
  const relWord = relation === 'sejenis'
    ? `sejenis — same family (${familyNameOf(from)})`
    : relation === 'sinonim' ? 'sinonim — synonym' : 'lawan kata — opposite';
  game.feedback = {
    kind: 'good',
    text: `✓ ${word.toUpperCase()} — ${relWord} dari ${from.toUpperCase()}  (+${gained}${matches ? `, ×${CONTRACT_MULTIPLIER} KONTRAK!` : ''})`,
  };
  if (game.links % LINKS_PER_LEVEL === 0) {
    game.level += 1;
    game.contractIndex += 1;
    game.timeLeft = Math.min(START_TIME, game.timeLeft + LEVEL_TIME_BONUS);
    const next = contractOf(game);
    game.feedback.text += `  ·  LEVEL ${game.level}! Kontrak baru: ${next.label} (+${LEVEL_TIME_BONUS} dtk)`;
  }
  return { ok: true, message: game.feedback.text };
}

/**
 * Swap the current word for a fresh random one (not used yet), at a time
 * cost. A tactical tool: change the word when its family is played out or
 * its links pay too little. The replacement is always a word that HAS a
 * legal link (with an unused word to link to), so a swap never strands
 * the player; only when no such word is left does it fall back to any
 * fresh word. Returns false only when the whole lexicon is used up.
 */
export function swapWord(game) {
  if (game.screen !== SCREEN_PLAY) return { ok: false, message: '' };
  const fresh = allWords().filter((w) => !game.used.has(w));
  if (fresh.length === 0) return { ok: false, message: 'Tidak ada kata baru lagi.' };
  const withLink = fresh.filter(
    (w) => validNextWords(w, 'any', game.used).length > 0,
  );
  const pool = withLink.length > 0 ? withLink : fresh;
  game.current = pickOne(game.random, pool);
  game.used.add(game.current);
  game.timeLeft = Math.max(0, game.timeLeft - TIME_COST_SWAP);
  game.feedback = {
    kind: 'swap',
    text: `↻ Kata baru: ${game.current.toUpperCase()} (${glossOf(game.current)}) — new word, −${TIME_COST_SWAP} dtk.`,
  };
  if (game.timeLeft <= 0) {
    game.screen = SCREEN_OVER;
    game.overReason = 'Waktu habis — the clock ran out.';
  }
  return { ok: true, message: game.feedback.text };
}

/**
 * Up to CHIP_COUNT legal next words (any relation), shuffled, with the
 * ones matching the active contract first and starred — a player stuck
 * for a word can always click one, and the contract match is the one
 * worth chasing. Empty only when the current word's whole neighbourhood
 * is already used up — then swap.
 */
export function suggestions(game) {
  const contract = contractOf(game).accepts;
  const options = validNextWords(game.current, 'any', game.used);
  const mixed = shuffled(game.random, options);
  const matches = mixed.filter((o) => contract !== 'any' && o.relation === contract);
  const rest = mixed.filter((o) => !(contract !== 'any' && o.relation === contract));
  return [...matches, ...rest].slice(0, CHIP_COUNT);
}

/** The words in the chain so far, newest last, for the end screen. */
export function chainWords(game) {
  return game.chain.map((link) => link.word);
}

/** Best score kept in this browser, or 0 when there is none yet. */
export function readBest() {
  try {
    return Number(window.localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

/** Store a new best score; returns the best after storing. */
export function writeBest(score) {
  const best = Math.max(readBest(), score);
  try {
    window.localStorage.setItem(BEST_KEY, String(best));
  } catch {
    // Private mode or no storage: the score still shows for this round.
  }
  return best;
}
