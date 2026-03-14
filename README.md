# CricScorer - Cricket Scoring Mobile App

A modern, responsive cricket scoring application built with Next.js. Score matches ball-by-ball with a clean, mobile-first interface.

## Features

- **User Authentication** - Login/Signup with email, Google login placeholder
- **Match Creation** - T20, ODI, Test, or Custom overs
- **Live Scoring** - Ball-by-ball scoring with runs (0-6), wickets, wides, no balls, byes, leg byes, run outs
- **Scoreboard** - Live score, overs, run rate, required run rate
- **Match Summary** - Winner, full scorecard, top batsman, top bowler, Man of the Match
- **Match History** - Filter by status and team
- **Statistics** - Batting and bowling stats across all matches
- **Team Management** - Create teams, add players with roles (batsman, bowler, all-rounder, wicket-keeper)
- **Live Sharing** - Share match link via Web Share API or copy to clipboard
- **Dark/Light Mode** - System preference or manual toggle
- **PWA Ready** - Add to home screen for app-like experience

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. For best experience, use Chrome DevTools device emulation or test on a real mobile device.

## Tech Stack

- **Next.js 14** - App Router, React Server Components
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling with cricket theme
- **Zustand** - State management with persistence
- **Lucide React** - Icons
- **date-fns** - Date formatting

## Project Structure

```
src/
├── app/              # Next.js App Router pages
├── components/       # Reusable UI components
├── store/            # Zustand stores (match, team, auth)
├── lib/              # Utilities
└── types/            # TypeScript definitions
```

## Google Sign-In

To enable Google authentication:
1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Create a project (or select existing)
3. Configure [OAuth consent screen](https://console.cloud.google.com/apis/credentials/consent) (external, add your email as test user for dev)
4. Create **OAuth 2.0 Client ID** (Web application)
5. Add **Authorized JavaScript origins**: `http://localhost:3000` (and your production URL)
6. Copy the Client ID and create `.env.local`:
   ```
   NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_client_id.apps.googleusercontent.com
   ```
7. Restart the dev server
