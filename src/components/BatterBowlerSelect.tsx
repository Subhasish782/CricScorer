"use client";

import type { Team } from "@/types";

interface BatterBowlerSelectProps {
  battingTeam: Team;
  bowlingTeam: Team;
  strikerId: string;
  nonStrikerId: string;
  bowlerId: string;
  setStrikerId: (id: string) => void;
  setNonStrikerId: (id: string) => void;
  setBowlerId: (id: string) => void;
  dismissedPlayers: string[];
}

export function BatterBowlerSelect({
  battingTeam,
  bowlingTeam,
  strikerId,
  nonStrikerId,
  bowlerId,
  setStrikerId,
  setNonStrikerId,
  setBowlerId,
  dismissedPlayers,
}: BatterBowlerSelectProps) {
  const availableBatsmen = battingTeam.players.filter(
    (p) => !dismissedPlayers.includes(p.id)
  );

  const hasSingleBatsman = availableBatsmen.length <= 1;

  return (
    <div className="mb-6 space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
          Striker
        </label>
        <select
          value={strikerId}
          onChange={(e) => setStrikerId(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800"
        >
          <option value="">Select batsman</option>
          {availableBatsmen.map((p) => (
            <option key={p.id} value={p.id} disabled={!hasSingleBatsman && p.id === nonStrikerId}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      {!hasSingleBatsman && (
      <div>
        <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
          Non-Striker
        </label>
        <select
          value={nonStrikerId}
          onChange={(e) => setNonStrikerId(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800"
        >
          <option value="">Select batsman</option>
          {availableBatsmen.map((p) => (
            <option key={p.id} value={p.id} disabled={p.id === strikerId}>
              {p.name}
            </option>
          ))}
        </select>
      </div>
      )}

      <div>
        <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
          Bowler
        </label>
        <select
          value={bowlerId}
          onChange={(e) => setBowlerId(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800"
        >
          <option value="">Select bowler</option>
          {bowlingTeam.players.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
