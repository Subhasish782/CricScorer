import { create } from "zustand";
import { persist } from "zustand/middleware";
import { nanoid } from "nanoid";
import type { Team, Player, PlayerRole } from "@/types";

interface TeamState {
  teams: Team[];
  loadTeams: () => void;
  createTeam: (name: string) => Team;
  updateTeam: (teamId: string, updates: Partial<Team>) => void;
  addPlayer: (teamId: string, name: string, role: PlayerRole) => Player;
  removePlayer: (teamId: string, playerId: string) => void;
  getTeam: (teamId: string) => Team | undefined;
}

export const useTeamStore = create<TeamState>()(
  persist(
    (set, get) => ({
      teams: [],

      loadTeams: () => {},

      createTeam: (name) => {
        const team: Team = {
          id: nanoid(),
          name,
          players: [],
          createdAt: new Date().toISOString(),
        };
        const teams = [...get().teams, team];
        set({ teams });
        return team;
      },

      updateTeam: (teamId, updates) => {
        const teams = get().teams.map((t) =>
          t.id === teamId ? { ...t, ...updates } : t
        );
        set({ teams });
      },

      addPlayer: (teamId, name, role) => {
        const player: Player = {
          id: nanoid(),
          name,
          role,
          teamId,
        };
        const teams = get().teams.map((t) =>
          t.id === teamId
            ? { ...t, players: [...t.players, player] }
            : t
        );
        set({ teams });
        return player;
      },

      removePlayer: (teamId, playerId) => {
        const teams = get().teams.map((t) =>
          t.id === teamId
            ? { ...t, players: t.players.filter((p) => p.id !== playerId) }
            : t
        );
        set({ teams });
      },

      getTeam: (teamId) => get().teams.find((t) => t.id === teamId),
    }),
    { name: "cric-scorer-teams", partialize: (s) => ({ teams: s.teams }) }
  )
);
