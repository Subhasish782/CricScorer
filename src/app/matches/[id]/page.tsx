"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Share2, Play } from "lucide-react";
import { useMatchStore } from "@/store/matchStore";
import { Scoreboard } from "@/components/Scoreboard";
import { FullScorecard } from "@/components/FullScorecard";
import { MatchSummary } from "@/components/MatchSummary";

function formatOvers(overs: number): string {
  const fullOvers = Math.floor(overs);
  const balls = Math.round((overs % 1) * 6);
  return balls > 0 ? `${fullOvers}.${balls}` : `${fullOvers}.0`;
}

export default function MatchDetailPage() {
  const params = useParams();
  const matchId = params.id as string;
  const match = useMatchStore((s) => s.getMatch(matchId));

  if (!match) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <p className="text-slate-600 dark:text-slate-400">Match not found</p>
        <Link href="/matches" className="mt-4 text-cricket-green font-semibold">
          Go to matches
        </Link>
      </div>
    );
  }

  const handleShare = () => {
    const url = `${typeof window !== "undefined" ? window.location.origin : ""}/matches/${matchId}`;
    if (navigator.share) {
      navigator.share({
        title: `${match.name} - CricScorer`,
        text: match.status === "completed"
          ? `Match Result: ${match.team1.name} vs ${match.team2.name}`
          : `Live: ${match.team1.name} vs ${match.team2.name}`,
        url,
      });
    } else {
      navigator.clipboard.writeText(url);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <div className="min-h-screen pb-24">
      <header className="sticky top-0 z-10 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 safe-area-top">
        <div className="flex items-center justify-between p-4 mobile-padding">
          <Link
            href="/matches"
            className="flex items-center gap-2 text-slate-600 dark:text-slate-400"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm">Matches</span>
          </Link>
          <button
            onClick={handleShare}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="p-4 mobile-padding">
        <Scoreboard match={match} />

        {match.status === "completed" && (
          <MatchSummary match={match} />
        )}

        <FullScorecard match={match} />

        {match.status === "live" && (
          <Link
            href={`/matches/${matchId}/score`}
            className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-cricket-green text-white font-semibold mt-6"
          >
            <Play className="w-5 h-5" />
            Continue Scoring
          </Link>
        )}
      </div>
    </div>
  );
}
