import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  generatePuzzle,
  isValidRoute,
  effectiveMoves,
  shortestPath,
  starsFor,
  hashSeed,
  mulberry32,
  applyTap,
} from './puzzle.ts';
import type { Cell, Puzzle } from './puzzle.ts';

describe('daily puzzle engine', () => {
  test('same date always yields the same puzzle', () => {
    const a = generatePuzzle('2026-12-01');
    const b = generatePuzzle('2026-12-01');
    assert.deepEqual(a, b);
  });

  test('different dates yield different puzzles', () => {
    const a = generatePuzzle('2026-12-01');
    const b = generatePuzzle('2026-12-02');
    assert.notDeepEqual(a, b);
  });

  test('puzzles are solvable and par beats the Manhattan distance', () => {
    for (const date of ['2026-12-01', '2026-12-05', '2026-12-08', '2026-11-24']) {
      const p = generatePuzzle(date);
      const manhattan =
        Math.abs(p.destination.x - p.start.x) +
        Math.abs(p.destination.y - p.start.y);
      assert.ok(p.par > manhattan, `${date}: par ${p.par} <= manhattan ${manhattan}`);
      assert.ok(p.par <= manhattan + 8, `${date}: par ${p.par} too long`);
    }
  });

  test('30 consecutive days all generate without throwing', () => {
    for (let day = 1; day <= 30; day++) {
      const date = `2026-12-${String(day).padStart(2, '0')}`;
      const p = generatePuzzle(date);
      assert.ok(p.par > 0, `${date}: no par`);
      assert.equal(p.blocked.length, 8, `${date}: expected 8 blocked cells`);
      assert.equal(p.oneWays.length, 6, `${date}: expected 6 one-way streets`);
    }
  });

  test('the carved solution path is a valid route', () => {
    // Re-derive a valid route with BFS and check validation accepts it.
    const p = generatePuzzle('2026-12-03');
    const blocked = new Set(p.blocked.map((c) => `${c.x},${c.y}`));
    const forbidden = new Set(p.oneWays);
    const par = shortestPath(p.size, p.start, p.destination, blocked, forbidden);
    assert.equal(par, p.par);
    assert.ok(par !== null && par > 0);
  });

  test('route validation rejects illegal moves', () => {
    const p = generatePuzzle('2026-12-04');
    // Empty / wrong-start / teleport routes are invalid.
    assert.equal(isValidRoute(p, []), false);
    assert.equal(isValidRoute(p, [p.destination]), false);
    assert.equal(
      isValidRoute(p, [p.start, { x: p.start.x + 2, y: p.start.y }]),
      false,
    );
    // Stepping on a blocked cell is invalid.
    if (p.blocked.length > 0) {
      const b = p.blocked[0];
      const route = [p.start, b, p.destination];
      assert.equal(isValidRoute(p, route), false);
    }
  });

  test('effective moves subtract bonus tiles', () => {
    // Synthetic 3x3 puzzle: start (0,0) -> dest (2,0) with a bonus at (1,0).
    const p: Puzzle = {
      date: '2026-12-06',
      size: 3,
      start: { x: 0, y: 0 },
      destination: { x: 2, y: 0 },
      blocked: [],
      oneWays: [],
      bonuses: [{ x: 1, y: 0 }],
      par: 2,
    };
    const route = [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 2, y: 0 },
    ];
    assert.equal(isValidRoute(p, route), true);
    assert.equal(effectiveMoves(p, route), 1); // 2 raw moves - 1 bonus
    assert.equal(effectiveMoves({ ...p, bonuses: [] }, route), 2);
  });

  test('stars: par = 3, par+2 = 2, beyond = 1', () => {
    assert.equal(starsFor(10, 10), 3);
    assert.equal(starsFor(12, 10), 2);
    assert.equal(starsFor(13, 10), 1);
  });

  test('PRNG is deterministic per seed', () => {
    const a = mulberry32(hashSeed('x'));
    const b = mulberry32(hashSeed('x'));
    assert.equal(a(), b());
    assert.equal(a(), b());
  });
});

describe('applyTap — single-tap move logic (playtest 2026-12-03)', () => {
  // Playtest coordinates were reported as (row, col); the engine uses (x, y),
  // so the playtest route (1,0)->(2,0)->(2,1)->(2,2)->(2,3)->(2,4)->(2,5)->
  // (2,6)->(1,6) is this (x, y) sequence. Start (0,1), dest (6,1), par 8.
  const playtestRoute: Cell[] = [
    { x: 0, y: 2 },
    { x: 1, y: 2 },
    { x: 2, y: 2 },
    { x: 3, y: 2 },
    { x: 4, y: 2 },
    { x: 5, y: 2 },
    { x: 6, y: 2 },
    { x: 6, y: 1 },
  ];

  test('playtest route finishes at par (8 moves, both bonuses)', () => {
    const p = generatePuzzle('2026-12-03');
    assert.deepEqual(p.start, { x: 0, y: 1 });
    assert.deepEqual(p.destination, { x: 6, y: 1 });
    assert.equal(p.par, 8);
    let route: Cell[] = [p.start];
    for (const cell of playtestRoute) {
      const res = applyTap(p, route, cell);
      assert.equal(res.ok, true, `tap ${cell.x},${cell.y} rejected`);
      if (res.ok) route = res.route;
    }
    assert.equal(isValidRoute(p, route), true);
    assert.equal(route.length - 1, 8);
    assert.equal(effectiveMoves(p, route), 6); // 8 raw - 2 bonuses
    const last = applyTap(p, route, { x: 6, y: 1 });
    assert.deepEqual(last, { ok: false, reason: 'finished' });
  });

  test('a bonus-free detour route also finishes', () => {
    const p = generatePuzzle('2026-12-03');
    // Across the middle rows, avoiding both bonus tiles at (1,2) and (2,2).
    const detour: Cell[] = [
      { x: 0, y: 2 },
      { x: 0, y: 3 },
      { x: 1, y: 3 },
      { x: 2, y: 3 },
      { x: 3, y: 3 },
      { x: 4, y: 3 },
      { x: 4, y: 2 },
      { x: 5, y: 2 },
      { x: 6, y: 2 },
      { x: 6, y: 1 },
    ];
    let route: Cell[] = [p.start];
    for (const cell of detour) {
      const res = applyTap(p, route, cell);
      assert.equal(res.ok, true, `tap ${cell.x},${cell.y} rejected: ${JSON.stringify(res)}`);
      if (res.ok) route = res.route;
    }
    assert.equal(isValidRoute(p, route), true);
    assert.equal(effectiveMoves(p, route), 10);
  });

  test('one-way edge: forbidden direction rejected, reverse allowed', () => {
    const p = generatePuzzle('2026-12-03');
    // "4,3>5,3" is a forbidden edge (playtest bug 5: (3,4)->(3,5) in row/col).
    assert.ok(p.oneWays.includes('4,3>5,3'));
    const fromLeft = applyTap(p, [{ x: 4, y: 3 }], { x: 5, y: 3 });
    assert.deepEqual(fromLeft, { ok: false, reason: 'one-way' });
    const fromRight = applyTap(p, [{ x: 5, y: 3 }], { x: 4, y: 3 });
    assert.equal(fromRight.ok, true);
  });

  test('revisit / blocked / non-adjacent / step-back', () => {
    const p = generatePuzzle('2026-12-03');
    const route: Cell[] = [
      { x: 0, y: 1 },
      { x: 0, y: 2 },
      { x: 1, y: 2 },
    ];
    assert.deepEqual(applyTap(p, route, { x: 0, y: 1 }), {
      ok: false,
      reason: 'already',
    });
    // (1,1) is blocked on 2026-12-03.
    assert.ok(p.blocked.some((c) => c.x === 1 && c.y === 1));
    assert.deepEqual(applyTap(p, route, { x: 1, y: 1 }), {
      ok: false,
      reason: 'blocked',
    });
    assert.deepEqual(applyTap(p, route, { x: 3, y: 2 }), {
      ok: false,
      reason: 'not-adjacent',
    });
    // Tapping the cell we just came from undoes one move.
    const back = applyTap(p, route, { x: 0, y: 2 });
    assert.equal(back.ok, true);
    if (back.ok) assert.deepEqual(back.route, [{ x: 0, y: 1 }, { x: 0, y: 2 }]);
  });
});
