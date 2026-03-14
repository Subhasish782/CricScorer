"use client";

import type { Match } from "@/types";

function formatOvers(overs: number): string {
  const fullOvers = Math.floor(overs);
  const balls = Math.round((overs % 1) * 6);
  return balls > 0 ? `${fullOvers}.${balls}` : `${fullOvers}.0`;
}

export function FullScorecard({ match }: { match: Match }) {
  const innings1 = match.innings1;
  const innings2 = match.innings2;

  return (
    <div className="space-y-6 mt-6">
      <h2 className="font-sport text-xl text-cricket-green">Full Scorecard</h2>

      {innings1 && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="p-4 bg-slate-50 dark:bg-slate-700/50">
            <h3 className="font-semibold">
              {innings1.teamId === match.team1.id ? match.team1.name : match.team2.name}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {innings1.runs}/{innings1.wickets} ({formatOvers(innings1.overs)} overs)
            </p>
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-700">
            <div className="px-4 py-2 flex flex-wrap justify-between gap-x-2 gap-y-1 text-sm font-medium text-slate-500 dark:text-slate-400">
              <span>Batter</span>
              <span className="flex gap-2 sm:gap-4 shrink-0">
                <span>R</span>
                <span>B</span>
                <span>4s</span>
                <span>6s</span>
                <span>SR</span>
              </span>
            </div>
            {Object.entries(innings1.battingStats).map(([playerId, stats]) => {
              const player = [...match.team1.players, ...match.team2.players].find(
                (p) => p.id === playerId
              );
              return (
                <div
                  key={playerId}
                  className="px-4 py-3 flex flex-wrap justify-between items-center gap-x-2"
                >
                  <span className="font-medium truncate min-w-0">{player?.name || "Unknown"}</span>
                  <span className="flex gap-2 sm:gap-4 font-mono text-sm shrink-0">
                    <span>{stats.runs}</span>
                    <span>{stats.balls}</span>
                    <span>{stats.fours}</span>
                    <span>{stats.sixes}</span>
                    <span>{stats.strikeRate}</span>
                  </span>
                </div>
              );
            })}
          </div>
          <div className="p-4 border-t border-slate-200 dark:border-slate-700">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
              Bowling
            </p>
            {Object.entries(innings1.bowlingStats).map(([playerId, stats]) => {
              const player = [...match.team1.players, ...match.team2.players].find(
                (p) => p.id === playerId
              );
              return (
                <div
                  key={playerId}
                  className="flex justify-between text-sm py-1"
                >
                  <span>{player?.name || "Unknown"}</span>
                  <span className="font-mono">
                    {formatOvers(stats.overs)}-{stats.runs}-{stats.wickets} (Econ: {stats.economy})
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {innings2 && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="p-4 bg-slate-50 dark:bg-slate-700/50">
            <h3 className="font-semibold">
              {innings2.teamId === match.team1.id ? match.team1.name : match.team2.name}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {innings2.runs}/{innings2.wickets} ({formatOvers(innings2.overs)} overs)
            </p>
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-700">
            <div className="px-4 py-2 flex flex-wrap justify-between gap-x-2 gap-y-1 text-sm font-medium text-slate-500 dark:text-slate-400">
              <span>Batter</span>
              <span className="flex gap-2 sm:gap-4 shrink-0">
                <span>R</span>
                <span>B</span>
                <span>4s</span>
                <span>6s</span>
                <span>SR</span>
              </span>
            </div>
            {Object.entries(innings2.battingStats).map(([playerId, stats]) => {
              const player = [...match.team1.players, ...match.team2.players].find(
                (p) => p.id === playerId
              );
              return (
                <div
                  key={playerId}
                  className="px-4 py-3 flex flex-wrap justify-between items-center gap-x-2"
                >
                  <span className="font-medium truncate min-w-0">{player?.name || "Unknown"}</span>
                  <span className="flex gap-2 sm:gap-4 font-mono text-sm shrink-0">
                    <span>{stats.runs}</span>
                    <span>{stats.balls}</span>
                    <span>{stats.fours}</span>
                    <span>{stats.sixes}</span>
                    <span>{stats.strikeRate}</span>
                  </span>
                </div>
              );
            })}
          </div>
          <div className="p-4 border-t border-slate-200 dark:border-slate-700">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
              Bowling
            </p>
            {Object.entries(innings2.bowlingStats).map(([playerId, stats]) => {
              const player = [...match.team1.players, ...match.team2.players].find(
                (p) => p.id === playerId
              );
              return (
                <div
                  key={playerId}
                  className="flex justify-between text-sm py-1"
                >
                  <span>{player?.name || "Unknown"}</span>
                  <span className="font-mono">
                    {formatOvers(stats.overs)}-{stats.runs}-{stats.wickets} (Econ: {stats.economy})
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
