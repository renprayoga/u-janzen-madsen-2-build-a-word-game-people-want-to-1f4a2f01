// The meaning graph: indexes the word list once, then answers the only
// question the game ever asks — "is this word related in meaning to that
// one, and how?" Lookups are O(1) through maps and sets; the graph is
// built once at boot, never per guess, so a guess costs the same however
// big the list grows.
//
// Relations, strongest first: a synonym pair beats an antonym pair beats
// sharing a family. When two words are both synonyms and family-mates
// (laut/samudra), the answer is 'sinonim'.
import { ANTONYMS, FAMILIES, SYNONYMS, WORDS } from './words.js';

/** Relation ids, in strength order. */
export const RELATIONS = ['sinonim', 'lawan', 'sejenis'];

/** Indonesian label shown on screen for a relation. */
export const RELATION_LABEL = {
  sinonim: 'sinonim',
  lawan: 'lawan kata',
  sejenis: 'sejenis',
};

/** Build the lookup tables from the word list. Runs once, at import. */
function buildGraph() {
  const byWord = new Map();
  const byFamily = new Map();
  for (const [word, gloss, family] of WORDS) {
    byWord.set(word, { word, gloss, family });
    if (!byFamily.has(family)) byFamily.set(family, []);
    byFamily.get(family).push(word);
  }
  const pairKey = (a, b) => (a < b ? `${a}|${b}` : `${b}|${a}`);
  const synonyms = new Set(SYNONYMS.map(([a, b]) => pairKey(a, b)));
  const antonyms = new Set(ANTONYMS.map(([a, b]) => pairKey(a, b)));
  return { byWord, byFamily, synonyms, antonyms, pairKey };
}

const GRAPH = buildGraph();

/** The lexicon entry for `word`, or null when the word is not in the game. */
export function lookup(word) {
  return GRAPH.byWord.get(word) ?? null;
}

/** True when `word` is a playable word at all. */
export function isKnown(word) {
  return GRAPH.byWord.has(word);
}

/**
 * The relation between two known words, or null when they are unrelated:
 * 'sinonim' when the pair is listed as synonyms, 'lawan' when listed as
 * antonyms, 'sejenis' when they share a family. Unknown words are
 * unrelated to everything.
 */
export function relationBetween(a, b) {
  if (a === b) return null;
  const ea = GRAPH.byWord.get(a);
  const eb = GRAPH.byWord.get(b);
  if (!ea || !eb) return null;
  const key = GRAPH.pairKey(a, b);
  if (GRAPH.synonyms.has(key)) return 'sinonim';
  if (GRAPH.antonyms.has(key)) return 'lawan';
  if (ea.family === eb.family) return 'sejenis';
  return null;
}

/**
 * Every word that can legally follow `current` under `contract`, skipping
 * words already used in this chain. `contract` is a relation id or 'any'.
 * The result is in list order (stable, so a seeded shuffle samples fairly).
 */
export function validNextWords(current, contract, used) {
  const out = [];
  for (const [word] of WORDS) {
    if (used.has(word) || word === current) continue;
    const rel = relationBetween(current, word);
    if (rel === null) continue;
    if (contract !== 'any' && rel !== contract) continue;
    out.push({ word, relation: rel });
  }
  return out;
}

/** Family name for a word, for the "sejenis" explanation line. */
export function familyNameOf(word) {
  const entry = GRAPH.byWord.get(word);
  if (!entry) return '';
  const fam = FAMILIES[entry.family];
  return fam ? fam[0] : entry.family;
}

/** All words, in list order (for picking a random start word). */
export function allWords() {
  return WORDS.map(([word]) => word);
}

/** Gloss lookup, for the small English line under each word tile. */
export function glossOf(word) {
  return GRAPH.byWord.get(word)?.gloss ?? '';
}
