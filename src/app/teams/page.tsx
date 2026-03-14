"use client";

import Link from "next/link";
import { Plus, ChevronRight, Users } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";
import { useTeamStore } from "@/store/teamStore";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function TeamsPage() {
  const teams = useTeamStore((s) => s.teams);

  return (
    <div className="min-h-screen pb-24">
      <header className="sticky top-0 z-10 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 safe-area-top">
        <div className="flex items-center justify-between p-4 mobile-padding">
          <h1 className="font-sport text-2xl text-cricket-green">Teams</h1>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/teams/new"
              className="p-2 rounded-lg bg-cricket-green text-white"
            >
              <Plus className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </header>

      <main className="p-4 mobile-padding">
        {teams.length === 0 ? (
          <div className="text-center py-16">
            <Users className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              No teams yet. Create your first team to get started.
            </p>
            <Link
              href="/teams/new"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cricket-green text-white font-semibold"
            >
              <Plus className="w-5 h-5" />
              Create Team
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {teams.map((team) => (
              <Link
                key={team.id}
                href={`/teams/${team.id}`}
                className="block p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-lg">{team.name}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {team.players.length} players
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400" />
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
