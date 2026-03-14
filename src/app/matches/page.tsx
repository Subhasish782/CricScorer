"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Plus, ChevronRight, Calendar } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";
import { useMatchStore } from "@/store/matchStore";
import { format, parseISO } from "date-fns";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function MatchesPage() {
  const matches = useMatchStore((s) => s.matches);
  const [filter, setFilter] = useState<"all" | "live" | "completed">("all");
  const [teamFilter, setTeamFilter] = useState("");

  const teams = useMemo(() => {
    const set = new Set<string>();
    matches.forEach((m) => {
      set.add(m.team1.name);
      set.add(m.team2.name);
    });
    return Array.from(set);
  }, [matches]);

  const filteredMatches = useMemo(() => {
    return matches.filter((m) => {
      if (filter === "live" && m.status !== "live") return false;
      if (filter === "completed" && m.status !== "completed") return false;
      if (teamFilter && m.team1.name !== teamFilter && m.team2.name !== teamFilter)
        return false;
      return true;
    });
  }, [matches, filter, teamFilter]);

  const sortedMatches = useMemo(
    () =>
      [...filteredMatches].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
    [filteredMatches]
  );

  return (
    <div className="min-h-screen pb-24">
      <header className="sticky top-0 z-10 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 safe-area-top">
        <div className="flex items-center justify-between p-4 mobile-padding">
          <h1 className="font-sport text-2xl text-cricket-green">Match History</h1>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/matches/new"
              className="p-2 rounded-lg bg-cricket-green text-white"
            >
              <Plus className="w-5 h-5" />
            </Link>
          </div>
        </div>
        <div className="px-4 pb-4 flex flex-wrap gap-2">
          {(["all", "live", "completed"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                filter === f
                  ? "bg-cricket-green text-white"
                  : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400"
              }`}
            >
              {f === "all" ? "All" : f === "live" ? "Live" : "Completed"}
            </button>
          ))}
          <select
            value={teamFilter}
            onChange={(e) => setTeamFilter(e.target.value)}
            className="px-3 py-2 rounded-full text-sm border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800"
          >
            <option value="">All Teams</option>
            {teams.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </header>

      <main className="p-4 mobile-padding">
        {sortedMatches.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              No matches found
            </p>
            <Link
              href="/matches/new"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cricket-green text-white font-semibold"
            >
              <Plus className="w-5 h-5" />
              Create Match
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedMatches.map((match) => (
              <Link
                key={match.id}
                href={`/matches/${match.id}`}
                className="block p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">{match.name}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      {match.team1.name} vs {match.team2.name}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span className="text-xs text-slate-500">
                        {format(parseISO(match.createdAt), "MMM d, yyyy")}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          match.status === "live"
                            ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                            : match.status === "completed"
                            ? "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400"
                            : "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400"
                        }`}
                      >
                        {match.status}
                      </span>
                    </div>
                    {match.innings1 && (
                      <p className="text-sm font-mono mt-2">
                        {match.innings1.runs}/{match.innings1.wickets}
                        {match.innings2 && (
                          <> | {match.innings2.runs}/{match.innings2.wickets}</>
                        )}
                      </p>
                    )}
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 flex-shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      <BottomNav />
    </div>
  );
}
