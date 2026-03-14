import Link from "next/link";
import { Target, Plus, History, BarChart3, Users } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-cricket-green/10 to-transparent dark:from-cricket-green/5 dark:to-transparent">
      <header className="p-4 mobile-padding safe-area-top">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-cricket-green flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
            </div>
            <span className="font-sport text-2xl text-cricket-green dark:text-cricket-green">
              CricScorer
            </span>
          </div>
        </div>
      </header>

      <main className="p-4 mobile-padding pb-24">
        <div className="text-center mb-8">
          <h1 className="font-sport text-4xl mb-2 text-slate-800 dark:text-slate-100">
            Score Cricket
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Professional ball-by-ball scoring
          </p>
        </div>

        <div className="grid gap-4 max-w-md mx-auto">
          <Link
            href="/auth"
            className="block p-4 rounded-2xl bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-shadow border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-cricket-green/20 flex items-center justify-center">
                <Target className="w-6 h-6 text-cricket-green" />
              </div>
              <div className="flex-1 text-left">
                <h2 className="font-semibold text-lg">Get Started</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Login or create account
                </p>
              </div>
            </div>
          </Link>

          <Link
            href="/matches/new"
            className="block p-4 rounded-2xl bg-cricket-green text-white shadow-lg hover:shadow-xl hover:bg-cricket-green-dark transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <Plus className="w-6 h-6" />
              </div>
              <div className="flex-1 text-left">
                <h2 className="font-semibold text-lg">New Match</h2>
                <p className="text-sm text-white/90">
                  Create and score a new match
                </p>
              </div>
            </div>
          </Link>

          <Link
            href="/matches"
            className="block p-4 rounded-2xl bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-shadow border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                <History className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              </div>
              <div className="flex-1 text-left">
                <h2 className="font-semibold text-lg">Match History</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  View past matches
                </p>
              </div>
            </div>
          </Link>

          <Link
            href="/teams"
            className="block p-4 rounded-2xl bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-shadow border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="flex-1 text-left">
                <h2 className="font-semibold text-lg">Teams</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Manage teams & players
                </p>
              </div>
            </div>
          </Link>

          <Link
            href="/stats"
            className="block p-4 rounded-2xl bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-shadow border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="flex-1 text-left">
                <h2 className="font-semibold text-lg">Statistics</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Player & team stats
                </p>
              </div>
            </div>
          </Link>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
