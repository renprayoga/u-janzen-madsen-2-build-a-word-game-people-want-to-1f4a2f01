// Every tuning number and colour in one place. The playfield is a fixed
// 1280x720 logical area; the page scales it to the window, so no rule below
// depends on the screen size.
export const FIELD = { width: 1280, height: 720 };

/** Seconds on the clock when a game starts. */
export const START_TIME = 75;
/** Seconds added for every accepted word (clock never passes START_TIME). */
export const TIME_PER_WORD = 4;
/** Seconds lost for a wrong word. */
export const TIME_PENALTY_WRONG = 3;
/** Seconds lost for swapping the current word for a fresh one. */
export const TIME_COST_SWAP = 2;
/** Links after which the contract changes and the level rises. */
export const LINKS_PER_LEVEL = 6;

/** Points for a word's letters, plus the relation bonus below. */
export const POINTS_PER_LETTER = 1;
/** Bonus by relation: opposites pay most, synonyms next, same family least. */
export const RELATION_POINTS = { sejenis: 5, sinonim: 10, lawan: 15 };
/** Streak bonus: +1 per link in the current streak, capped here. */
export const STREAK_BONUS_CAP = 10;
/** Level-up bonus, in seconds, when the contract changes. */
export const LEVEL_TIME_BONUS = 5;
/**
 * Points multiplier for a link whose relation matches the active contract
 * (BEBAS has no multiplier — it is the warm-up round).
 */
export const CONTRACT_MULTIPLIER = 2;

/**
 * The contract cycle. A contract names the relation the next link should
 * have: matching it doubles the link's points. BEBAS accepts anything and
 * pays no bonus — it is the warm-up round.
 * [id, Indonesian label, English label, relation it rewards or 'any']
 */
export const CONTRACTS = [
  ['bebas', 'BEBAS', 'any link', 'any'],
  ['sejenis', 'SEJENIS', 'same family', 'sejenis'],
  ['sinonim', 'SINONIM', 'synonym', 'sinonim'],
  ['lawan', 'LAWAN KATA', 'opposite', 'lawan'],
];

/** How many suggestion chips the play screen shows. */
export const CHIP_COUNT = 3;

export const PALETTE = {
  backdrop: '#0e1a18',
  panel: '#17302b',
  panelEdge: '#2a4a42',
  ink: '#f4efe2',
  muted: '#9db8ac',
  faint: '#6d8a7e',
  accent: '#f2b544',
  teal: '#4fd1a5',
  coral: '#ff7a6b',
  chip: '#1e3d36',
  chipEdge: '#3a6b5c',
  current: '#f2b544',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'makna.best';
