"use client";

import type { Match } from "@/types";
import { Trophy, Award } from "lucide-react";

export function MatchSummary({ match }: { match: Match }) {
  if (match.status !== "completed" || !match.innings1 || !match.innings2) return null;

  const team1Runs = match.innings1.teamId === match.team1.id ? match.innings1.runs : match.innings2.runs;
  const team2Runs = match.innings2.teamId === match.team2.id ? match.innings2.runs : match.innings1.runs;
  const team1Wickets = match.innings1.teamId === match.team1.id ? match.innings1.wickets : match.innings2.wickets;
  const team2Wickets = match.innings2.teamId === match.team2.id ? match.innings2.wickets : match.innings1.wickets;

  const team1Won = team1Runs > team2Runs;
  const team2Won = team2Runs > team1Runs;
  const winner = team1Won ? match.team1 : match.team2;
  const margin = Math.abs(team1Runs - team2Runs);
  const innings2BattingTeam = match.innings2!.teamId === match.team1.id ? match.team1 : match.team2;
  const maxWickets = innings2BattingTeam.players.length;
  const wonByWickets = team2Won && team2Wickets < maxWickets;

  const allBattingStats = {
    ...match.innings1?.battingStats,
    ...match.innings2?.battingStats,
  };
  const topBatsman = Object.entries(allBattingStats).sort(
    (a, b) => b[1].runs - a[1].runs
  )[0];

  const allBowlingStats = {
    ...match.innings1?.bowlingStats,
    ...match.innings2?.bowlingStats,
  };
  const topBowler = Object.entries(allBowlingStats).sort(
    (a, b) => b[1].wickets - a[1].wickets || a[1].runs - b[1].runs
  )[0];

  const allPlayers = [...match.team1.players, ...match.team2.players];
  const topBatsmanName = topBatsman ? allPlayers.find((p) => p.id === topBatsman[0])?.name : null;
  const topBowlerName = topBowler ? allPlayers.find((p) => p.id === topBowler[0])?.name : null;

  return (
    <div className="bg-cricket-green/10 dark:bg-cricket-green/20 rounded-2xl p-6 mb-6 border border-cricket-green/30">
      <div className="flex items-center gap-3 mb-4">
        <Trophy className="w-8 h-8 text-cricket-gold" />
        <div>
          <h2 className="font-sport text-xl text-cricket-green">Match Result</h2>
          <p className="text-lg font-bold">
            {winner.name} won by{" "}
            {wonByWickets
              ? `${maxWickets - team2Wickets} ${maxWickets - team2Wickets === 1 ? "wicket" : "wickets"}`
              : `${margin} ${margin === 1 ? "run" : "runs"}`}
          </p>
        </div>
      </div>

      <div className="space-y-3 text-sm">
        {topBatsmanName && (
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" />
            <span>
              Top Batsman: <strong>{topBatsmanName}</strong> ({topBatsman?.[1].runs} runs)
            </span>
          </div>
        )}
        {topBowlerName && (
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" />
            <span>
              Top Bowler: <strong>{topBowlerName}</strong> ({topBowler?.[1].wickets}/{
                topBowler?.[1].runs})
            </span>
          </div>
        )}
        {match.manOfTheMatch && (
          <div className="flex items-center gap-2 pt-2 border-t border-cricket-green/30">
            <Award className="w-4 h-4 text-cricket-gold" />
            <span>
              Man of the Match: <strong>{match.manOfTheMatch}</strong>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
