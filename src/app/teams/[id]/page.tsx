"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Plus, User } from "lucide-react";
import { useTeamStore } from "@/store/teamStore";
import type { PlayerRole } from "@/types";

const ROLES: { value: PlayerRole; label: string }[] = [
  { value: "batsman", label: "Batsman" },
  { value: "bowler", label: "Bowler" },
  { value: "all-rounder", label: "All-Rounder" },
  { value: "wicket-keeper", label: "Wicket Keeper" },
];

export default function TeamDetailPage() {
  const params = useParams();
  const teamId = params.id as string;
  const team = useTeamStore((s) => s.getTeam(teamId));
  const addPlayer = useTeamStore((s) => s.addPlayer);
  const removePlayer = useTeamStore((s) => s.removePlayer);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState<PlayerRole>("batsman");
  const router = useRouter();

  if (!team) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <p className="text-slate-600 dark:text-slate-400">Team not found</p>
        <Link href="/teams" className="mt-4 text-cricket-green font-semibold">
          Go to teams
        </Link>
      </div>
    );
  }

  const handleAddPlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    addPlayer(teamId, newName.trim(), newRole);
    setNewName("");
    setShowAddForm(false);
  };

  return (
    <div className="min-h-screen pb-24">
      <header className="sticky top-0 z-10 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 safe-area-top">
        <div className="flex items-center justify-between p-4 mobile-padding">
          <Link
            href="/teams"
            className="flex items-center gap-2 text-slate-600 dark:text-slate-400"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm">Teams</span>
          </Link>
        </div>
      </header>

      <main className="p-4 mobile-padding">
        <h1 className="font-sport text-2xl text-cricket-green mb-2">
          {team.name}
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          {team.players.length} player{team.players.length !== 1 ? "s" : ""}
        </p>

        {!showAddForm ? (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full py-4 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 flex items-center justify-center gap-2 text-slate-600 dark:text-slate-400 hover:border-cricket-green hover:text-cricket-green mb-6"
          >
            <Plus className="w-5 h-5" />
            Add Player
          </button>
        ) : (
          <form
            onSubmit={handleAddPlayer}
            className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mb-6"
          >
            <h3 className="font-semibold mb-4">Add Player</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Player name"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800"
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Role</label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value as PlayerRole)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800"
                >
                  {ROLES.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 py-3 rounded-xl border border-slate-300 dark:border-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newName.trim()}
                  className="flex-1 py-3 rounded-xl bg-cricket-green text-white font-semibold disabled:opacity-50"
                >
                  Add
                </button>
              </div>
            </div>
          </form>
        )}

        <div className="space-y-2">
          {team.players.map((player) => (
            <div
              key={player.id}
              className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-cricket-green/20 flex items-center justify-center">
                  <User className="w-5 h-5 text-cricket-green" />
                </div>
                <div>
                  <p className="font-medium">{player.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 capitalize">
                    {player.role.replace("-", " ")}
                  </p>
                </div>
              </div>
              <button
                onClick={() => removePlayer(teamId, player.id)}
                className="text-red-500 text-sm hover:underline"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
