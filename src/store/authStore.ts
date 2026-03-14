"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { nanoid } from "nanoid";
import type { User } from "@/types";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, name?: string) => User;
  signup: (email: string, password: string, name: string) => User;
  loginWithGoogle: (email: string, name: string, image?: string) => User;
  logout: () => void;
  setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: (email, _password, name) => {
        const user: User = {
          id: nanoid(),
          email,
          name: name || email.split("@")[0],
          stats: { matchesScored: 0, teamsCreated: 0 },
        };
        set({ user, isAuthenticated: true });
        return user;
      },

      signup: (email, _password, name) => {
        const user: User = {
          id: nanoid(),
          email,
          name,
          stats: { matchesScored: 0, teamsCreated: 0 },
        };
        set({ user, isAuthenticated: true });
        return user;
      },

      loginWithGoogle: (email, name, image) => {
        const user: User = {
          id: nanoid(),
          email,
          name,
          image,
          stats: { matchesScored: 0, teamsCreated: 0 },
        };
        set({ user, isAuthenticated: true });
        return user;
      },

      logout: () => set({ user: null, isAuthenticated: false }),

      setUser: (user) =>
        set({ user, isAuthenticated: !!user }),
    }),
    { name: "cric-scorer-auth" }
  )
);
