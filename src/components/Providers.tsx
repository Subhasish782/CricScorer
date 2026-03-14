"use client";

import { useEffect } from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { useMatchStore } from "@/store/matchStore";
import { useTeamStore } from "@/store/teamStore";

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";

export function Providers({ children }: { children: React.ReactNode }) {
  const loadMatches = useMatchStore((s) => s.loadMatches);
  const loadTeams = useTeamStore((s) => s.loadTeams);

  useEffect(() => {
    loadMatches();
    loadTeams();
  }, [loadMatches, loadTeams]);

  if (GOOGLE_CLIENT_ID) {
    return (
      <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!}>
        {children}
      </GoogleOAuthProvider>
    );
  }
  return <>{children}</>;
}
