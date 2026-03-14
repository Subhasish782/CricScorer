import { create } from "zustand";
import { persist } from "zustand/middleware";
import { nanoid } from "nanoid";
import type { Match, Ball, Innings } from "@/types";
import type { BowlingStats } from "@/types";

interface MatchState {
  matches: Match[];
  currentMatch: Match | null;
  loadMatches: () => void;
  setCurrentMatch: (match: Match | null) => void;
  createMatch: (match: Omit<Match, "id" | "createdAt" | "status">) => Match;
  updateMatch: (matchId: string, updates: Partial<Match>) => void;
  addBall: (matchId: string, ball: Omit<Ball, "id">) => void;
  getMatch: (matchId: string) => Match | undefined;
}

function calculateBattingStats(balls: Ball[]): Record<string, { runs: number; balls: number; fours: number; sixes: number; strikeRate: number }> {
  const stats: Record<string, { runs: number; balls: number; fours: number; sixes: number }> = {};
  
  for (const ball of balls) {
    if (ball.ballType === "wide" || ball.ballType === "noball") continue;
    
    if (!stats[ball.batsmanId]) {
      stats[ball.batsmanId] = { runs: 0, balls: 0, fours: 0, sixes: 0 };
    }
    
    stats[ball.batsmanId].runs += ball.runs;
    if (ball.ballType === "normal" || ball.ballType === "bye" || ball.ballType === "legbye") {
      stats[ball.batsmanId].balls += 1;
    }
    if (ball.runs === 4) stats[ball.batsmanId].fours += 1;
    if (ball.runs === 6) stats[ball.batsmanId].sixes += 1;
  }

  return Object.fromEntries(
    Object.entries(stats).map(([id, s]) => [
      id,
      {
        ...s,
        strikeRate: s.balls > 0 ? Math.round((s.runs / s.balls) * 100) : 0,
      },
    ])
  );
}

function calculateBowlingStats(balls: Ball[]): Record<string, BowlingStats> {
  const stats: Record<string, { balls: number; runs: number; wickets: number; maidenOvers: number }> = {};
  
  for (const ball of balls) {
    if (!stats[ball.bowlerId]) {
      stats[ball.bowlerId] = { balls: 0, runs: 0, wickets: 0, maidenOvers: 0 };
    }
    
    stats[ball.bowlerId].runs += ball.runs + (ball.extras || 0);
    if (ball.ballType !== "wide" && ball.ballType !== "noball") {
      stats[ball.bowlerId].balls += 1;
    }
    if (ball.wicket) {
      stats[ball.bowlerId].wickets += 1;
    }
  }

  return Object.fromEntries(
    Object.entries(stats).map(([id, s]) => {
      const overs = Math.floor(s.balls / 6) + (s.balls % 6) / 6;
      return [
        id,
        {
          overs,
          runs: s.runs,
          wickets: s.wickets,
          maidenOvers: s.maidenOvers,
          economy: overs > 0 ? Math.round((s.runs / overs) * 10) / 10 : 0,
        },
      ];
    })
  );
}

export const useMatchStore = create<MatchState>()(
  persist(
    (set, get) => ({
      matches: [],
      currentMatch: null,

      loadMatches: () => {},

      setCurrentMatch: (match) => set({ currentMatch: match }),

      createMatch: (matchData) => {
        const match: Match = {
          ...matchData,
          id: nanoid(),
          createdAt: new Date().toISOString(),
          status: "setup",
        };
        const matches = [...get().matches, match];
        set({ matches });
        return match;
      },

      updateMatch: (matchId, updates) => {
        const matches = get().matches.map((m) =>
          m.id === matchId ? { ...m, ...updates } : m
        );
        const currentMatch = get().currentMatch?.id === matchId 
          ? { ...get().currentMatch!, ...updates } 
          : get().currentMatch;
        set({ matches, currentMatch });
      },

      addBall: (matchId, ballData) => {
        const match = get().matches.find((m) => m.id === matchId);
        if (!match || !match.currentInnings) return;

        const inningsKey = match.currentInnings === 1 ? "innings1" : "innings2";
        let innings = match[inningsKey];
        
        if (!innings) {
          let battingTeamId: string;
          if (match.currentInnings === 1) {
            battingTeamId = match.tossDecision === "bat" 
              ? match.tossWinner! 
              : (match.tossWinner === match.team1.id ? match.team2.id : match.team1.id);
          } else {
            battingTeamId = match.innings1!.teamId === match.team1.id ? match.team2.id : match.team1.id;
          }
          innings = {
            teamId: battingTeamId,
            runs: 0,
            wickets: 0,
            overs: 0,
            balls: 0,
            ballsData: [],
            battingStats: {},
            bowlingStats: {},
          };
        }

        const ballNumber = innings.ballsData.length;
        const over = Math.floor(ballNumber / 6) + 1;
        const ballInOver = (ballNumber % 6) + 1;

        const ball: Ball = {
          ...ballData,
          id: nanoid(),
          over,
          ballNumber: ballInOver,
        };

        innings.ballsData.push(ball);
        innings.runs += ball.runs + (ball.extras || 0);
        if (ball.wicket) innings.wickets += 1;
        if (ball.ballType !== "wide" && ball.ballType !== "noball") {
          innings.balls += 1;
        }
        innings.overs = Math.floor(innings.balls / 6) + (innings.balls % 6) / 6;
        innings.battingStats = calculateBattingStats(innings.ballsData);
        innings.bowlingStats = calculateBowlingStats(innings.ballsData);

        const updates: Partial<Match> = {
          [inningsKey]: innings,
          status: "live",
        };

        const maxOvers = match.type === "T20" ? 20 : match.type === "ODI" ? 50 : match.overs || 20;
        const battingTeamId = innings.teamId;
        const battingTeam = battingTeamId === match.team1.id ? match.team1 : match.team2;
        const maxWickets = battingTeam.players.length;
        const targetReached = match.currentInnings === 2 && match.innings1 && innings.runs > match.innings1.runs;
        const inningsComplete = innings.wickets >= maxWickets || innings.overs >= maxOvers;

        if (targetReached || inningsComplete) {
          if (match.currentInnings === 1) {
            updates.currentInnings = 2;
          } else {
            updates.status = "completed";
            updates.completedAt = new Date().toISOString();
            updates.currentInnings = undefined;
          }
        }

        get().updateMatch(matchId, updates);
      },

      getMatch: (matchId) => get().matches.find((m) => m.id === matchId),
    }),
    { name: "cric-scorer-match", partialize: (s) => ({ matches: s.matches }) }
  )
);
