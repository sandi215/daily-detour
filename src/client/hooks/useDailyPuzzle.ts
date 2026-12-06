import { useCallback, useEffect, useState } from 'react';
import type {
  InitResponse,
  SubmitScoreResponse,
  LeaderboardResponse,
} from '../../shared/api';
import type { Cell } from '../../shared/puzzle';

export type GameState = {
  loading: boolean;
  error: string | null;
  init: InitResponse | null;
  result: SubmitScoreResponse | null;
  leaderboard: LeaderboardResponse | null;
  submitScore: (route: Cell[], seconds: number) => Promise<void>;
};

export function useDailyPuzzle(): GameState {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [init, setInit] = useState<InitResponse | null>(null);
  const [result, setResult] = useState<SubmitScoreResponse | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardResponse | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/init')
      .then((res) => res.json() as Promise<InitResponse>)
      .then((data) => {
        if (!cancelled) {
          setInit(data);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load puzzle');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const submitScore = useCallback(
    async (route: Cell[], seconds: number) => {
      if (!init) return;
      const res = await fetch('/api/score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date: init.date, route, seconds }),
      });
      const data = (await res.json()) as SubmitScoreResponse;
      setResult(data);
      const lbRes = await fetch(`/api/leaderboard?date=${init.date}`);
      const lb = (await lbRes.json()) as LeaderboardResponse;
      setLeaderboard(lb);
    },
    [init],
  );

  return { loading, error, init, result, leaderboard, submitScore };
}
