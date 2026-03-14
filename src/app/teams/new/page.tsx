"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useTeamStore } from "@/store/teamStore";

export default function NewTeamPage() {
  const [name, setName] = useState("");
  const createTeam = useTeamStore((s) => s.createTeam);
  const router = useRouter();

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const team = createTeam(name.trim());
    router.push(`/teams/${team.id}`);
  };

  return (
    <div className="min-h-screen p-4 mobile-padding">
      <Link
        href="/teams"
        className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </Link>

      <h1 className="font-sport text-2xl mb-6">Create Team</h1>

      <form onSubmit={handleCreate} className="space-y-4">
        <div>
          <label className="block font-medium mb-2">Team Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Mumbai Indians"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800"
            required
          />
        </div>
        <button
          type="submit"
          disabled={!name.trim()}
          className="w-full py-3 rounded-xl bg-cricket-green text-white font-semibold disabled:opacity-50"
        >
          Create Team
        </button>
      </form>
    </div>
  );
}
