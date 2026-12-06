import { Hono } from 'hono';
import { context, redis } from '@devvit/web/server';
import {
  generatePuzzle,
  isValidRoute,
  effectiveMoves,
  starsFor,
  todayUtc,
} from '../../shared/puzzle';
import type {
  InitResponse,
  SubmitScoreRequest,
  SubmitScoreResponse,
  LeaderboardResponse,
  LeaderboardEntry,
} from '../../shared/api';

export const api = new Hono();

const scoreKey = (date: string) => `daily-detour:scores:${date}`;
const streakKey = (userId: string) => `daily-detour:streak:${userId}`;

function yesterdayUtc(date: string): string {
  const d = new Date(`${date}T00:00:00.000Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

/** GET /api/init — today's puzzle + who you are. */
api.get('/init', async (c) => {
  const date = todayUtc();
  const puzzle = generatePuzzle(date);
  const username = context.username ?? 'redditor';
  const body: InitResponse = {
    type: 'init',
    postId: context.postId ?? '',
    username,
    date,
    puzzle,
  };
  return c.json(body);
});

/** POST /api/score — validate a route server-side and record the best score. */
api.post('/score', async (c) => {
  const { date, route, seconds } = (await c.req.json()) as SubmitScoreRequest;
  const puzzle = generatePuzzle(date);
  const userId = context.userId ?? 'anonymous';
  const username = context.username ?? 'redditor';

  if (!isValidRoute(puzzle, route)) {
    const body: SubmitScoreResponse = {
      type: 'submit-score',
      accepted: false,
      moves: 0,
      par: puzzle.par,
      stars: 1,
      bestMoves: 0,
      streak: 0,
      rank: 0,
      reason: 'Route breaks the rules (blocked road, one-way street, or a jump).',
    };
    return c.json(body, 400);
  }

  const moves = effectiveMoves(puzzle, route);
  const stars = starsFor(moves, puzzle.par);

  // Best score for this user today (lower moves win; ties broken by time).
  const existing = await redis.hGet(scoreKey(date), userId);
  let bestMoves = moves;
  if (existing) {
    const prev = JSON.parse(existing) as { moves: number; seconds: number };
    if (prev.moves < moves || (prev.moves === moves && prev.seconds <= seconds)) {
      bestMoves = prev.moves;
    } else {
      await redis.hSet(scoreKey(date), {
        [userId]: JSON.stringify({ moves, seconds, username }),
      });
    }
  } else {
    await redis.hSet(scoreKey(date), {
      [userId]: JSON.stringify({ moves, seconds, username }),
    });
  }

  // Streak: +1 if the previous UTC day was also played.
  const streakData = await redis.hGetAll(streakKey(userId));
  const lastDate = streakData['lastDate'];
  let streak = 1;
  if (lastDate === yesterdayUtc(date)) {
    streak = parseInt(streakData['count'] ?? '0', 10) + 1;
  }
  await redis.hSet(streakKey(userId), {
    lastDate: date,
    count: String(streak),
  });

  // Rank among today's players (by moves, then seconds).
  const all = await redis.hGetAll(scoreKey(date));
  const sorted = Object.values(all)
    .map((v) => JSON.parse(v) as { moves: number; seconds: number })
    .sort((a, b) => a.moves - b.moves || a.seconds - b.seconds);
  const rank =
    sorted.findIndex((s) => s.moves === moves && s.seconds === seconds) + 1;

  const body: SubmitScoreResponse = {
    type: 'submit-score',
    accepted: true,
    moves,
    par: puzzle.par,
    stars,
    bestMoves,
    streak,
    rank,
  };
  return c.json(body);
});

/** GET /api/leaderboard?date=YYYY-MM-DD — today's top 10. */
api.get('/leaderboard', async (c) => {
  const date = c.req.query('date') ?? todayUtc();
  const puzzle = generatePuzzle(date);
  const all = await redis.hGetAll(scoreKey(date));
  const entries = Object.values(all)
    .map((v) => JSON.parse(v) as { moves: number; seconds: number; username: string })
    .sort((a, b) => a.moves - b.moves || a.seconds - b.seconds);
  const top: LeaderboardEntry[] = entries.slice(0, 10).map((e) => ({
    username: e.username,
    moves: e.moves,
    seconds: e.seconds,
  }));
  const userId = context.userId ?? 'anonymous';
  const yourRank = userId in all ? entries.findIndex(
    (e) => e.username === (JSON.parse(all[userId]) as { username: string }).username,
  ) + 1 : null;
  const body: LeaderboardResponse = {
    type: 'leaderboard',
    date,
    par: puzzle.par,
    top,
    totalPlayers: entries.length,
    yourRank,
  };
  return c.json(body);
});
