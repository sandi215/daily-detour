# Game Design — Daily Detour

## Concept (chosen)

**Daily Detour** — a daily grid path puzzle. Every day a new 7×7 city map is
generated from the UTC date. Drive a courier from 🚗 to 🏁 in the fewest
moves, dodging road closures and one-way streets, grabbing bonus tiles.

## Why this concept (vs the alternatives)

| Candidate | Verdict |
|---|---|
| **A. Daily Detour (chosen)** | Original — not on the brief's "common ideas" list. Matches the brief's own examples ("daily challenges, puzzles, prompts, or maps"). Deterministic daily content with zero content pipeline. One shareable score (moves vs par). Natural Reddit hooks: streaks, leaderboard, "beat my score" comments. Builds cleanly in React + SVG with no heavy assets; fits the post viewport. |
| B. Spot the Shift | Daily spot-the-difference with programmatic SVG scenes. Strong visual craft, but scenes risk feeling repetitive and it has weaker community/sticky hooks. Backup concept. |
| C. Vault of the Day | Mastermind-style daily code cracker. Simplest to build, but closest to a known-game clone — the brief explicitly down-ranks clones unless "extremely unique". Rejected. |

Also rejected up front: Wordle-likes (clone), trivia (listed as common),
platformers (listed as common), anything about Reddit/karma/Snoo
("on-the-nose Reddit theming" is not a hack), space shooters.

## Rules of the game

- Grid 7×7. Start on the left edge, destination on the right edge.
- Tap an adjacent street to drive. Tap back to undo. No revisiting a street.
- **✕ Road closure:** blocked cell, cannot enter.
- **🔴 One-way street:** a red arrow marks a one-way street — drive ONLY in
  the direction the arrow points. The arrow sits in the middle of the cell
  you may not enter from its neighbour, pointing back the way you may
  drive. (Changed 3 Des after playtest: the old render drew the arrow on
  the edge pointing along the forbidden direction, which players read as
  "drive this way". The engine is unchanged — a forbidden directed edge —
  only the arrow's direction and position flipped to match what the
  arrow means to a player.)
- **⭐ Bonus tile:** stepping on one subtracts 1 move from your score.
- **Par** = shortest possible route (BFS, server-verified). 3 stars at par,
  2 stars at par+2, 1 star otherwise.
- One puzzle per day, same for everyone (seed = UTC date). Best score of the
  day counts; replays allowed to improve it.
- **Streak** grows on consecutive-day finishes. **Leaderboard** = top 10 of
  the day by moves, then time.

## Anti-"AI slop" measures (brief's #1 rejection reason)

- Distinct visual identity: warm city-map palette (#fff8e7 background,
  amber route, red one-way arrows), not a generic white card.
- Viewport-fitting: SVG grid scales to the post width (max 420px), inline
  splash is a compact teaser, not a wall of text.
- Human-player thinking: contextual hints ("Road closed! Find a detour."),
  undo/reset, end-state result card with a next step (copy score → comment).
- No lorem/generic copy: every string is game-specific.
- Accessibility: large tap targets (56px cells), high-contrast text, plain
  language instructions.

## Reddit-y hooks (judging criterion #3)

- Shared daily puzzle → everyone talks about the *same* map that day.
- Copy-score button produces a comment-ready line ("Daily Detour 2026-12-05:
  14 moves (par 12) ★★☆ — streak 3 days, rank #4 today. Can you beat it?").
- Streaks + leaderboard create return reasons beyond the puzzle itself.
- Future (build phase, if time): post-level comments integration — "today's
  best route" thread; flair for 3-star finishers. Not in the scaffold.

## Technical design

- **Deterministic generation** (`src/shared/puzzle.ts`): FNV-1a date hash →
  mulberry32 PRNG → carve one guaranteed solution path → add 8 blocked cells
  (off-path) → add 6 one-way restrictions (edges the solution doesn't use) →
  BFS verify solvable + par strictly above Manhattan distance (detours must
  matter) and at most Manhattan+6 (not sadistic). Retry with salted seed.
- **Server validation:** the client submits its route; the server regenerates
  the same puzzle from the date and re-validates (adjacency, no blocked
  cells, no forbidden edges, no revisits, start→destination). Scores can't be
  faked client-side.
- **Storage (Redis):** `daily-detour:scores:{date}` hash (userId → best
  {moves, seconds, username}); `daily-detour:streak:{userId}` hash
  (lastDate, count). Leaderboard computed from the hash (small scale).
- **Client:** splash (inline, fast) → expanded game view via
  `requestExpandedMode`. SVG grid, tap-to-move, timer, result card.

## Difficulty calibration

- Par is Manhattan + 1..6. A 7×7 grid keeps a round to ~1–3 minutes: bite-sized.
- Bonuses (up to 2) reward route exploration over the obvious path.
- If playtesting shows par too tight/loose, tune in `generatePuzzle`:
  blocked count (8), one-way count (6), par window (Manhattan+1..+6).
