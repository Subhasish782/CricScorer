"use client";

import type { Match } from "@/types";

interface ScoreboardProps {
  match: Match;
}

function formatOvers(overs: number): string {
  const fullOvers = Math.floor(overs);
  const balls = Math.round((overs % 1) * 6);
  return balls > 0 ? `${fullOvers}.${balls}` : `${fullOvers}.0`;
}

export function Scoreboard({ match }: ScoreboardProps) {
  const innings1 = match.innings1;
  const innings2 = match.innings2;
  const currentInnings = match.currentInnings === 1 ? innings1 : innings2;

  const maxOvers = match.type === "T20" ? 20 : match.type === "ODI" ? 50 : match.overs || 20;

  const battingTeamId = currentInnings?.teamId;
  const battingTeam = battingTeamId === match.team1.id ? match.team1 : match.team2;
  const bowlingTeam = battingTeamId === match.team1.id ? match.team2 : match.team1;

  const target = innings1 && match.currentInnings === 2 ? innings1.runs + 1 : null;
  const required = target && currentInnings ? target - currentInnings.runs : null;
  const runRate = currentInnings && currentInnings.overs > 0
    ? (currentInnings.runs / currentInnings.overs).toFixed(2)
    : "0.00";
  const requiredRate = required && currentInnings && currentInnings.overs > 0
    ? (required / (maxOvers - currentInnings.overs)).toFixed(2)
    : null;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden mb-6">
      <div className="p-4 border-b border-slate-200 dark:border-slate-700">
        <h2 className="font-sport text-lg text-cricket-green">{match.name}</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {match.team1.name} vs {match.team2.name} • {match.type}
        </p>
      </div>

      {innings1 && (
        <div className="p-4 border-b border-slate-200 dark:border-slate-700">
          <div className="flex justify-between items-center">
            <div>
              <span className="font-medium">{match.team1.name}</span>
              {innings1.teamId === match.team1.id && (
                <span className="ml-2 text-xs text-cricket-green">Batting</span>
              )}
            </div>
            <span className="font-mono text-xl font-bold">
              {innings1.runs}/{innings1.wickets}
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            {formatOvers(innings1.overs)} overs • RR: {(innings1.runs / (innings1.overs || 1)).toFixed(2)}
          </p>
        </div>
      )}

      {innings2 && (
        <div className="p-4 border-b border-slate-200 dark:border-slate-700">
          <div className="flex justify-between items-center">
            <div>
              <span className="font-medium">{match.team2.name}</span>
              {innings2.teamId === match.team2.id && (
                <span className="ml-2 text-xs text-cricket-green">Batting</span>
              )}
            </div>
            <span className="font-mono text-xl font-bold">
              {innings2.runs}/{innings2.wickets}
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            {formatOvers(innings2.overs)} overs • RR: {(innings2.runs / (innings2.overs || 1)).toFixed(2)}
          </p>
        </div>
      )}

      {currentInnings && match.status === "live" && (
        <div className="p-4 bg-cricket-green/5 dark:bg-cricket-green/10">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {battingTeam.name} • {formatOvers(currentInnings.overs)}/{maxOvers} overs
              </p>
              <p className="font-mono text-2xl font-bold text-cricket-green">
                {currentInnings.runs}/{currentInnings.wickets}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-600 dark:text-slate-400">Run Rate</p>
              <p className="font-mono text-lg font-bold">{runRate}</p>
              {required !== null && required > 0 && (
                <>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">Req. {required} runs</p>
                  <p className="font-mono text-sm font-bold text-amber-600">
                    RR: {requiredRate}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
