export type MatchType = "T20" | "ODI" | "Test" | "Custom";

export type PlayerRole = "batsman" | "bowler" | "all-rounder" | "wicket-keeper";

export interface Player {
  id: string;
  name: string;
  role: PlayerRole;
  teamId: string;
  battingStats?: BattingStats;
  bowlingStats?: BowlingStats;
}

export interface BattingStats {
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
}

export interface BowlingStats {
  overs: number;
  runs: number;
  wickets: number;
  economy: number;
  maidenOvers: number;
}

export interface Team {
  id: string;
  name: string;
  players: Player[];
  createdAt: string;
}

export type BallType = "normal" | "wide" | "noball" | "bye" | "legbye" | "wicket" | "runout";

export interface Ball {
  id: string;
  over: number;
  ballNumber: number;
  runs: number;
  extras?: number;
  ballType: BallType;
  batsmanId: string;
  nonStrikerId: string;
  bowlerId: string;
  wicket?: {
    type: "bowled" | "caught" | "lbw" | "runout" | "stumped" | "hitwicket" | "retired";
    fielderId?: string;
  };
}

export interface Innings {
  teamId: string;
  runs: number;
  wickets: number;
  overs: number;
  balls: number;
  ballsData: Ball[];
  battingStats: Record<string, BattingStats>;
  bowlingStats: Record<string, BowlingStats>;
}

export interface Match {
  id: string;
  name: string;
  type: MatchType;
  overs?: number;
  team1: Team;
  team2: Team;
  innings1?: Innings;
  innings2?: Innings;
  status: "setup" | "live" | "completed";
  currentInnings?: 1 | 2;
  tossWinner?: string;
  tossDecision?: "bat" | "bowl";
  createdAt: string;
  completedAt?: string;
  manOfTheMatch?: string;
  userId?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  image?: string;
  stats?: UserStats;
}

export interface UserStats {
  matchesScored: number;
  teamsCreated: number;
}
