/* ==========================================================================
   Dashboard Configuration — Markham Waxers U18 AAA | Everett Dubeau #17
   Edit this file to add/update links for tournaments, playoffs, or new seasons.
   ========================================================================== */

window.DASHBOARD_CONFIG = {
  player: {
    name: "Everett Dubeau",
    number: "17",
    team: "Markham Waxers U18 AAA",
    league: "OMHA AAA • 2026–2027 Season",
    avatarPath: "assets/everett-17.jpg"
  },
  autoRefreshMinutes: 30,
  hubs: [
    {
      id: "player-spotlight",
      title: "Player Spotlight: Everett Dubeau #17",
      shortLabel: "Everett #17",
      icon: "fa-solid fa-star",
      cards: [
        {
          id: "elite-prospects",
          title: "Elite Prospects Profile",
          source: "EliteProspects",
          icon: "fa-solid fa-hockey-puck",
          url: "https://www.eliteprospects.com/player/1227459/everett-dubeau",
          description: "Career stats, team history, bio details, and official Elite Prospects scouting card for Everett Dubeau #17.",
          tags: ["Scouting & Bio", "Career Stats", "ID 1227459"]
        },
        {
          id: "ncsa-profile",
          title: "NCSA Athletic Recruiting Profile",
          source: "NCSA Sports",
          icon: "fa-solid fa-graduation-cap",
          url: "https://recruit-match.ncsasports.org/clientrms/athlete_profiles/13239977",
          description: "Recruiting profile, highlight video hub, academics, and coach outreach metrics on NCSA Recruit Match.",
          tags: ["Recruiting", "Video & Academics", "ID 13239977"]
        }
      ]
    },
    {
      id: "waxers-central",
      title: "Markham Waxers Team Central",
      shortLabel: "Waxers Team",
      icon: "fa-solid fa-shield-halved",
      cards: [
        {
          id: "waxers-calendar",
          title: "Waxers Official Team Calendar",
          source: "Waxers.com",
          icon: "fa-solid fa-calendar-days",
          url: "https://waxers.com/Teams/3100/Calendar/",
          description: "Official Markham Waxers U18 AAA schedule: game times, arenas, practice ice times, and tournament dates.",
          tags: ["Schedule", "Rinks & Ice Times", "Team 3100"]
        }
      ]
    },
    {
      id: "omha-league",
      title: "OMHA AAA League & Official Standings",
      shortLabel: "OMHA League",
      icon: "fa-solid fa-trophy",
      cards: [
        {
          id: "omha-regular-season",
          title: "OMHA AAA 2026–2027 U18 Regular Season",
          source: "OMHA-AAA.net",
          icon: "fa-solid fa-list-ol",
          url: "https://omha-aaa.net/Rounds/32803/2026-2027_U18_Regular_Season/",
          description: "Official OMHA AAA league round page with schedules, scores, and regular-season standings for Round 32803.",
          tags: ["Official League", "2026–27 Season", "Round 32803"]
        },
        {
          id: "omha-player-leaders",
          title: "OMHA Division Player Leaders",
          source: "GameSheet • OMHA",
          icon: "fa-solid fa-ranking-star",
          url: "https://gamesheetstats.com/seasons/15488/players?configuration%5Binfinite-scroll%5D=false&configuration%5Blogo%5D=false&filter%5Bstatus%5D=completed&filter%5Bdivision%5D=83562",
          description: "Completed-game scoring leaders, goals, assists, points, and PIM across OMHA U18 AAA Division 83562.",
          tags: ["Leaderboards", "Division 83562", "Completed Games"]
        }
      ]
    },
    {
      id: "gamesheet-stats",
      title: "GameSheet Stats",
      shortLabel: "GameSheet Stats",
      icon: "fa-solid fa-chart-column",
      cards: [
        {
          id: "gs-waxers-team",
          title: "GameSheet Waxers Team Stats",
          source: "GameSheet",
          icon: "fa-solid fa-users-line",
          url: "https://gamesheetstats.com/seasons/15488/teams/534039/team-stats?configuration%5Binfinite-scroll%5D=false&configuration%5Blogo%5D=false&filter%5Bstatus%5D=completed&filter%5Bdivision%5D=83562",
          description: "Markham Waxers roster production, power play/penalty kill splits, and team totals on GameSheet (Team 534039).",
          tags: ["Waxers Roster", "Team Totals", "Team 534039"]
        },
        {
          id: "gs-division-standings",
          title: "GameSheet Division Standings",
          source: "GameSheet",
          icon: "fa-solid fa-table-list",
          url: "https://gamesheetstats.com/seasons/15488/standings?configuration[infinite-scroll]=false&configuration[logo]=false&filter[status]=completed&filter[division]=83562",
          description: "Live completed-game division standings table with GP, W, L, T, PTS, GF, GA, and streak tracking.",
          tags: ["Standings", "Division 83562", "Live Boxscores"]
        },
        {
          id: "gs-everett-stats",
          title: "GameSheet Player Stats — Everett Dubeau #17",
          source: "GameSheet",
          icon: "fa-solid fa-user-check",
          url: "https://gamesheetstats.com/seasons/15488/players/8539375?configuration[infinite-scroll]=false&configuration[logo]=false&filter[status]=completed&filter[division]=83562&tab=stats",
          description: "Game-by-game official GameSheet scoring log and season totals for Everett Dubeau #17 (Player 8539375).",
          tags: ["Everett #17", "Game Logs", "Player 8539375"]
        }
      ]
    },
    {
      id: "mhr-analytics",
      title: "MyHockeyRankings (MHR) — Analytics",
      shortLabel: "MHR Rankings",
      icon: "fa-solid fa-chart-line",
      cards: [
        {
          id: "mhr-waxers-history",
          title: "Waxers MHR Team History, Rating Math & SOS",
          source: "MyHockeyRankings",
          icon: "fa-solid fa-calculator",
          url: "https://myhockeyrankings.com/team-info/4156/2026/games",
          description: "Full game-by-game results, Strength of Schedule (SOS), goal differential, and algorithmic rating breakdown.",
          tags: ["Rating Math", "SOS", "Team 4156"]
        },
        {
          id: "mhr-directory",
          title: "MHR 2026 U18 AAA National Directory",
          source: "MyHockeyRankings",
          icon: "fa-solid fa-globe",
          url: "https://myhockeyrankings.com/rank.php?y=2026&v=138&view=alphabetic",
          description: "Complete alphabetical U18 AAA team directory and rankings index (2026 season, Category v=138).",
          tags: ["Rankings Index", "Alphabetical", "2026 v=138"]
        }
      ]
    }
  ]
};
