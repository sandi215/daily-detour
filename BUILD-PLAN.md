# Build Plan — Daily Detour (Reddit Game of the Day)

## Status (24 Nov 2026, scaffold phase — diperbarui 2 Des 2026)

- [x] Rules verified (Devpost page + official rules, read live)
- [x] Devvit Web researched (CLI flow, templates, upload/playtest)
- [x] Concept chosen: **Daily Detour** (see GAME-DESIGN.md)
- [x] Scaffold created in this repo (mirrors official React template 0.15.4)
- [x] Puzzle engine unit-tested (`npm run test:unit`)
- [x] Build verified (`npm run build`, `npm run test:types`)
- [x] **Re-verifikasi 2 Des 2026:** rules TIDAK berubah; build ✅, types ✅,
      unit test 9/9 ✅. **Akun Reddit Aa ternyata SUDAH ADA (u/Sandixhunter)** —
      koreksi dari catatan 24 Nov. **Devvit CLI global HILANG dari VM**
      (`devvit: command not found`) — install ulang saat build.
- [ ] **BLOCKED on Sandi: Devvit login OAuth** (akun Reddit ada; tap Allow +
      kirim authorization code 24 Nov belum ada catatan selesai)
- [ ] Devpost hackathon registration — SUDAH (terverifikasi 26 Nov: login
      sandixhunter, 1 hackathon terdaftar)
- [ ] `devvit login` + `devvit new` (needs Sandi's Reddit OAuth — device browser)
- [ ] First `devvit upload` + playtest on auto-created `r/daily-detour_dev`
- [ ] Polish pass, demo video (<1 min), Devpost submission
- [ ] Execution checklist harian: PLAN.md (baru, 2 Des)

## What Sandi must do himself (phone)

1. **~~Create a Reddit account~~ — SUDAH ADA: u/Sandixhunter (koreksi 2 Des).**
   Yang masih dibutuhkan dari Aa: **tap Allow di OAuth `devvit login` + kirim
   authorization code** (flow 24 Nov belum ada catatan selesai). Akun ini yang
   memiliki app Devvit, memoderasi subreddit tes, dan membuat demo post.
2. **Tell Yua the Reddit username** once created.
3. **Approve the Reddit OAuth** when the device-browser task opens it
   (or do `devvit login` himself — he has no PC; the parent will drive the
   device browser and hand him the approve step).
4. **If we win:** prize affidavit + W-8BEN tax form + bank details (after
   17 Dec). Nothing to do now.

## What the parent/agent does (no Sandi action)

- Register for the hackathon on Devpost (account `sandixhunter` already in
  the vault) — can be done any time; do it with the next browser session.
- `devvit login` / `devvit new` via device-browser OAuth once the Reddit
  account exists.
- `devvit upload`, playtest, iterate, demo video, Devpost submission form.

## Sequencing vs the crowded queue

| Date | Item | Reddit impact |
|---|---|---|
| 25 Nov | Agent Arena API key (Sandi phone) + mining starts | Reddit waits |
| 26 Nov | Agentware brief/rubric — go/no-go | If GO, Reddit pauses 27–30 Nov |
| 27–30 Nov | Agentware build (72h, if entered) | Reddit paused |
| 1 Dec | Superteam credits refresh (+3) | — |
| 3 Dec 06:59 | Kaggle Gemma final submit | — |
| 3 Dec 11:00 | **HSK Chain submit deadline** | Reddit must not slip past this |
| 4 Dec | X Layer build starts (provisional deadline 8 Dec 06:59) | **CONFLICT:** X Layer and Reddit both need 4–8 Dec. Parent must pick a primary. Reddit deadline is 9 Dec 09:00 WIB; X Layer is 8 Dec 06:59 WIB. Suggestion: X Layer first (earlier deadline), Reddit build 5–8 Dec in parallel where possible, submit Reddit 8 Dec evening. |
| 5–7 Dec | **Reddit main build window** | Polish, playtest, demo video |
| 8 Dec | Reddit submit (buffer day; deadline 9 Dec 09:00 WIB) | Submit early evening WIB |
| 9–16 Dec | Judging | — |
| ~17–18 Dec | Winners announced | If win: forms + W-8BEN |
| Jan 2027 | Prize delivery (within 60 days of forms) | ⚠️ Cash likely lands in Jan, NOT before 1 Jan — see RESEARCH.md |

## Build tasks (5–8 Dec window)

1. Playtest loop: upload → install on `r/daily-detour_dev` → set subreddit
   public → create demo post → verify on desktop + mobile web.
2. Polish: viewport fit, contrast check, timer edge cases, leaderboard empty
   state, error states (no network), result-card copy.
3. Difficulty check: play 3–4 generated days, confirm par feels fair.
4. Demo video <1 min (screen record the playtest post, upload to Sandi's
   YouTube as Unlisted).
5. Devpost submission: description, app listing link, demo post link (test
   subreddit + post), README (done), public repo link (publish
   `sandi215/daily-detour` to GitHub — needs Sandi's go for the repo name).
6. Optional +$200: feedback survey. Optional +$500: answer questions in
   r/devvit / Discord during the period (Devvit Helpers — only if time).

## Risks

- **Reddit account creation gated/delayed** (new-account limits, phone
  verification). Mitigation: create it ASAP — 24/25 Nov, not 4 Dec.
- **App name `daily-detour` taken.** Mitigation: fallbacks —
  `daily-detour-game`, `detour-daily`, `courier-detour`. Confirm at
  `devvit new` time.
- **X Layer vs Reddit window collision (4–8 Dec).** Parent decision needed.
- **Prize timing:** even a win likely pays in Jan 2027 (60-day delivery
  rule), so this does NOT count as "cash before 1 Jan" — it counts as a
  strong January payout. Do not promise Sandi pre-New-Year cash from this.
- **Devvit publish review is NOT needed** — do not publish; playtest only.
