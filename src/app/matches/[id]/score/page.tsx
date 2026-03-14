"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Share2 } from "lucide-react";
import { useMatchStore } from "@/store/matchStore";
import { Scoreboard } from "@/components/Scoreboard";
import { ScoringButtons } from "@/components/ScoringButtons";
import { BatterBowlerSelect } from "@/components/BatterBowlerSelect";

export default function ScorePage() {
  const params = useParams();
  const router = useRouter();
  const matchId = params.id as string;
  const match = useMatchStore((s) => s.getMatch(matchId));
  const addBall = useMatchStore((s) => s.addBall);
  const setCurrentMatch = useMatchStore((s) => s.setCurrentMatch);
  const [strikerId, setStrikerId] = useState("");
  const [nonStrikerId, setNonStrikerId] = useState("");
  const [bowlerId, setBowlerId] = useState("");

  useEffect(() => {
    if (match) setCurrentMatch(match);
    return () => setCurrentMatch(null);
  }, [match, setCurrentMatch]);

  if (!match) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-600">Match not found</p>
        <Link href="/matches" className="ml-4 text-cricket-green">Go to matches</Link>
      </div>
    );
  }

  const battingTeamId = match.currentInnings === 1
    ? (match.tossDecision === "bat" ? match.tossWinner : (match.tossWinner === match.team1.id ? match.team2.id : match.team1.id))
    : match.innings1!.teamId === match.team1.id ? match.team2.id : match.team1.id;
  const bowlingTeamId = battingTeamId === match.team1.id ? match.team2.id : match.team1.id;
  const battingTeam = battingTeamId === match.team1.id ? match.team1 : match.team2;
  const bowlingTeam = bowlingTeamId === match.team1.id ? match.team1 : match.team2;
  const currentInnings = match.currentInnings === 1 ? match.innings1 : match.innings2;

  useEffect(() => {
    const dismissed = currentInnings?.ballsData.filter((b) => b.wicket).map((b) => b.batsmanId) || [];
    const available = battingTeam.players.filter((p) => !dismissed.includes(p.id));
    if (!strikerId && available.length >= 2) {
      setStrikerId(available[0].id);
      setNonStrikerId(available[1].id);
    } else if (!strikerId && available.length === 1) {
      setStrikerId(available[0].id);
    }
    if (!bowlerId && bowlingTeam.players.length > 0) {
      setBowlerId(bowlingTeam.players[0].id);
    }
  }, [match?.id, battingTeam?.id, bowlingTeam?.id, currentInnings?.ballsData?.length]);

  const dismissedPlayers = currentInnings?.ballsData
    .filter((b) => b.wicket)
    .map((b) => b.batsmanId) || [];
  const availableBatsmen = battingTeam.players.filter(
    (p) => !dismissedPlayers.includes(p.id) && p.id !== strikerId && p.id !== nonStrikerId
  );
  const availableBowlers = bowlingTeam.players.filter((p) => p.id !== bowlerId);

  const handleScore = (runs: number, ballType: import("@/types").BallType, extras?: number) => {
    const effectiveNonStriker = nonStrikerId || strikerId; // 1v1: use striker as placeholder
    if (!strikerId || !bowlerId) {
      alert("Please select striker and bowler");
      return;
    }

    const balls = currentInnings?.ballsData.length || 0;
    const over = Math.floor(balls / 6) + 1;
    const ballNumber = (balls % 6) + 1;

    addBall(matchId, {
      over,
      ballNumber,
      runs,
      extras,
      ballType,
      batsmanId: strikerId,
      nonStrikerId: effectiveNonStriker,
      bowlerId,
      wicket: ballType === "wicket" || ballType === "runout" ? { type: ballType === "runout" ? "runout" : "bowled" } : undefined,
    });

    if ((runs === 1 || runs === 3) && nonStrikerId && nonStrikerId !== strikerId) {
      setStrikerId(nonStrikerId);
      setNonStrikerId(strikerId);
    }
    if (ballType === "wicket" || ballType === "runout") {
      if (availableBatsmen.length > 0) {
        setStrikerId(availableBatsmen[0].id);
      }
    }
  };

  const handleShare = () => {
    const url = `${typeof window !== "undefined" ? window.location.origin : ""}/matches/${matchId}`;
    if (navigator.share) {
      navigator.share({
        title: `${match.name} - CricScorer`,
        text: `Live score: ${match.team1.name} vs ${match.team2.name}`,
        url,
      });
    } else {
      navigator.clipboard.writeText(url);
      alert("Link copied to clipboard!");
    }
  };

  const maxOvers = match.type === "T20" ? 20 : match.type === "ODI" ? 50 : match.overs || 20;
  const isComplete = match.status === "completed";

  if (isComplete) {
    router.push(`/matches/${matchId}/complete`);
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 pb-32">
      <header className="sticky top-0 z-10 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 safe-area-top">
        <div className="flex items-center justify-between p-4 mobile-padding">
          <Link href={`/matches/${matchId}`} className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm">Scorecard</span>
          </Link>
          <button onClick={handleShare} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="p-4 mobile-padding">
        <Scoreboard match={match} />
        <BatterBowlerSelect
          battingTeam={battingTeam}
          bowlingTeam={bowlingTeam}
          strikerId={strikerId}
          nonStrikerId={nonStrikerId}
          bowlerId={bowlerId}
          setStrikerId={setStrikerId}
          setNonStrikerId={setNonStrikerId}
          setBowlerId={setBowlerId}
          dismissedPlayers={dismissedPlayers}
        />
        <ScoringButtons
          onScore={handleScore}
          disabled={!strikerId || !bowlerId}
        />
      </div>
    </div>
  );
}
