# Devpost Submission Draft — Daily Detour (Reddit's Game of the Day Hackathon)

**Prepared:** 6 Dec 2026 ~23:00 WIB (night before target submit day, 8 Dec)
**Deadline:** Tue 8 Dec 2026 18:00 PT = **Wed 9 Dec 2026 09:00 WIB**
**Submit URL:** https://redditgameofday2026.devpost.com/submissions/new
(login as Devpost `sandixhunter` — already registered for this hackathon)
**Status of this draft:** text ready. Links marked TBD below are NOT ready —
see "Readiness checklist" at the bottom.

---

## Title

Daily Detour

## Tagline

A bite-sized daily grid puzzle: drive the courier home in as few moves as
possible — the same map for everyone, every day.

## Description (paste into the Devpost description field)

**Daily Detour** is a daily puzzle game built on Reddit's Developer Platform
(Devvit Web). Every day, a brand-new 7×7 city grid is generated — the same
map for every player that day. You are a courier who has to drive from the
start (🚗) to the finish flag (🏁) in as few moves as possible. But the city
fights back:

- **✕ Road closures** — blocked streets you cannot drive through.
- **🔴 One-way streets** — red arrows mark a direction you are *not* allowed
  to drive. The other direction is fine.
- **⭐ Bonus tiles** — drive over one and it shaves 1 move off your score.

The shortest possible route is the **par**, computed by BFS and verified on
the server. Finish at par for 3 stars, within par + 2 for 2 stars, anything
else for 1 star.

### How to play

1. Tap a street next to your courier to drive there. Tap back to undo a move.
2. You cannot revisit a street, jump over streets, drive through a road
   closure, or drive the wrong way down a one-way street.
3. Reach the 🏁 flag to finish. Your moves and time are recorded.
4. Your best score of the day counts. Play again to improve it — but your
   streak only grows when you finish on consecutive days.
5. Copy your score and paste it in the comments to challenge the subreddit.

### The daily loop

- **One puzzle per day**, generated deterministically from the UTC date. No
  two days repeat, and everyone plays the same map — so the daily
  leaderboard is fair.
- **Streaks** — finish on consecutive days to grow your streak.
- **Leaderboard** — top 10 players of the day, ranked by moves, then time.
- **Result card** — stars, moves vs par, streak, and rank, with a
  copy-your-score button that invites comments ("Daily Detour 2026-12-03:
  8 moves (par 8) ★★★ — streak 1 day. Can you beat it?").

### Why the scores are real

Scores are **validated server-side**: the client submits its route and the
server regenerates the same puzzle from the date and re-validates it
(adjacency, no blocked cells, no forbidden one-way edges, no revisits,
start → destination). Scores can't be faked from the client.

### Built with

Devvit Web (React 19 + Tailwind CSS 4 + Vite client, Hono server, Redis for
scores, streaks and leaderboards), TypeScript, deterministic puzzle
generation (FNV-1a date hash → mulberry32 PRNG → BFS-verified par).

### Links

- **App listing:** https://developers.reddit.com/apps/courier-detour
- **Demo post (play it here):**
  https://www.reddit.com/r/courier_detour_dev/comments/1yboo9y/daily_detour_20261203_can_you_beat_par/
- **Test subreddit:** https://www.reddit.com/r/courier_detour_dev/
- **Public repo:** TBD — https://github.com/sandi215/daily-detour
  (repo does not exist yet; create + upload before submitting)
- **Demo video (<1 min):** TBD — no video recorded yet

---

## Devpost form fields (for the browser task)

| Field | Value |
|---|---|
| Project title | Daily Detour |
| Tagline | A bite-sized daily grid puzzle: drive the courier home in as few moves as possible — the same map for everyone, every day. |
| Description | Paste the "Description" section above (including the Links block) |
| Try it out / Website URL | https://www.reddit.com/r/courier_detour_dev/comments/1yboo9y/daily_detour_20261203_can_you_beat_par/ |
| Video URL | TBD (optional per rules, but strongly recommended) |
| GitHub / repo link | TBD — https://github.com/sandi215/daily-detour (create first) |
| Built with | Devvit Web, React, TypeScript, Tailwind CSS, Vite, Hono, Redis |
| Images | Optional — screenshot of the game grid if available |
| App listing + demo post links | Must appear in the description (they do, in the Links block above) |

**Do NOT click "publish app" anywhere.** The Devvit app stays private
(upload + playtest only) per the hackathon rules.

---

## Readiness checklist (verified 6 Dec ~23:00 WIB)

| Item | Status | Evidence / note |
|---|---|---|
| Submission text draft | ✅ READY | This file |
| Devpost hackathon page + rules | ✅ VERIFIED LIVE | redditgameofday2026.devpost.com + /rules read 6 Dec 22:57 WIB; deadline, prizes ($35,000), and submit requirements unchanged vs RESEARCH.md |
| App name / slug | ✅ CONFIRMED | `courier-detour` in devvit.json (daily-detour / daily-detour-game / detour-daily were all taken) |
| App listing live | ⚠️ NOT VERIFIABLE from here | https://developers.reddit.com/apps/courier-detour — browser.open blocked by policy for developers.reddit.com in this environment; parent must verify via device-browser task |
| Demo post live | ⚠️ NOT VERIFIABLE from here + VERSION RISK | https://www.reddit.com/r/courier_detour_dev/comments/1yboo9y/daily_detour_20261203_can_you_beat_par/ — reddit.com blocked for browser.open here. Recorded live 3 Dec 15:15 WIB, BUT created BEFORE the v0.0.4 upload (~15:30). PLAN.md says upload alone is not enough: the installation needs "Update" pressed + a NEW post + re-playtest. No record that happened. **Parent must verify the post runs v0.0.4 (tap the 🏁 cell — the v0.0.3 bug) and, if not, press Update + create a fresh demo post.** |
| Code state (v0.0.4 fixes) | ✅ IN WORKING TREE, uncommitted | git log: only 1 commit (scaffold). All 7 playtest fixes from 3 Des exist as uncommitted changes (game.tsx, puzzle.ts, post.ts, tests). Unit tests 13/13 pass, `test:types` clean (re-run 6 Dec 23:00 WIB). dist/ built 3 Des 08:30, newer than all sources — dist is current. |
| Polish Hari 2 (6 Des) | ❌ NOT DONE | No file in the folder changed after 3 Des 08:30 (all mtimes 2–3 Des). Hari 2 items untouched: play 3–4 different days, par tuning, viewport/contrast polish, leaderboard empty state, error states, timer edge cases. Nothing to re-verify in code — it simply never happened. |
| Demo video (<1 min) | ❌ NOT DONE | No video file anywhere in the project folder. Optional per rules, but PLAN.md treats it as required for judging clarity. Needs: screen-record the demo post being played (splash → play → finish → result card + copy-score), upload to Sandi's YouTube (Public/Unlisted). |
| Public repo sandi215/daily-detour | ❌ DOES NOT EXIST | `git ls-remote` fails with auth-prompt error; control test against known-public repo openverse-tunes succeeds, so the failure means the repo is absent (not a network issue). Must be created in the GitHub web UI first (PAT cannot create repos), then upload files. |
| Subreddit public + <200 members | ⚠️ VERIFY via browser | r/courier_detour_dev must be public (or devvit-dev-bot installed) for judges; member count not checked from here. |
| Feedback survey (+$200, optional) | ❌ NOT DONE | Optional; skip if it costs submit time. |
| Devpost account | ✅ READY | sandixhunter, registered for this hackathon (verified 26 Nov) |

## Files to upload when creating the public repo (node_modules EXCLUDED)

From `~/workspace/hackathons/reddit-game-of-the-day/` — upload everything
**except** `node_modules/` (huge, reinstallable via `npm install`).
`dist/` is generated build output — excludable (rebuild with `npm run build`),
but harmless to include; prefer excluding it for a clean repo.
There is **no .gitignore** in the folder — add one excluding
`node_modules/` and `dist/` at upload time (or before).

Upload list: `README.md`, `PLAN.md`, `BUILD-PLAN.md`, `GAME-DESIGN.md`,
`RESEARCH.md`, `devvit.json`, `package.json`, `package-lock.json`,
`tsconfig.json`, `vite.config.ts`, `eslint.config.js`, `public/`,
`src/` (client, server, shared), `tools/` (tsconfig files).
Suggested commit message: "Daily Detour — Devvit Web daily puzzle game
(Reddit Game of the Day Hackathon 2026)".

## Biggest risks before submit (8 Dec)

1. **Demo post may still run buggy v0.0.3** — verify + Update + new post
   (see checklist). This is the single most important pre-submit check:
   judges score from the demo link.
2. **No video** — judges may judge on text + demo post alone; a <1 min video
   materially helps the Polish/UX score.
3. **No public repo** — optional per rules, but the draft links to it; either
   create it or delete the repo line from the description before submitting.
4. **Hari 2 polish never happened** — the game as submitted is exactly the
   3 Dec playtest build (0 bugs found in that playtest, par 8, ★★★).
   Acceptable to submit as-is; do not start new features now.
