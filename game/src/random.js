// A small seeded random generator (xorshift32): the same seed gives the
// same game, which is what makes the screenshot scenes repeatable. The
// state is one 32-bit word; seeding with 0 falls back to a fixed nonzero
// state so the sequence never sticks.
export function createRandom(seed) {
  let s = (seed | 0) || 0x9e3779b9;
  return function random() {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) / 4294967296);
  };
}

/** Pick one element of `items` using `random`, without mutating the list. */
export function pickOne(random, items) {
  return items[Math.floor(random() * items.length)];
}

/**
 * A shuffled copy of `items` (Fisher-Yates, driven by `random`), so the
 * first n entries are a fair sample with no repeats.
 */
export function shuffled(random, items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}
