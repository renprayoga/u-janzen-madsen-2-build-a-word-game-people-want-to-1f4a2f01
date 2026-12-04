// The screenshot scenes behind ?shot=start|play|end. Each one plays the
// real rules forward from a fresh game with a fixed seed, steered by a
// simple autopilot (always take the first suggestion chip), so the frame
// is what a short game really looks like and the same seed always gives
// the same frame. The 'end' scene lets the clock run out after a good run,
// so the frame shows a real finished game.
import { SCREEN_OVER, startGame, submitWord, suggestions, tick } from './game.js';

const PLAY_LINKS = 8;
const END_LINKS = 12;
const STEP = 1 / 30;

/** Play `count` links with the autopilot; returns false if it gets stuck. */
function autopilot(game, count) {
  for (let i = 0; i < count; i += 1) {
    const options = suggestions(game);
    if (options.length === 0) return false;
    const res = submitWord(game, options[0].word);
    if (!res.ok) return false;
  }
  return true;
}

/**
 * Set `game` to the named scene (start, play or end; any other name is
 * start). The caller renders right after and marks the shot ready.
 */
export function stageShot(name, game) {
  if (name !== 'play' && name !== 'end') return;
  startGame(game);
  if (name === 'play') {
    autopilot(game, PLAY_LINKS);
    // A mid-game clock, so the timer bar reads as a game in progress.
    game.timeLeft = 42;
    return;
  }
  autopilot(game, END_LINKS);
  // Let the clock run out with no more input: step the real tick until
  // the game ends, exactly as a player staring at the screen would.
  for (let guard = 0; guard < 10000 && game.screen !== SCREEN_OVER; guard += 1) {
    tick(game, STEP);
  }
}
