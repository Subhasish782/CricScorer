"use client";

import { useMemo, useState } from "react";
import { BarChart3, Users, TrendingUp } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";
import { useMatchStore } from "@/store/matchStore";
import { useTeamStore } from "@/store/teamStore";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function StatsPage() {
  const matches = useMatchStore((s) => s.matches);
  const teams = useTeamStore((s) => s.teams);
  const [view, setView] = useState<"batting" | "bowling">("batting");

  const completedMatches = useMemo(
    () => matches.filter((m) => m.status === "completed"),
    [matches]
  );

  const battingStats = useMemo(() => {
    const stats: Record<
      string,
      { name: string; runs: number; balls: number; matches: number; fours: number; sixes: number }
    > = {};
    for (const match of completedMatches) {
      const innings = [match.innings1, match.innings2].filter(Boolean);
      const allPlayers = [...match.team1.players, ...match.team2.players];
      for (const inn of innings) {
        if (!inn) continue;
        for (const [playerId, s] of Object.entries(inn.battingStats)) {
          const player = allPlayers.find((p) => p.id === playerId);
          if (!stats[playerId]) {
            stats[playerId] = {
              name: player?.name || "Unknown",
              runs: 0,
              balls: 0,
              matches: 0,
              fours: 0,
              sixes: 0,
            };
          }
          stats[playerId].runs += s.runs;
          stats[playerId].balls += s.balls;
          stats[playerId].fours += s.fours;
          stats[playerId].sixes += s.sixes;
        }
      }
      const playerIds = new Set(
        Object.keys(match.innings1?.battingStats || {}).concat(
          Object.keys(match.innings2?.battingStats || {})
        )
      );
      playerIds.forEach((id) => {
        if (stats[id]) stats[id].matches += 1;
      });
    }
    return Object.values(stats).sort((a, b) => b.runs - a.runs);
  }, [completedMatches]);

  const bowlingStats = useMemo(() => {
    const stats: Record<
      string,
      { name: string; wickets: number; runs: number; overs: number; matches: number }
    > = {};
    for (const match of completedMatches) {
      const innings = [match.innings1, match.innings2].filter(Boolean);
      const allPlayers = [...match.team1.players, ...match.team2.players];
      for (const inn of innings) {
        if (!inn) continue;
        for (const [playerId, s] of Object.entries(inn.bowlingStats)) {
          const player = allPlayers.find((p) => p.id === playerId);
          if (!stats[playerId]) {
            stats[playerId] = {
              name: player?.name || "Unknown",
              wickets: 0,
              runs: 0,
              overs: 0,
              matches: 0,
            };
          }
          stats[playerId].wickets += s.wickets;
          stats[playerId].runs += s.runs;
          stats[playerId].overs += s.overs;
        }
      }
      const playerIds = new Set(
        Object.keys(match.innings1?.bowlingStats || {}).concat(
          Object.keys(match.innings2?.bowlingStats || {})
        )
      );
      playerIds.forEach((id) => {
        if (stats[id]) stats[id].matches += 1;
      });
    }
    return Object.values(stats).sort((a, b) => b.wickets - a.wickets);
  }, [completedMatches]);

  const formatOvers = (overs: number) => {
    const full = Math.floor(overs);
    const balls = Math.round((overs % 1) * 6);
    return balls > 0 ? `${full}.${balls}` : `${full}.0`;
  };

  return (
    <div className="min-h-screen pb-24">
      <header className="sticky top-0 z-10 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 safe-area-top">
        <div className="flex items-center justify-between p-4 mobile-padding">
          <h1 className="font-sport text-2xl text-cricket-green">Statistics</h1>
          <ThemeToggle />
        </div>
        <div className="px-4 pb-4 flex gap-2">
          <button
            onClick={() => setView("batting")}
            className={`flex-1 py-2 rounded-xl font-medium ${
              view === "batting"
                ? "bg-cricket-green text-white"
                : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400"
            }`}
          >
            Batting
          </button>
          <button
            onClick={() => setView("bowling")}
            className={`flex-1 py-2 rounded-xl font-medium ${
              view === "bowling"
                ? "bg-cricket-green text-white"
                : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400"
            }`}
          >
            Bowling
          </button>
        </div>
      </header>

      <main className="p-4 mobile-padding">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <Users className="w-8 h-8 text-cricket-green mb-2" />
            <p className="text-2xl font-bold">{teams.length}</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">Teams</p>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <TrendingUp className="w-8 h-8 text-cricket-green mb-2" />
            <p className="text-2xl font-bold">{completedMatches.length}</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">Matches</p>
          </div>
        </div>

        {view === "batting" ? (
          <div className="space-y-4">
            <h2 className="font-semibold">Batting Leaders</h2>
            {battingStats.length === 0 ? (
              <p className="text-slate-600 dark:text-slate-400 py-8 text-center">
                No batting statistics yet. Complete some matches to see stats.
              </p>
            ) : (
              battingStats.slice(0, 20).map((player, i) => (
                <div
                  key={i}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold">{player.name}</p>
                      <p className="text-sm text-slate-500">
                        {player.matches} match{player.matches !== 1 ? "es" : ""}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono font-bold text-cricket-green">
                        {player.runs} runs
                      </p>
                      <p className="text-sm text-slate-500">
                        Avg: {player.matches > 0 ? (player.runs / player.matches).toFixed(1) : "-"} • 
                        SR: {player.balls > 0 ? ((player.runs / player.balls) * 100).toFixed(1) : "-"}
                      </p>
                      <p className="text-xs text-slate-400">
                        {player.fours}×4, {player.sixes}×6
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="font-semibold">Bowling Leaders</h2>
            {bowlingStats.length === 0 ? (
              <p className="text-slate-600 dark:text-slate-400 py-8 text-center">
                No bowling statistics yet. Complete some matches to see stats.
              </p>
            ) : (
              bowlingStats.slice(0, 20).map((player, i) => (
                <div
                  key={i}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold">{player.name}</p>
                      <p className="text-sm text-slate-500">
                        {player.matches} match{player.matches !== 1 ? "es" : ""}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono font-bold text-cricket-green">
                        {player.wickets} wkts
                      </p>
                      <p className="text-sm text-slate-500">
                        {formatOvers(player.overs)} overs • {player.runs} runs
                      </p>
                      <p className="text-xs text-slate-400">
                        Econ: {player.overs > 0 ? (player.runs / player.overs).toFixed(2) : "-"}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </main>
      <BottomNav />
    </div>
  );
}
