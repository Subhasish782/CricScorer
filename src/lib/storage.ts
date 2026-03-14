import type { Match, Team, User } from "@/types";

const STORAGE_KEYS = {
  matches: "cric-scorer-matches",
  teams: "cric-scorer-teams",
  user: "cric-scorer-user",
} as const;

export function getMatches(): Match[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.matches);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveMatches(matches: Match[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.matches, JSON.stringify(matches));
}

export function getTeams(): Team[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.teams);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveTeams(teams: Team[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.teams, JSON.stringify(teams));
}

export function getUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const data = localStorage.getItem(STORAGE_KEYS.user);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function saveUser(user: User | null) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.user, user ? JSON.stringify(user) : "");
}
