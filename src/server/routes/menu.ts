import { Hono } from 'hono';
import { createGamePost } from '../core/post';

export const menu = new Hono();

/** Moderator menu action: "Create a new post" — posts today's puzzle. */
menu.post('/post-create', async (c) => {
  const result = await createGamePost();
  return c.json({ ok: true, postId: result?.id ?? null });
});
