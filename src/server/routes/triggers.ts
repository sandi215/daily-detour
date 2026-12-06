import { Hono } from 'hono';

export const triggers = new Hono();

/** Runs when the app is installed on a subreddit. Nothing to seed: puzzles
 * are generated deterministically from the UTC date. */
triggers.post('/on-app-install', async (c) => {
  return c.json({ ok: true });
});
