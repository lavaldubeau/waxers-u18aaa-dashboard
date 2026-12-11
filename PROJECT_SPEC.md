# Project Specification — Everett Dubeau #17 & Markham Waxers U18 AAA Dashboard

## Overview
A responsive, static HTML/CSS/JS hockey dashboard built for **Elliot** and his dad **Brian** ("Brian's Game Day Hub") to track **Everett Dubeau (#17)** and the **Markham Waxers U18 AAA (OMHA AAA 2026–2027 season)**.

Designed to be edited and expanded over time in **Google Antigravity IDE** and published as a live static web app (Firebase Hosting, GitHub Pages, or Netlify), with optional embedding into Google Sites via Full Page Embed.

## Project File Structure
```
waxers-u18aaa-dashboard/
├── index.html          # Main application markup
├── css/
│   └── styles.css      # 3-way CSS variable theme engine + responsive grid layout
├── js/
│   ├── data.js         # All 5 hubs & 10 priority links (single source of truth)
│   └── app.js          # Theme engine, 30-min refresh, search/filters, notepad, preview modal
├── assets/
│   └── everett-17.jpg  # Everett Dubeau #17 Markham Waxers jersey photo
├── GEMINI.md           # Always-on Antigravity IDE workspace rules (includes AMAE rule)
├── PROJECT_SPEC.md     # This specification & portable prompt
├── firebase.json       # Static Firebase Hosting deployment config
└── README.md           # Setup & deployment guide
```

## Exact 5 Hubs & 10 Priority URLs

### Hub 1: Player Spotlight: Everett Dubeau #17
1. **Elite Prospects Profile**
   `https://www.eliteprospects.com/player/1227459/everett-dubeau`
2. **NCSA Athletic Recruiting Profile**
   `https://recruit-match.ncsasports.org/clientrms/athlete_profiles/13239977`

### Hub 2: Markham Waxers Team Central
3. **Waxers Official Team Calendar**
   `https://waxers.com/Teams/3100/Calendar/`

### Hub 3: OMHA AAA League & Official Standings
4. **OMHA AAA 2026–2027 U18 Regular Season (Round 32803)**
   `https://omha-aaa.net/Rounds/32803/2026-2027_U18_Regular_Season/`
5. **OMHA Division Player Leaders**
   `https://gamesheetstats.com/seasons/15488/players?configuration%5Binfinite-scroll%5D=false&configuration%5Blogo%5D=false&filter%5Bstatus%5D=completed&filter%5Bdivision%5D=83562`

### Hub 4: GameSheet Stats
6. **GameSheet Waxers Team Stats (Team 534039)**
   `https://gamesheetstats.com/seasons/15488/teams/534039/team-stats?configuration%5Binfinite-scroll%5D=false&configuration%5Blogo%5D=false&filter%5Bstatus%5D=completed&filter%5Bdivision%5D=83562`
7. **GameSheet Division Standings (Division 83562)**
   `https://gamesheetstats.com/seasons/15488/standings?configuration[infinite-scroll]=false&configuration[logo]=false&filter[status]=completed&filter[division]=83562`
8. **GameSheet Player Stats — Everett Dubeau #17 (Player 8539375)**
   `https://gamesheetstats.com/seasons/15488/players/8539375?configuration[infinite-scroll]=false&configuration[logo]=false&filter[status]=completed&filter[division]=83562&tab=stats`

### Hub 5: MyHockeyRankings (MHR) — Analytics
9. **Waxers MHR Team History, Rating Math & SOS (Team 4156)**
   `https://myhockeyrankings.com/team-info/4156/2026/games`
10. **MHR 2026 U18 AAA National Directory (v=138)**
    `https://myhockeyrankings.com/rank.php?y=2026&v=138&view=alphabetic`

## Key Features
- **3-Way CSS Variable Theme Switcher** (`data-theme` on `<html>`, saved to `localStorage`):
  - `high-contrast-light` (Default Startup Theme)
  - `classic-sportsbar`
  - `sleek-arena`
- **30-Minute Auto-Refresh Engine**: Countdown clock, manual refresh button with card pulse, pause/resume toggle, and timestamp.
- **Interactive Utilities**: Live clock, scrolling ticker, instant search bar, 5-hub category filter pills, Fast Jump dropdown, Open All Game Day Tabs launcher, Brian's Game Day Notepad (`localStorage`), iframe preview modal with pop-out fallback, copy-URL buttons, and local photo uploader for Everett's avatar.

## Collaboration Preference (`AMAE`)
Whenever the user includes **AMAE** ("Ask Me Anything Else"), ask concise clarifying questions to confirm details before or alongside making changes.
