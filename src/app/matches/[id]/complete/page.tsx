"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useMatchStore } from "@/store/matchStore";
import { useState } from "react";

export default function MatchCompletePage() {
  const params = useParams();
  const matchId = params.id as string;
  const match = useMatchStore((s) => s.getMatch(matchId));
  const updateMatch = useMatchStore((s) => s.updateMatch);
  const [mom, setMom] = useState(match?.manOfTheMatch || "");
  const router = useRouter();

  if (!match || match.status !== "completed") {
    router.push(`/matches/${matchId}`);
    return null;
  }

  const allPlayers = [...match.team1.players, ...match.team2.players];

  const handleSave = () => {
    updateMatch(matchId, { manOfTheMatch: mom || undefined });
    router.push(`/matches/${matchId}`);
  };

  return (
    <div className="min-h-screen p-4 mobile-padding">
      <h1 className="font-sport text-2xl mb-6">Man of the Match</h1>
      <p className="text-slate-600 dark:text-slate-400 mb-6">
        Select the best performer of the match
      </p>
      <select
        value={mom}
        onChange={(e) => setMom(e.target.value)}
        className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 mb-6"
      >
        <option value="">Select player</option>
        {allPlayers.map((p) => (
          <option key={p.id} value={p.name}>
            {p.name} ({p.role})
          </option>
        ))}
      </select>
      <button
        onClick={handleSave}
        className="w-full py-3 rounded-xl bg-cricket-green text-white font-semibold"
      >
        Save
      </button>
      <Link
        href={`/matches/${matchId}`}
        className="block text-center mt-4 text-slate-600 dark:text-slate-400"
      >
        Skip
      </Link>
    </div>
  );
}
