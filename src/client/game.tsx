import './index.css';

import { StrictMode, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { showToast } from '@devvit/web/client';
import { useDailyPuzzle } from './hooks/useDailyPuzzle';
import { applyTap } from '../shared/puzzle';
import type { TapRejection } from '../shared/puzzle';
import type { InitResponse, SubmitScoreResponse, LeaderboardResponse } from '../shared/api';
import type { Cell } from '../shared/api';

const CELL = 56;
const SIZE = 7;

const key = (c: Cell): string => `${c.x},${c.y}`;
const center = (c: Cell): { x: number; y: number } => ({
  x: c.x * CELL + CELL / 2,
  y: c.y * CELL + CELL / 2,
});

/** Module-level clock helper: event handlers may be impure, but the
 * react-hooks/purity rule only allows impure calls outside components. */
function nowMs(): number {
  return Date.now();
}

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

const TAP_TOAST: Record<TapRejection, string> = {
  finished: 'You already finished today’s map!',
  already: 'Already drove through that street.',
  blocked: 'Road closed! Find a detour.',
  'not-adjacent': 'You can only drive to the next street over.',
  'one-way': 'One-way street — you can only drive the way the arrow points.',
};

type GameBoardProps = {
  init: InitResponse;
  result: SubmitScoreResponse | null;
  leaderboard: LeaderboardResponse | null;
  submitScore: (route: Cell[], seconds: number) => Promise<void>;
};

function GameBoard({ init, result, leaderboard, submitScore }: GameBoardProps) {
  const puzzle = init.puzzle;
  const [route, setRoute] = useState<Cell[]>([puzzle.start]);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);

  // Synchronously-updated mirrors of the state above. tapCell MUST read
  // these, not the render-closure values: in the webview a re-render can
  // lag behind rapid taps, and validating against a stale tip wrongly
  // rejects the next legal move as "not adjacent" (playtest bug, 3 Des).
  const routeRef = useRef<Cell[]>([puzzle.start]);
  const startedAtRef = useRef<number | null>(null);
  const finishedRef = useRef(false);
  // Single-toast throttle: toasts stack and cover the grid when the same
  // rejected tap repeats (playtest bug, 3 Des). One toast per 700ms, and
  // the same message at most once per 2s.
  const lastToastRef = useRef({ msg: '', at: 0 });

  const toastOnce = (msg: string) => {
    const now = nowMs();
    const last = lastToastRef.current;
    if (last.msg === msg && now - last.at < 2000) return;
    if (now - last.at < 700) return;
    lastToastRef.current = { msg, at: now };
    void showToast(msg);
  };

  const setRouteBoth = (next: Cell[]) => {
    routeRef.current = next;
    setRoute(next);
  };

  // Tick the timer while playing.
  useEffect(() => {
    if (startedAt === null || finished) return;
    const id = window.setInterval(() => {
      setElapsed(Math.floor((nowMs() - startedAt) / 1000));
    }, 500);
    return () => window.clearInterval(id);
  }, [startedAt, finished]);

  const blocked = useMemo(
    () => new Set(puzzle.blocked.map(key)),
    [puzzle],
  );
  const bonusSet = useMemo(
    () => new Set(puzzle.bonuses.map(key)),
    [puzzle],
  );
  const routeSet = useMemo(() => new Set(route.map(key)), [route]);

  const tapCell = (cell: Cell) => {
    if (finishedRef.current) return;
    const res = applyTap(puzzle, routeRef.current, cell);
    if (!res.ok) {
      toastOnce(TAP_TOAST[res.reason]);
      return;
    }
    const start = startedAtRef.current ?? nowMs();
    if (startedAtRef.current === null) {
      startedAtRef.current = start;
      setStartedAt(start);
    }
    setRouteBoth(res.route);
    if (res.finished) {
      finishedRef.current = true;
      setFinished(true);
      const seconds = Math.floor((nowMs() - start) / 1000);
      void submitScore(res.route, seconds);
    }
  };

  const reset = () => {
    setRouteBoth([puzzle.start]);
    startedAtRef.current = null;
    setStartedAt(null);
    setElapsed(0);
    finishedRef.current = false;
    setFinished(false);
  };

  const copyScore = () => {
    if (!result) return;
    const stars = '★'.repeat(result.stars) + '☆'.repeat(3 - result.stars);
    const text =
      `Daily Detour ${init.date}: ${result.moves} moves (par ${result.par}) ${stars} — ` +
      `streak ${result.streak} days, rank #${result.rank} today. Can you beat it?`;
    void navigator.clipboard.writeText(text).then(() => {
      void showToast('Score copied — paste it in the comments!');
    });
  };

  const cells: Cell[] = [];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) cells.push({ x, y });
  }
  const routePoints = route.map(center).map((p) => `${p.x},${p.y}`).join(' ');
  const moves = Math.max(route.length - 1, 0);

  return (
    <div className="flex min-h-full flex-col items-center gap-2 bg-[#fff8e7] px-3 py-2">
      <header className="flex w-full max-w-[420px] items-center justify-between">
        <div>
          <h1 className="text-xl font-black tracking-tight text-[#1a1a2e]">
            🚗 Daily Detour
          </h1>
          <p className="text-xs font-semibold text-[#8a8aa3]">
            {init.date} · Hey {init.username}
          </p>
        </div>
        <div className="text-right text-sm font-bold text-[#1a1a2e]">
          <div>Par {puzzle.par} · Moves {moves}</div>
          <div>⏱ {formatTime(elapsed)}</div>
        </div>
      </header>

      <p className="w-full max-w-[420px] text-center text-[13px] leading-snug text-[#4a4a68]">
        Drive the courier from 🚗 to 🏁. Red arrows are one-way streets — only
        drive the way the arrow points. ✕ is a road closure, ⭐ shaves a move
        off your score. Tap a street to drive — tap back to undo.
      </p>

      <svg
        viewBox={`0 0 ${SIZE * CELL} ${SIZE * CELL}`}
        className="w-full max-w-[420px] touch-manipulation rounded-2xl border-2 border-[#1a1a2e] bg-[#fdf3d0] shadow-md select-none"
        style={{ maxHeight: 'calc(100dvh - 205px)' }}
        role="application"
        aria-label="Daily Detour map"
      >
        {cells.map((c) => {
          const isStart = c.x === puzzle.start.x && c.y === puzzle.start.y;
          const isDest =
            c.x === puzzle.destination.x && c.y === puzzle.destination.y;
          const isBlocked = blocked.has(key(c));
          const isBonus = bonusSet.has(key(c));
          const onRoute = routeSet.has(key(c));
          const fill = isBlocked
            ? '#3a3a4d'
            : isStart
              ? '#22c55e'
              : isDest
                ? '#1a1a2e'
                : onRoute
                  ? '#fbbf24'
                  : isBonus
                    ? '#fef08a'
                    : '#ffffff';
          const pos = center(c);
          return (
            <g key={key(c)}>
              <rect
                x={c.x * CELL + 1}
                y={c.y * CELL + 1}
                width={CELL - 2}
                height={CELL - 2}
                rx={8}
                fill={fill}
                className="cell-route cell-tap"
                onClick={() => tapCell(c)}
              />
              {/* Overlay glyphs must not swallow taps: the click handler
                lives on the rect, and a tap landing on the emoji <text>
                never reaches it (playtest bug, 3 Des: the 🏁 flag and ⭐
                stars silently ate taps). pointer-events none lets every
                tap fall through to the rect below. */}
              {isBlocked && (
                <text
                  x={pos.x}
                  y={pos.y + 8}
                  textAnchor="middle"
                  fontSize={24}
                  fill="#ffffff"
                  pointerEvents="none"
                >
                  ✕
                </text>
              )}
              {isBonus && !isBlocked && (
                <text
                  x={pos.x}
                  y={pos.y + 8}
                  textAnchor="middle"
                  fontSize={20}
                  pointerEvents="none"
                >
                  ⭐
                </text>
              )}
              {isStart && (
                <text
                  x={pos.x}
                  y={pos.y + 9}
                  textAnchor="middle"
                  fontSize={26}
                  pointerEvents="none"
                >
                  🚗
                </text>
              )}
              {isDest && (
                <text
                  x={pos.x}
                  y={pos.y + 9}
                  textAnchor="middle"
                  fontSize={26}
                  pointerEvents="none"
                >
                  🏁
                </text>
              )}
            </g>
          );
        })}

        {/* Route polyline (pointer-events none so it never blocks taps
          on cells the route already covers — e.g. tap-back undo). */}
        {route.length > 1 && (
          <polyline
            points={routePoints}
            fill="none"
            stroke="#d93900"
            strokeWidth={7}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.85}
            pointerEvents="none"
          />
        )}

        {/* One-way street arrows. Each forbidden edge "A>B" is drawn as a
          red arrow centred in the middle of cell B, pointing back toward
          A — i.e. the ONLY direction you may drive on that street. The
          old render drew it at the edge midpoint pointing along the
          forbidden direction, which players read as "drive this way"
          (playtest bug, 3 Des). The engine check is unchanged. */}
        {puzzle.oneWays.map((e) => {
          const [from, to] = e.split('>');
          const [fx, fy] = from.split(',').map(Number);
          const [tx, ty] = to.split(',').map(Number);
          const pos = center({ x: tx, y: ty });
          const angle = (Math.atan2(fy - ty, fx - tx) * 180) / Math.PI;
          return (
            <g
              key={e}
              transform={`translate(${pos.x} ${pos.y}) rotate(${angle})`}
              pointerEvents="none"
            >
              <polygon points="10,0 -8,-7 -8,7" fill="#dc2626" />
              <circle r={13} fill="none" stroke="#dc2626" strokeWidth={2} />
            </g>
          );
        })}
      </svg>

      <div className="flex gap-2 pb-1">
        <button
          className="cursor-pointer rounded-full bg-white px-5 py-2 text-sm font-bold text-[#1a1a2e] shadow-sm transition-colors hover:bg-gray-100"
          onClick={() => {
            if (routeRef.current.length > 1) {
              setRouteBoth(routeRef.current.slice(0, -1));
            }
          }}
        >
          ↩ Undo
        </button>
        <button
          className="cursor-pointer rounded-full bg-white px-5 py-2 text-sm font-bold text-[#1a1a2e] shadow-sm transition-colors hover:bg-gray-100"
          onClick={reset}
        >
          ⟲ Start over
        </button>
      </div>

      {finished && result && (
        <div className="w-full max-w-[420px] rounded-2xl bg-white p-3 text-center shadow-md">
          <div className="text-3xl">
            {'★'.repeat(result.stars)}
            {'☆'.repeat(3 - result.stars)}
          </div>
          <p className="mt-1 text-lg font-black text-[#1a1a2e]">
            {result.moves} moves · par {result.par}
          </p>
          <p className="text-sm text-[#4a4a68]">
            🔥 {result.streak}-day streak · Rank #{result.rank} today
            {result.bestMoves < result.moves
              ? ` · Your best today is still ${result.bestMoves} moves — try again tomorrow!`
              : ''}
          </p>
          <button
            className="mt-3 cursor-pointer rounded-full bg-[#d93900] px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-[#b32e00]"
            onClick={copyScore}
          >
            📋 Copy my score
          </button>
          {leaderboard && leaderboard.top.length > 0 && (
            <div className="mt-3 border-t border-gray-200 pt-2 text-left">
              <p className="text-center text-xs font-black tracking-wide text-[#8a8aa3]">
                TODAY&apos;S TOP {leaderboard.top.length} · {leaderboard.totalPlayers} PLAYERS
              </p>
              {leaderboard.top.map((entry, i) => (
                <div
                  key={`${entry.username}-${i}`}
                  className="flex justify-between py-0.5 text-sm text-[#1a1a2e]"
                >
                  <span>
                    {i + 1}. u/{entry.username}
                  </span>
                  <span className="font-bold">
                    {entry.moves} moves · {formatTime(entry.seconds)}
                  </span>
                </div>
              ))}
            </div>
          )}
          <p className="mt-2 text-xs text-[#8a8aa3]">
            A new map drops tomorrow. Your streak is on the line!
          </p>
        </div>
      )}
    </div>
  );
}

export const App = () => {
  const { loading, error, init, result, leaderboard, submitScore } =
    useDailyPuzzle();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fff8e7]">
        <p className="text-lg font-bold text-[#1a1a2e]">Loading today&apos;s map…</p>
      </div>
    );
  }
  if (error || !init) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fff8e7] px-6 text-center">
        <p className="text-base font-bold text-[#b3261e]">
          Couldn&apos;t load today&apos;s map. Pull down to retry.
        </p>
      </div>
    );
  }

  // key={date} remounts the board fresh for each new daily puzzle.
  return (
    <GameBoard
      key={init.date}
      init={init}
      result={result}
      leaderboard={leaderboard}
      submitScore={submitScore}
    />
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
