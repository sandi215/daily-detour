# Daily Detour 🚗

A bite-sized daily puzzle game for Reddit, built on **Devvit Web** for the
Reddit's Game of the Day Hackathon (Nov 11 – Dec 8, 2026).

## What is it?

Every day, a brand-new city grid is generated — the same map for every
player that day. You are a courier who has to drive from the start (🚗) to
the finish flag (🏁) in as few moves as possible. But the city fights back:

- **✕ Road closures** — blocked streets you cannot drive through.
- **🔴 One-way streets** — red arrows mark a direction you are *not* allowed
  to drive. The other direction is fine.
- **⭐ Bonus tiles** — drive over one and it shaves 1 move off your score.

The shortest possible route is the **par**. Beat par and you earn 3 stars.
Finish within par + 2 for 2 stars, anything else is 1 star.

## How to play

1. Tap a street next to your courier to drive there. Tap back to undo a move.
2. You cannot revisit a street, jump over streets, drive through a road
   closure, or drive the wrong way down a one-way street.
3. Reach the 🏁 flag to finish. Your moves and time are recorded.
4. Your best score of the day counts. Play again to improve it — but your
   streak only grows when you finish on consecutive days.
5. Copy your score and paste it in the comments to challenge the subreddit.

## Daily loop

- **One puzzle per day**, generated deterministically from the UTC date
  (`src/shared/puzzle.ts`). No two days repeat, and everyone plays the same
  map — so the daily leaderboard is fair.
- **Streaks** — finish on consecutive days to grow your streak.
- **Leaderboard** — top 10 players of the day, ranked by moves, then time.
- **Result card** — stars, moves vs par, streak, and rank, with a
  copy-your-score button that invites comments (Reddit-y by design).

## Tech

- **Devvit Web** — React 19 + Tailwind CSS 4 + Vite client, Hono server,
  Redis for scores/streaks/leaderboards.
- **No build step on the server side beyond `vite build`** — the
  `@devvit/start` plugin bundles client (`dist/client`) and server
  (`dist/server/index.cjs`) from `devvit.json`.
- **Server-validated scores** — the route is re-validated on the server
  against the same deterministic puzzle, so scores can't be faked from the
  client.

## Project layout

```
devvit.json            App manifest (entrypoints, menu, triggers, permissions)
src/shared/puzzle.ts   Deterministic daily puzzle generator + route validation
src/shared/api.ts      Client/server API contract types
src/server/            Hono app: /api/init, /api/score, /api/leaderboard,
                       /internal/menu/post-create, /internal/triggers/*
src/client/splash.tsx  Inline feed view (fast, lightweight)
src/client/game.tsx    Expanded view — the playable game
```

## Commands

```bash
npm install        # install dependencies
npm run dev        # playtest on your test subreddit (needs devvit login)
npm run build      # vite build (client + server)
npm run test:types # tsc --noEmit
npm run test:unit  # node --test puzzle engine tests
npm run deploy     # type-check + lint + devvit upload (private, NOT publish)
```

> The app is intentionally **not published** — per the hackathon rules, it
> stays private and is playtested only. Publishing happens after the
> hackathon, if ever.

## Hackathon submission

- App listing: `https://developers.reddit.com/apps/daily-detour`
- Demo post: public test subreddit post running the game (see BUILD-PLAN.md)
- Demo video (optional, <1 min): YouTube link on the Devpost form
- This README, the Devpost text description, and the public repo link
