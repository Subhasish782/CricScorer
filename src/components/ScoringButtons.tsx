"use client";

import type { BallType } from "@/types";

interface ScoringButtonsProps {
  onScore: (runs: number, ballType: BallType, extras?: number) => void;
  disabled?: boolean;
}

export function ScoringButtons({ onScore, disabled }: ScoringButtonsProps) {
  return (
    <div className="space-y-3 max-w-md mx-auto">
      <h3 className="font-semibold text-sm text-slate-700 dark:text-slate-300">Runs</h3>
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {[0, 1, 2, 3].map((runs) => (
          <button
            key={runs}
            onClick={() => onScore(runs, "normal")}
            disabled={disabled}
            className="aspect-square min-h-0 rounded-lg sm:rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 font-mono text-lg sm:text-xl font-bold hover:border-cricket-green hover:bg-cricket-green/5 disabled:opacity-50 disabled:hover:border-slate-200 active:scale-95 transition-transform"
          >
            {runs}
          </button>
        ))}
        <button
          onClick={() => onScore(4, "normal")}
          disabled={disabled}
          className="aspect-square min-h-0 rounded-lg sm:rounded-xl bg-amber-100 dark:bg-amber-900/30 border border-amber-300 dark:border-amber-700 font-mono text-lg sm:text-xl font-bold text-amber-700 dark:text-amber-400 hover:bg-amber-200 dark:hover:bg-amber-900/50 disabled:opacity-50 active:scale-95 transition-transform col-span-2"
        >
          4
        </button>
        <button
          onClick={() => onScore(6, "normal")}
          disabled={disabled}
          className="aspect-square min-h-0 rounded-lg sm:rounded-xl bg-cricket-green/20 border border-cricket-green font-mono text-lg sm:text-xl font-bold text-cricket-green hover:bg-cricket-green/30 disabled:opacity-50 active:scale-95 transition-transform col-span-2"
        >
          6
        </button>
      </div>

      <h3 className="font-semibold text-sm text-slate-700 dark:text-slate-300 pt-1">Extras & Wickets</h3>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-2">
        <button
          onClick={() => onScore(0, "wide", 1)}
          disabled={disabled}
          className="py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 active:scale-95 transition-transform"
        >
          Wide
        </button>
        <button
          onClick={() => onScore(0, "noball", 1)}
          disabled={disabled}
          className="py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 active:scale-95 transition-transform"
        >
          No Ball
        </button>
        <button
          onClick={() => onScore(0, "bye")}
          disabled={disabled}
          className="py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 active:scale-95 transition-transform"
        >
          Bye
        </button>
        <button
          onClick={() => onScore(0, "legbye")}
          disabled={disabled}
          className="py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 active:scale-95 transition-transform"
        >
          Leg Bye
        </button>
        <button
          onClick={() => onScore(0, "wicket")}
          disabled={disabled}
          className="py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 disabled:opacity-50 active:scale-95 transition-transform sm:col-span-2"
        >
          Wicket
        </button>
        <button
          onClick={() => onScore(0, "runout")}
          disabled={disabled}
          className="py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 disabled:opacity-50 active:scale-95 transition-transform sm:col-span-2"
        >
          Run Out
        </button>
      </div>
    </div>
  );
}
