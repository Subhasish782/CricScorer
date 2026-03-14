"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useMatchStore } from "@/store/matchStore";
import { useTeamStore } from "@/store/teamStore";
import type { MatchType } from "@/types";

const MATCH_TYPES: { value: MatchType; label: string; overs?: number }[] = [
  { value: "T20", label: "T20", overs: 20 },
  { value: "ODI", label: "ODI", overs: 50 },
  { value: "Test", label: "Test", overs: 90 },
  { value: "Custom", label: "Custom" },
];

export default function NewMatchPage() {
  const [step, setStep] = useState(1);
  const [matchType, setMatchType] = useState<MatchType>("T20");
  const [customOvers, setCustomOvers] = useState(20);
  const [team1Id, setTeam1Id] = useState("");
  const [team2Id, setTeam2Id] = useState("");
  const [matchName, setMatchName] = useState("");
  const [tossWinner, setTossWinner] = useState("");
  const [tossDecision, setTossDecision] = useState<"bat" | "bowl">("bat");

  const teams = useTeamStore((s) => s.teams);
  const createMatch = useMatchStore((s) => s.createMatch);
  const getTeam = useTeamStore((s) => s.getTeam);
  const router = useRouter();

  const team1 = team1Id ? getTeam(team1Id) : null;
  const team2 = team2Id ? getTeam(team2Id) : null;

  const handleCreate = () => {
    if (!team1 || !team2) return;
    if (team1.players.length < 1 || team2.players.length < 1) {
      alert("Both teams need at least 1 player");
      return;
    }

    const overs = matchType === "Custom" ? customOvers : MATCH_TYPES.find((t) => t.value === matchType)?.overs;

    const match = createMatch({
      name: matchName || `${team1.name} vs ${team2.name}`,
      type: matchType,
      overs: matchType === "Custom" ? customOvers : undefined,
      team1,
      team2,
      tossWinner: tossWinner === "team1" ? team1.id : team2.id,
      tossDecision,
    });

    useMatchStore.getState().updateMatch(match.id, {
      currentInnings: 1,
      status: "live",
    });

    router.push(`/matches/${match.id}/score`);
  };

  return (
    <div className="min-h-screen p-4 mobile-padding pb-24">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </Link>

      <h1 className="font-sport text-2xl mb-6">New Match</h1>

      {step === 1 && (
        <div className="space-y-6">
          <div>
            <label className="block font-medium mb-2">Match Type</label>
            <div className="grid grid-cols-2 gap-2">
              {MATCH_TYPES.map((type) => (
                <button
                  key={type.value}
                  onClick={() => setMatchType(type.value)}
                  className={`py-3 rounded-xl border-2 transition-colors ${
                    matchType === type.value
                      ? "border-cricket-green bg-cricket-green/10 text-cricket-green"
                      : "border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          {matchType === "Custom" && (
            <div>
              <label className="block font-medium mb-2">Overs per innings</label>
              <input
                type="number"
                min={1}
                max={100}
                value={customOvers}
                onChange={(e) => setCustomOvers(parseInt(e.target.value) || 20)}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800"
              />
            </div>
          )}

          <button
            onClick={() => setStep(2)}
            className="w-full py-3 rounded-xl bg-cricket-green text-white font-semibold"
          >
            Next
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <div>
            <label className="block font-medium mb-2">Match Name</label>
            <input
              type="text"
              value={matchName}
              onChange={(e) => setMatchName(e.target.value)}
              placeholder="e.g. Finals 2024"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Team 1</label>
            <select
              value={team1Id}
              onChange={(e) => setTeam1Id(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800"
            >
              <option value="">Select team</option>
              {teams.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.players.length} players)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-medium mb-2">Team 2</label>
            <select
              value={team2Id}
              onChange={(e) => setTeam2Id(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800"
            >
              <option value="">Select team</option>
              {teams.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.players.length} players)
                </option>
              ))}
            </select>
          </div>

          {team1 && team2 && (team1.players.length < 1 || team2.players.length < 1) && (
            <p className="text-amber-600 dark:text-amber-400 text-sm">
              Add at least 1 player to each team (custom gully cricket)
            </p>
          )}

          <div className="flex gap-4">
            <button
              onClick={() => setStep(1)}
              className="flex-1 py-3 rounded-xl border border-slate-300 dark:border-slate-600"
            >
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={!team1Id || !team2Id || (team1?.players.length ?? 0) < 1 || (team2?.players.length ?? 0) < 1}
              className="flex-1 py-3 rounded-xl bg-cricket-green text-white font-semibold disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <div>
            <label className="block font-medium mb-2">Toss won by</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setTossWinner("team1")}
                className={`py-3 rounded-xl border-2 ${
                  tossWinner === "team1"
                    ? "border-cricket-green bg-cricket-green/10"
                    : "border-slate-200 dark:border-slate-700"
                }`}
              >
                {team1?.name}
              </button>
              <button
                onClick={() => setTossWinner("team2")}
                className={`py-3 rounded-xl border-2 ${
                  tossWinner === "team2"
                    ? "border-cricket-green bg-cricket-green/10"
                    : "border-slate-200 dark:border-slate-700"
                }`}
              >
                {team2?.name}
              </button>
            </div>
          </div>

          <div>
            <label className="block font-medium mb-2">Decision</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setTossDecision("bat")}
                className={`py-3 rounded-xl border-2 ${
                  tossDecision === "bat"
                    ? "border-cricket-green bg-cricket-green/10"
                    : "border-slate-200 dark:border-slate-700"
                }`}
              >
                Bat
              </button>
              <button
                onClick={() => setTossDecision("bowl")}
                className={`py-3 rounded-xl border-2 ${
                  tossDecision === "bowl"
                    ? "border-cricket-green bg-cricket-green/10"
                    : "border-slate-200 dark:border-slate-700"
                }`}
              >
                Bowl
              </button>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setStep(2)}
              className="flex-1 py-3 rounded-xl border border-slate-300 dark:border-slate-600"
            >
              Back
            </button>
            <button
              onClick={handleCreate}
              disabled={!tossWinner}
              className="flex-1 py-3 rounded-xl bg-cricket-green text-white font-semibold disabled:opacity-50"
            >
              Start Match
            </button>
          </div>
        </div>
      )}

      {teams.length === 0 && (
        <p className="mt-4 text-slate-600 dark:text-slate-400">
          <Link href="/teams/new" className="text-cricket-green underline">
            Create a team
          </Link>{" "}
          first to start a match.
        </p>
      )}
    </div>
  );
}
