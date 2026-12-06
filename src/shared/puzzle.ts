/**
 * Daily Detour — deterministic daily puzzle engine.
 *
 * Every player on a given UTC date gets the exact same puzzle: the puzzle is
 * generated purely from the date string, so the server and the client agree
 * without any stored puzzle data, and the daily leaderboard is fair.
 */

export type Cell = { x: number; y: number };

/** A forbidden directed move, encoded as "x,y>nx,ny" (one-way street). */
export type ForbiddenEdge = string;

export type Puzzle = {
  date: string; // YYYY-MM-DD (UTC)
  size: number; // grid is size x size (7)
  start: Cell;
  destination: Cell;
  blocked: Cell[]; // road-closed cells
  oneWays: ForbiddenEdge[]; // directed moves that are not allowed
  bonuses: Cell[]; // bonus tiles: stepping on one shaves 1 move off your score
  par: number; // shortest possible move count (BFS)
};

/** FNV-1a 32-bit hash of a string. */
export function hashSeed(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** mulberry32 — tiny deterministic PRNG. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const key = (c: Cell): string => `${c.x},${c.y}`;
const edgeKey = (from: Cell, to: Cell): string =>
  `${from.x},${from.y}>${to.x},${to.y}`;

const DIRS: Cell[] = [
  { x: 1, y: 0 },
  { x: -1, y: 0 },
  { x: 0, y: 1 },
  { x: 0, y: -1 },
];

/** BFS shortest path length respecting blocked cells + forbidden edges. */
export function shortestPath(
  size: number,
  start: Cell,
  destination: Cell,
  blocked: Set<string>,
  forbidden: Set<string>,
): number | null {
  const route = shortestPathRoute(size, start, destination, blocked, forbidden);
  return route === null ? null : route.length - 1;
}

/** BFS shortest route (list of cells) or null if unreachable. */
export function shortestPathRoute(
  size: number,
  start: Cell,
  destination: Cell,
  blocked: Set<string>,
  forbidden: Set<string>,
): Cell[] | null {
  const parent = new Map<string, Cell | null>();
  const queue: Cell[] = [start];
  parent.set(key(start), null);
  while (queue.length > 0) {
    const cur = queue.shift()!;
    if (cur.x === destination.x && cur.y === destination.y) {
      const route: Cell[] = [];
      let node: Cell | null = cur;
      while (node !== null) {
        route.unshift(node);
        node = parent.get(key(node)) ?? null;
      }
      return route;
    }
    for (const dir of DIRS) {
      const next = { x: cur.x + dir.x, y: cur.y + dir.y };
      if (next.x < 0 || next.y < 0 || next.x >= size || next.y >= size) continue;
      if (blocked.has(key(next))) continue;
      if (forbidden.has(edgeKey(cur, next))) continue;
      if (parent.has(key(next))) continue;
      parent.set(key(next), cur);
      queue.push(next);
    }
  }
  return null;
}

/**
 * Generate the puzzle for a UTC date. Deterministic: same date always yields
 * the same puzzle. Blocked cells are biased onto the direct Manhattan
 * corridor so detours actually matter; BFS verifies the puzzle is solvable
 * and computes par. Retries with a salted seed until the puzzle is good.
 */
export function generatePuzzle(date: string): Puzzle {
  const size = 7;
  for (let attempt = 0; attempt < 500; attempt++) {
    const rand = mulberry32(hashSeed(`daily-detour:${date}:${attempt}`));
    const start: Cell = { x: 0, y: 1 + Math.floor(rand() * (size - 2)) };
    const destination: Cell = {
      x: size - 1,
      y: 1 + Math.floor(rand() * (size - 2)),
    };
    const manhattan =
      Math.abs(destination.x - start.x) + Math.abs(destination.y - start.y);
    const onCorridor = (c: Cell): boolean =>
      Math.abs(c.x - start.x) +
        Math.abs(c.y - start.y) +
        Math.abs(destination.x - c.x) +
        Math.abs(destination.y - c.y) ===
      manhattan;

    // Blocked cells: mostly on the direct corridor (forces detours).
    const blocked = new Set<string>();
    const blockedCells: Cell[] = [];
    let tries = 0;
    while (blockedCells.length < 8 && tries++ < 300) {
      const c = {
        x: Math.floor(rand() * size),
        y: Math.floor(rand() * size),
      };
      if (rand() < 0.6 && !onCorridor(c)) continue;
      if (blocked.has(key(c))) continue;
      if (c.x === start.x && c.y === start.y) continue;
      if (c.x === destination.x && c.y === destination.y) continue;
      blocked.add(key(c));
      blockedCells.push(c);
    }

    // One-way streets: forbid a random directed edge.
    const forbidden = new Set<string>();
    const oneWays: ForbiddenEdge[] = [];
    tries = 0;
    while (oneWays.length < 6 && tries++ < 300) {
      const from = {
        x: Math.floor(rand() * size),
        y: Math.floor(rand() * size),
      };
      const dir = DIRS[Math.floor(rand() * DIRS.length)];
      const to = { x: from.x + dir.x, y: from.y + dir.y };
      if (to.x < 0 || to.y < 0 || to.x >= size || to.y >= size) continue;
      if (blocked.has(key(from)) || blocked.has(key(to))) continue;
      const e = edgeKey(from, to);
      if (forbidden.has(e)) continue;
      forbidden.add(e);
      oneWays.push(e);
    }

    const route = shortestPathRoute(size, start, destination, blocked, forbidden);
    if (route === null) continue;
    const par = route.length - 1;
    if (par <= manhattan) continue; // detours must matter
    if (par > manhattan + 8) continue; // not sadistically long

    // Bonus tiles: two cells on one shortest route (off the start/finish).
    const bonuses: Cell[] = [];
    const interior = route.slice(2, -2);
    for (let i = 0; i < interior.length && bonuses.length < 2; i++) {
      if (rand() < 0.4) bonuses.push(interior[i]);
    }

    return {
      date,
      size,
      start,
      destination,
      blocked: blockedCells,
      oneWays,
      bonuses,
      par,
    };
  }
  throw new Error(`Could not generate a solvable puzzle for ${date}`);
}

/** Validate a player route against the puzzle rules. */
export function isValidRoute(puzzle: Puzzle, route: Cell[]): boolean {
  if (route.length < 2) return false;
  if (route[0].x !== puzzle.start.x || route[0].y !== puzzle.start.y) {
    return false;
  }
  const last = route[route.length - 1];
  if (last.x !== puzzle.destination.x || last.y !== puzzle.destination.y) {
    return false;
  }
  const blocked = new Set(puzzle.blocked.map(key));
  const forbidden = new Set(puzzle.oneWays);
  const seen = new Set<string>();
  for (let i = 0; i < route.length; i++) {
    const c = route[i];
    if (c.x < 0 || c.y < 0 || c.x >= puzzle.size || c.y >= puzzle.size) {
      return false;
    }
    if (blocked.has(key(c))) return false;
    if (seen.has(key(c))) return false; // no revisiting a cell
    seen.add(key(c));
    if (i > 0) {
      const prev = route[i - 1];
      if (Math.abs(c.x - prev.x) + Math.abs(c.y - prev.y) !== 1) return false;
      if (forbidden.has(edgeKey(prev, c))) return false;
    }
  }
  return true;
}

/** Effective move count: raw moves minus bonus tiles stepped on. */
export function effectiveMoves(puzzle: Puzzle, route: Cell[]): number {
  const bonusSet = new Set(puzzle.bonuses.map(key));
  let bonusHits = 0;
  for (const c of route) if (bonusSet.has(key(c))) bonusHits++;
  return route.length - 1 - bonusHits;
}

/** Why a tap was rejected. */
export type TapRejection =
  | 'finished'
  | 'already'
  | 'blocked'
  | 'not-adjacent'
  | 'one-way';

export type TapResult =
  | { ok: true; route: Cell[]; finished: boolean }
  | { ok: false; reason: TapRejection };

/**
 * Pure single-tap move logic, shared by the client and the tests.
 *
 * Mirrors the rules in isValidRoute, plus the step-back rule (tapping the
 * cell you just came from undoes one move). The client MUST call this
 * against the latest route (not a stale render closure) — see game.tsx,
 * which keeps the route in a synchronously-updated ref for exactly this
 * reason: rapid taps otherwise validate against the pre-move tip and get
 * wrongly rejected as "not adjacent".
 */
export function applyTap(
  puzzle: Puzzle,
  route: Cell[],
  cell: Cell,
): TapResult {
  if (route.length === 0) return { ok: false, reason: 'finished' };
  const tip = route[route.length - 1];
  if (tip.x === puzzle.destination.x && tip.y === puzzle.destination.y) {
    return { ok: false, reason: 'finished' };
  }
  if (route.length >= 2) {
    const prev = route[route.length - 2];
    if (cell.x === prev.x && cell.y === prev.y) {
      return { ok: true, route: route.slice(0, -1), finished: false };
    }
  }
  const routeSet = new Set(route.map(key));
  if (routeSet.has(key(cell))) return { ok: false, reason: 'already' };
  const blocked = new Set(puzzle.blocked.map(key));
  if (blocked.has(key(cell))) return { ok: false, reason: 'blocked' };
  if (Math.abs(cell.x - tip.x) + Math.abs(cell.y - tip.y) !== 1) {
    return { ok: false, reason: 'not-adjacent' };
  }
  const forbidden = new Set(puzzle.oneWays);
  if (forbidden.has(edgeKey(tip, cell))) {
    return { ok: false, reason: 'one-way' };
  }
  const next = [...route, cell];
  const finished =
    cell.x === puzzle.destination.x && cell.y === puzzle.destination.y;
  return { ok: true, route: next, finished };
}

/** 1–3 stars from moves vs par. */
export function starsFor(moves: number, par: number): 1 | 2 | 3 {
  if (moves <= par) return 3;
  if (moves <= par + 2) return 2;
  return 1;
}

/** Today's UTC date as YYYY-MM-DD. */
export function todayUtc(): string {
  return new Date().toISOString().slice(0, 10);
}
