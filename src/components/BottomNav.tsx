"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Target, History, Plus, Users, BarChart3 } from "lucide-react";

const navItems = [
  { href: "/", icon: Target, label: "Home" },
  { href: "/matches", icon: History, label: "Matches" },
  { href: "/matches/new", icon: Plus, label: "New" },
  { href: "/teams", icon: Users, label: "Teams" },
  { href: "/stats", icon: BarChart3, label: "Stats" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 safe-area-bottom z-50">
      <div className="flex justify-around py-2">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive =
            href === "/"
              ? pathname === "/"
              : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center py-2 px-4 ${
                isActive ? "text-cricket-green" : "text-slate-500 hover:text-cricket-green"
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs mt-1">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
