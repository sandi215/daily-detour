# Research — Reddit's Game of the Day Hackathon

Source: https://redditgameofday2026.devpost.com/ + /rules (read 24 Nov 2026).
All facts below are from the live pages.

## RE-VERIFIKASI 2 Des 2026 (baca rules resmi ulang — tidak ada perubahan)

- Rules resmi dibaca ulang 2 Des 2026 ~07:57 WIB (crawl 00:57 UTC):
  deadline, hadiah, kriteria, format submission **sama persis** seperti 24 Nov.
  Deadline terkonfirmasi: **8 Des 2026 18:00 PT = Rabu, 9 Des 2026 09:00 WIB**
  (terverifikasi via `date -d`). Jadi target "submit 8 Des" = sehari lebih awal
  dari deadline — buffer bagus, bukan mepet.
- Peserta: ~2.746 saat cek 26 Nov; profil Devpost menyebut 3.576–3.641 peserta
  (angka agregator/profil, bukan angka resmi di halaman event — pakai sebagai
  perkiraan saja). Intinya: kompetisi BESAR, ~3.500+ peserta.
- **Akun Reddit Aa — KOREKSI dari catatan 24 Nov:** ternyata Aa **SUDAH PUNYA**
  akun Reddit **u/Sandixhunter** (memory 24 Nov 14:23 WIB — username sudah
  diteruskan ke browser task; 26 Nov terverifikasi login Devpost sebagai
  sandixhunter dan terdaftar di 1 hackathon: Reddit's Game of the Day).
  Jadi TIDAK perlu buat akun baru. Yang belum terkonfirmasi: **Devvit CLI login
  (OAuth) — 24 Nov masih "in progress", Aa harus tap Allow + kirim authorization
  code, dan TIDAK ADA catatan penyelesaian sesudahnya.** Itu blocker #1 saat build.
  Verifikasi live akun Reddit TIDAK bisa dilakukan dari VM ini 2 Des
  (reddit.com diblokir untuk page fetch; tidak ada live browser di subagent ini)
  — status akun dinyatakan dari memory, bukan dari cek live.
- **Devvit CLI global HILANG dari VM** (cek 2 Des: `devvit: command not found` —
  install global npm hilang tiap restart runtime). Build 5 Des harus mulai dengan
  `npm install -g devvit` (dan verifikasi versi 0.15.x). Scaffold lokal masih
  sehat: `npm run build` ✅, `npm run test:types` ✅, `npm run test:unit` 9/9 ✅
  (cek 2 Des). Folder ini adalah git work tree TAPI tanpa remote terkonfigurasi —
  publikasi repo `sandi215/daily-detour` masih jadi langkah build (butuh go Aa
  untuk nama repo).
- **Biaya/gate: TIDAK ADA.** "NO PURCHASE OR PAYMENT NECESSARY". Devvit hosting
  gratis; JANGAN `devvit publish` (rules minta upload + playtest saja, app tetap
  privat). Tax form (W-8BEN) hanya kalau menang.

## Konsep + penilaian WIN (diputuskan 24 Nov, dipertahankan 2 Des)

**Daily Detour** — puzzle grid 7×7 harian (kurir 🚗 → 🏁, jalan tutup, jalan
searah, bonus tile, par via BFS, streak + leaderboard + copy-score ke komentar).

**Kekuatan:** orisinal (bukan di daftar "common ideas" brief: bukan shooter,
klon, platformer, trivia); cocok dengan contoh brief ("daily challenges,
puzzles, prompts, or maps"); daily content deterministik tanpa pipeline konten;
server-validated scores (tidak bisa difake dari client); hook Reddit-y nyata
(shared puzzle harian, streak, leaderboard, copy-score → komentar); langkah
anti-"AI slop" sudah didesain (identitas visual kota, viewport-fit, aksesibilitas).

**Kelemahan:** game 7×7 terasa tipis dibanding game Devvit yang lebih kaya —
skor Delightful UX + Polish bergantung penuh pada polish visual & playtest,
bukan pada kedalaman mekanik. Satu-satunya pembeda kuat adalah eksekusi
(rapi, cepat, bebas bug) + loop harian yang jalan beneran. Kompetisi ~3.500
peserta untuk 11 hadiah proyek (1× $15.000 + 10× $1.000 honourable mentions;
Best Ported $6.000 tidak bisa diambil — butuh IP sendiri yang sudah ada).
Peluang matematis masuk 11 besar ≈ 0,3%.

**Verdict: LANJUTKAN angle ini, target realistis = Honourable Mention $1.000,
bukan Grand $15.000.** Tidak ada angle cadangan yang lebih kuat dengan biaya
sama (Spot the Shift: visual repetitif, hook komunitas lemah; Vault of the Day:
terlalu dekat dengan klon game yang dikenal — brief menurunkannya). Yang
menentukan menang/tidak di sini BUKAN ide — ide sudah tepat — tapi (a) Devvit
login/upload berhasil (blocker akun), (b) demo post publik yang benar-benar
bisa dimainkan juri, (c) polish viewport + video <1 menit yang meyakinkan.
Kalau Devvit login gagal total sampai 7 Des, tidak ada jalan submit — itu
satu-satunya risiko fatal, dan mitigasinya adalah mulai langkah OAuth 5 Des
pagi, bukan 7 Des.

## Event

- **Hackathon:** Reddit's Game of the Day Hackathon, virtual, 11 Nov – 8 Dec 2026
- **Submission period:** Wed 11 Nov 2026 12:00 PT – Tue 8 Dec 2026 6:00 PM PT
  = **9 Dec 2026 09:00 WIB** (deadline)
- **Judging period:** 9 Dec 12:00 AM PT – 16 Dec 6:00 PM PT
- **Winners announced:** ~Thu 17 Dec 2026 3:00 PM PT (= 18 Dec 06:00 WIB)
- **Sponsor/Administrator:** Reddit, Inc. — **NO PURCHASE OR PAYMENT NECESSARY**

## Prizes ($35,000 total, cash)

| Prize | Amount | Qty |
|---|---|---|
| Best Daily Game | $15,000 | 1 |
| Best Ported Daily Game | $6,000 | 1 (needs own existing IP — N/A for us) |
| Honorable Mentions | $1,000 | 10 |
| Devvit Helpers | $500 | 6 (community support in Discord/r/devvit) |
| Feedback Awards | $200 | 5 (developer satisfaction survey) |

- One prize per project. A project can win only one.
- **Prize delivery caveat (rules §8):** prizes are delivered **within 60 days
  of Reddit/Devpost receiving the completed Required Forms** (winner affidavit
  + tax forms — non-US winners likely need a **W-8BEN**). Forms must be
  returned within 10 business days of being sent. → Cash landing **before
  1 Jan 2027 is NOT guaranteed**; realistically it lands in Jan 2027.
  Winners announced ~17 Dec, forms after that, then up to 60 days.
- Winners are responsible for wire/currency-exchange fees and their own taxes.

## Eligibility — VERIFIED

- **Solo entry: YES.** Individuals who are at least the age of majority where
  they reside. Teams and orgs also allowed. One individual may enter solo.
- **Free entry: YES.** "NO PURCHASE OR PAYMENT NECESSARY TO ENTER OR WIN."
- **Indonesia: ELIGIBLE.** Excluded: Brazil, Quebec, Russia, Crimea, Cuba,
  Iran, North Korea, Syria, OFAC-sanctioned countries. Indonesia is not listed.
- Multiple submissions allowed (each must be unique/substantially different).
- Projects that won any previous Reddit hackathon are NOT eligible.
- New projects, or existing ones significantly updated during the period.
- Entrant may contract third-party technical assistance; the submission must
  be the entrant's own work product and the entrant must own all rights.

## Submission checklist (from the rules)

1. **Project built on Reddit's Developer Platform** — Devvit Web recommended
   (React, Phaser, three.js, Godot, Unity, etc.). Must use Interactive Posts.
2. **Text description** explaining features/functionality.
3. **Demo video (optional, <1 min)** — public on YouTube/Vimeo/Facebook/Youku.
4. **App listing** — `developers.reddit.com/apps/{app-name}`, created after upload.
5. **Detailed README.md** in the app root describing the game + how to play.
6. **Demo post** — link to (a) your test subreddit + (b) a post running the
   game. Subreddit must be **public**, OR install
   `https://developers.reddit.com/apps/dr-admin-approve` so admins can join.
   Testing section: demo post in a **public subreddit with <200 members**,
   free of charge, available for judges until judging ends.
7. **Public repo link (optional).**
8. **Feedback survey (optional)** — qualifies for the $200 Feedback prize.
9. **DO NOT submit the app for publishing.** Upload + playtest only; the app
   stays private. ("We would prefer that you wait until after the hackathon
   concludes to publish your app!")

## Judging criteria (Stage 2, equally weighted)

1. **Delightful UX** — exciting layouts/themes; easy and fun to uncover what
   the app offers.
2. **Polish** — as close to publishable as possible, Devvit Rules compliant;
   judges must understand everything by interacting with example posts.
3. **Reddit-y** — own identity, community-minded, brings something fresh;
   best apps bring a community together.
4. **Daily Content** — recurring content/challenges/intrigue; smart use of
   fresh content (doesn't have to be strictly daily).

Stage 1 is pass/fail: fits the theme + reasonably applies the required
APIs/SDKs. Tie-break: highest score on the first criterion, then the next.

## What they are NOT looking for

- **AI Slop:** "Did you use AI? Fantastic! But it shouldn't be obvious the
  moment we open your app. Fit the UI in the viewport, give your app a
  unique identity, make it accessible, and make sure you're thinking of your
  human players. You can even ask your agentic assistant to help hide their
  involvement!"
  → Implication: distinctive visual identity, viewport-fitting UI,
  accessibility, human-player thinking. Our game needs a real look
  (city-map identity, warm palette, clear contrast) — not a generic
  white-card counter app.
- **On-the-nose Reddit theming:** a game *about* Reddit/karma/Snoo is NOT a
  hack for being Reddit-y. Reddit-y = human-first, community, meritocracy,
  creativity, use of subreddit features (comments, flair, feeds).
  → Our game is NOT about Reddit; it uses comments (score challenges),
  streaks, and a shared daily puzzle to be community-native.
- **Common ideas score worse:** space shooters, clones of popular games,
  simple platformers, collaborative storytelling apps, trivia apps. A riff on
  a known concept must be *extremely unique*.
  → Daily Detour is an original grid path-puzzle, not a clone; it matches
  the brief's own examples ("daily challenges, puzzles, prompts, or maps").
- **Games not on Reddit:** every year people submit non-Devvit games — they
  cannot place. The game MUST run on Reddit via Devvit.

## Devvit Web — how building/submitting works

Sources: developers.reddit.com docs (via GitHub mirror reddit/devvit-docs +
community guides — developers.reddit.com itself is blocked from this
environment's page fetcher; docs were cross-checked across 3+ sources).

- **Stack:** Devvit Web = React 19 + Tailwind 4 + Hono + Redis, client/server
  split. `@devvit/web` 0.15.x is current; **Blocks (`@devvit/public-api`) is
  DEAD** (removed v0.13.0, support ends 30 Jun 2026) — all new apps must use
  `@devvit/web` only.
- **Prereqs:** Node.js v22.2.0+ (local: v24.22.1 ✓). Free hosting on Reddit.
- **CLI:** `npm install -g devvit` (package `devvit`, v0.15.6 latest).
  - `devvit login` — Reddit OAuth in a real browser (interactive, cannot be
    scripted). Uses the Reddit account that will own the app.
  - `devvit new` — creates the app + fetches the template (also a browser
    OAuth step). Verified: on a fresh machine this is the only browser step.
  - `devvit upload` — uploads a **private** version to the Apps directory;
    first upload auto-creates a playtest subreddit `r/{app-slug}_dev`.
  - `devvit playtest <subreddit>` — live-reloads on save; install on a
    subreddit you moderate with <200 members; create posts via the mod menu
    ("Add my post" / "Create a new post").
  - `devvit publish` — submits for public review. **NOT needed and NOT wanted
    for this hackathon.**
  - `devvit logs <subreddit>` — live logs while testing.
  - After every upload, click **Update** under "My Installations" at
    developers.reddit.com/apps/{app} or the test sub runs the old version.
- **App listing:** `developers.reddit.com/apps/{app-name}` — created after
  the first upload.
- **Test subreddit:** needs Safety Filters → Reputation filter OFF (mod
  tools) for playtest posts to show.
- **Templates (official, GitHub):** `reddit/devvit-template-react`,
  `reddit/devvit-template-threejs`, `reddit/devvit-template-phaser`.
  This scaffold mirrors the React template's structure (devvit.json,
  vite + @devvit/start, src/client + src/server + src/shared).

## Accounts Sandi needs (see BUILD-PLAN.md) — UPDATE 2 Des 2026

1. **Reddit account — SUDAH ADA: u/Sandixhunter** (memory 24 Nov 14:23 WIB).
   JANGAN buat akun baru. Yang masih kurang: **Devvit CLI login (OAuth) belum
   terkonfirmasi selesai** (24 Nov: Aa harus tap Allow + kirim authorization
   code; tidak ada catatan penyelesaian). Langkah ini adalah blocker #1 build
   5 Des — kerjakan pagi hari pertama, via device browser.
2. **Devpost account — ALREADY EXISTS** (`sandixhunter`,
   https://devpost.com/sandixhunter, created 23 Nov 2026). Terdaftar di
   hackathon ini (terverifikasi 26 Nov: login sebagai sandixhunter, 1 hackathon
   terdaftar). Submission form adalah parent browser job.
3. Nothing else: no payment, no KYC to enter. (Tax forms only if we win.)
