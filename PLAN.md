# PLAN — Daily Detour (Reddit Game of the Day, build 5–7 Des 2026, submit 8 Des)

Status prep 2 Des 2026: scaffold SEHAT (build ✅, types ✅, unit test puzzle
9/9 ✅ — cek ulang 2 Des). Konsep Daily Detour DIPERTAHANKAN (lihat
RESEARCH.md → penilaian WIN; target realistis Honourable Mention $1.000).
Detail lengkap: GAME-DESIGN.md + BUILD-PLAN.md. File ini = checklist eksekusi
hari-per-hari.

Status prep 3 Des 2026 (re-verifikasi subagent): Devvit CLI TERINSTALL
PERSISTEN di `~/workspace/tools/devvit-cli/` (npm install devvit@0.15.4,
404 paket, binary `node_modules/.bin/devvit`, `--version` =
`@devvit/cli/0.15.4 linux-x64 node-v24.22.1` — JANGAN install global lagi,
hilang tiap restart runtime; pakai path ini). Scaffold cek ulang 3 Des:
`test:unit` 9/9 ✅, `test:types` ✅, `build` ✅. Rules resmi dibaca ulang
live 3 Des 09:04 WIB: deadline + hadiah + syarat submit TIDAK berubah
(submit s.d. 8 Des 18:00 PT = 9 Des 09:00 WIB). KOREKSI KECIL: rules resmi
menyebut app admin-join `devvit-dev-bot` (bukan `dr-admin-approve` seperti
di RESEARCH.md). Repo git lokal TANPA remote — publikasi `sandi215/daily-detour`
masih butuh go Aa. Blocker tetap: OAuth `devvit login` (Aa, pagi 5 Des).

Status 3 Des 2026 14:43 WIB — **LOGIN SELESAI (lebih awal dari jadwal)**: `devvit login --copy-paste` sukses, `devvit whoami` = u/Sandixhunter, token di ~/.devvit/token. PELAJARAN: JANGAN kirim Enter ke prompt CLI (Enter kosong = "malformed Reddit API OAuth grant" 2x) — URL authorize muncul sendiri setelah ~5 detik tanpa input; kode ditempel Aa di chat lalu di-write ke proses. Catatan: sempat error "Failed to fetch user info: 403 Blocked" setelah token tersimpan, tapi `whoami` sesudahnya LOLOS (403 itu transient). **Blocker baru: `devvit upload` minta developer account — u/Sandixhunter belum terdaftar sebagai developer. Langkah Aa: buka https://developers.reddit.com/create-account?cli=true dari HP, selesaikan setup akun developer, kabari kalau sudah; lalu jalankan ulang `devvit upload` (build + test sudah hijau 3 Des 14:43). Upload = privat, JANGAN publish.

Status 3 Des 2026 14:48–15:00 WIB — **AKUN DEVELOPER SELESAI + APP DIBUAT**: Aa selesaikan setup developer (14:48), lalu buat app via developers.reddit.com/new — template React, nama daily-detour/daily-detour-game/detour-daily SEMUA sudah dipakai orang lain, **nama final = courier-detour**. Kode sukses web (`npm create devvit@latest Ch41cUVx...`) ditempel Aa di chat; `devvit new <kode>` di folder proyek jawab "Your app was already initialized" (devvit.json sudah ada) — SOLUSI: ubah `"name"` di devvit.json jadi `courier-detour` lalu `devvit upload` (tanpa kode). **Upload pertama JALAN ~15:00** (versi auto-bump 0.0.1; "We'll create a default playtest subreddit for your app!"; terakhir terlihat "Uploading new WebView assets, 9 remaining (1.3MB)" — lambat, ditunggu selesainya via handoff proses). PELAJARAN: `devvit new <kode>` TIDAK bisa dipakai di folder proyek yang sudah ada devvit.json — ganti nama di devvit.json saja.

Deadline resmi: **8 Des 2026 18:00 PT = Rabu, 9 Des 2026 09:00 WIB** — target
submit **8 Des (siang/sore WIB)**, sehari sebelum deadline.

## Prasyarat (tugas parent — sebelum/saat 5 Des pagi)

1. **Devvit login = blocker #1.** Akun Reddit Aa SUDAH ADA (u/Sandixhunter —
   JANGAN buat baru). Yang belum pasti: OAuth `devvit login` (24 Nov masih
   "Aa tap Allow + kirim authorization code", tidak ada catatan selesai).
   Kerjakan pagi 5 Des via device browser; kalau kode OAuth sudah kedaluwarsa,
   ulangi flow login dari awal.
2. `npm install -g devvit` dulu di VM (install global HILANG — cek 2 Des:
   `devvit: command not found`). Verifikasi versi 0.15.x.

## Hari 1 — Jumat, 5 Des 2026: LOGIN + UPLOAD PERTAMA

- [ ] `npm install -g devvit` → `devvit login` (OAuth Aa, device browser).
- [ ] `devvit new` (atau hubungkan scaffold ini ke app): nama app
      `daily-detour`; kalau sudah diambil, fallback: `daily-detour-game`,
      `detour-daily`, `courier-detour`. Catat nama final + app listing URL
      `developers.reddit.com/apps/{nama}`.
- [ ] `npm run build` + `npm run test:types` + `npm run test:unit` (harus hijau
      sebelum upload).
- [ ] `devvit upload` (privat — JANGAN `devvit publish`). Upload pertama
      otomatis membuat playtest subreddit `r/{app-slug}_dev`.
- [ ] Install app di subreddit tes; matikan Safety Filters → Reputation filter
      (mod tools) supaya playtest post tampil.
- [ ] Buat demo post pertama via mod menu ("Create a new post") → mainkan
      sampai selesai di desktop + mobile web. Catat bug.

## Hari 2 — Sabtu, 6 Des 2026: PLAYTEST + POLISH

- [ ] Mainkan puzzle 3–4 hari berbeda (ubah tanggal seed untuk tes): par terasa
      adil? (target par = Manhattan +1..+6). Kalau terlalu ketat/longgar, tune
      `generatePuzzle`: blocked 8, one-way 6, jendela par.
- [ ] Polish checklist (kriteria judging): viewport-fit (grid max 420px, splash
      ringkas), kontras + tap target 56px, empty state leaderboard, error state
      (no network), timer edge cases, undo/reset, result card + copy-score.
- [ ] Pastikan subreddit tes PUBLIK + <200 member (syarat demo post juri) ATAU
      install `dr-admin-approve` supaya admin bisa join.
- [ ] Draf teks submission Devpost (Bahasa Inggris): fitur, cara main, daily loop,
      streak/leaderboard, link app listing, link subreddit tes + link demo post,
      link repo publik (opsional tapi disarankan).
- [ ] Repo publik: buat `sandi215/daily-detour` (butuh go Aa untuk nama repo),
      push kode + README (sudah ada di folder ini).

## Hari 3 — Minggu, 7 Des 2026: VIDEO + FINAL CHECK

- [ ] Video demo **<1 menit** (wajib pendek — juri tidak wajib nonton lebih):
      rekam layar demo post yang sedang dimainkan (splash → main → selesai →
      result card + copy-score). Tanpa audio pun OK. Upload ke YouTube Aa
      (Public/Unlisted yang bisa dibuka juri).
- [ ] Final check: demo post masih bisa dimainkan (buka link sebagai juri:
      subreddit publik, post jalan, skor tersimpan, leaderboard tampil).
      Setelah upload terakhir, klik **Update** di "My Installations"
      (developers.reddit.com/apps/{app}) supaya subreddit tes jalanin versi baru.
- [ ] Opsional (+$200): isi feedback survey Devvit (satu form per entrant).
      Opsional (+$500 Devvit Helpers): hanya kalau sempat bantu di r/devvit /
      Discord — JANGAN kejar kalau mengorbankan submit.

## Hari 4 — Senin, 8 Des 2026: SUBMIT

- [ ] Kirim submission Devpost **8 Des siang/sore WIB** (deadline 9 Des 09:00 WIB
      — buffer ~1 hari). Isi: deskripsi, app listing, demo post (subreddit + post),
      README (sudah ada), repo publik, video <1 menit.
- [ ] Simpan bukti: screenshot submission + receipt Devpost.
- [ ] Setelah submit: laporkan ke Aa (singkat). Judging 9–16 Des, pemenang
      ~17 Des (18 Des 06:00 WIB). Ingatkan: hadiah cair maks 60 hari setelah
      formulir pemenang (affidavit + W-8BEN) diterima → **kemungkinan besar
      cair Jan 2027, BUKAN sebelum 1 Jan.**

## Pembagian slot vs SLAY (5–7 Des)

- SLAY lebih ringan (v1 jadi) → SLAY pagi 5 Des (going-live Firebase), Reddit
  mulai siang 5 Des. Submit SLAY duluan (deadline 8 Des 05:00 WIB).
- Kalau Devvit login mentok seharian 5 Des, JANGAN tunda SLAY — submit SLAY
  7 Des tetap jalan; Reddit kejar 6–8 Des (deadline lebih longgar).

## Risiko yang masih terbuka

- **Devvit login OAuth belum terkonfirmasi** — satu-satunya risiko fatal
  (tanpa ini tidak ada upload/demo post/submit). Mitigasi: mulai 5 Des pagi.
- Nama app `daily-detour` bisa sudah diambil → fallback sudah disiapkan.
- Akun Reddit baru (dibuat ~24 Nov) — umumnya bisa untuk Developer Platform;
  kalau Reddit membatasi, ketahuan saat `devvit login` — laporkan langsung.

## Playtest 3 Des 15:16–15:24 WIB — bug + perbaikan (upload v0.0.4)

Demo post pertama live 15:15 WIB, lalu playtest menemukan 7 bug. Akar masalah
+ perbaikan (semua di `src/client/game.tsx` kecuali disebut lain):
1. KRITIS — sel 🏁 tujuan tidak merespons ketukan: overlay `<text>` emoji
   menelan klik (onClick hanya ada di `<rect>`, teks adalah sibling).
   Perbaiki: `pointerEvents="none"` di SEMUA overlay (4 teks glyph, polyline
   rute, grup panah) — semua ketukan jatuh ke rect.
2. Sel ⭐ flaky: penyebab sama (teks bintang menelan ketukan tengah sel).
3. Ketukan cepat hilang: `tapCell` membaca `route` dari closure render yang
   bisa basi. Perbaiki: logika pindah diekstrak ke `applyTap()` murni di
   `src/shared/puzzle.ts`; client memakai ref yang di-update sinkron
   (`routeRef`/`startedAtRef`/`finishedRef`) + `touch-action: manipulation`
   di SVG (matikan double-tap zoom yang menelan ketukan cepat di mobile).
4. Toast menumpuk: `toastOnce()` — satu toast per 700ms, pesan sama maks
   1× per 2 detik.
5. Panah satu arah: cek engine BENAR (forbidden edge A>B), tapi render
   TERBALIK dari intuisi pemain (panah di tengah edge menunjuk arah yang
   DILARANG). Perbaiki: panah dipindah ke TENGAH sel `to`, menunjuk balik
   ke `from` (arah yang BOLEH dilalui); teks bantuan + GAME-DESIGN.md
   diperbarui. Engine/peta/Par TIDAK berubah.
6. Modal desktop: layout dipadatkan (py-2, gap-2) + papan dibatasi
   `max-height: calc(100dvh - 205px)` supaya tombol Undo/Start over
   terlihat tanpa scroll; judul post dipersingkat (`src/server/core/post.ts`:
   `Daily Detour — {date} 🚗 Par {par}`). Toggle pratinjau Mobile/Desktop
   adalah chrome Reddit, bukan dari kode app — tidak bisa diperbaiki di sini.
7. Timer selisih 1 detik: logika timer benar (floor, tick 500ms) — selisih
   itu jeda tangkapan layar; tidak diubah.

Verifikasi lokal (3 Des ~15:30 WIB): unit test 13/13 lolos — rute playtest
2026-12-03 selesai tepat par 8 (efektif 6 dengan 2 bonus), rute memutar
tanpa bonus selesai (10 langkah), one-way dua arah + revisit/blocked/
non-adjacent/step-back semua benar; `test:types` + `lint` + `vite build`
bersih; geometri panah dicek (cth. edge 4,3>5,3 → panah di tengah sel
(5,3), sudut 180° menunjuk balik ke (4,3)); bundle dist berisi ke-6
`pointerEvents:"none"` + judul baru.
Upload v0.0.4 jalan 3 Des ~15:30 WIB. INGAT: upload saja TIDAK cukup —
instalasi di subreddit harus ditekan tombol "Update" (tugas parent via
browser), lalu buat post baru + playtest ulang.
