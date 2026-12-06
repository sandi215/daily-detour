import type { Puzzle, Cell } from './puzzle';

export type { Cell, Puzzle } from './puzzle';

export type InitResponse = {
  type: 'init';
  postId: string;
  username: string;
  date: string;
  puzzle: Puzzle;
};

export type SubmitScoreRequest = {
  date: string;
  route: Cell[];
  seconds: number;
};

export type SubmitScoreResponse = {
  type: 'submit-score';
  accepted: boolean;
  moves: number;
  par: number;
  stars: 1 | 2 | 3;
  bestMoves: number;
  streak: number;
  rank: number;
  reason?: string;
};

export type LeaderboardEntry = {
  username: string;
  moves: number;
  seconds: number;
};

export type LeaderboardResponse = {
  type: 'leaderboard';
  date: string;
  par: number;
  top: LeaderboardEntry[];
  totalPlayers: number;
  yourRank: number | null;
};
