# Workspace Rules — Markham Waxers U18 AAA Dashboard (Everett Dubeau #17)

These rules are always active in Google Antigravity IDE for this project.

## Collaboration Rule: `AMAE`
- Whenever the user writes **`AMAE`** ("Ask Me Anything Else") in a prompt, you are explicitly authorized and expected to ask concise clarifying questions before or alongside execution whenever anything could improve accuracy, design, or alignment.

## Non-Negotiable Project Invariants
1. **Jersey Number:** Everett Dubeau is **#17** (NEVER #91).
2. **Primary Avatar Photo:** Always preserve `assets/everett-17.jpg` as the default header avatar for Everett Dubeau #17. Do not replace it with a generic icon unless requested.
3. **3-Way Theme Engine:** Always maintain the CSS custom-property theme system driven by `html[data-theme="..."]` in `css/styles.css` with `localStorage` persistence:
   - `high-contrast-light` (**DEFAULT startup theme**) — High-Contrast Tiles (Light)
   - `classic-sportsbar` — Classic Sports-Bar Grid
   - `sleek-arena` — Sleek Arena (Dark)
4. **30-Minute Auto-Refresh:** Keep the 30-minute countdown timer, manual refresh button, pause/resume toggle, and last-updated timestamp intact.
5. **Exact 5-Hub Information Architecture:** Do not move links between hubs unless explicitly instructed:
   - Hub 1: **Player Spotlight: Everett Dubeau #17** (Elite Prospects, NCSA)
   - Hub 2: **Markham Waxers Team Central** (Waxers Official Calendar)
   - Hub 3: **OMHA AAA League & Official Standings** (OMHA Regular Season Round 32803, OMHA Division Player Leaders)
   - Hub 4: **GameSheet Stats** (GameSheet Waxers Team Stats, GameSheet Division Standings, GameSheet Player Stats — Everett Dubeau)
   - Hub 5: **MyHockeyRankings (MHR) — Analytics** (Waxers MHR Team History, MHR 2026 U18 AAA Directory)

## Architecture & Coding Conventions
- Keep the site 100% static (HTML + CSS + Vanilla JS) with zero mandatory build step so it runs directly via `index.html` locally and deploys cleanly to Firebase Hosting, GitHub Pages, or Netlify.
- All link URLs, card metadata, and hub definitions live in `js/data.js` so seasonal updates only require editing one file.
- See `PROJECT_SPEC.md` for full URLs and handoff specifications.
