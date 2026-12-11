# Markham Waxers U18 AAA — Everett Dubeau #17 Game Day Hub

An interactive, static hockey dashboard built for **Elliot** and **Brian** to follow **Everett Dubeau (#17)** and the **Markham Waxers U18 AAA** (OMHA AAA 2026–2027 season).

## 1. Open in Google Antigravity IDE
1. Unzip `waxers-u18aaa-dashboard-antigravity.zip` to a folder on your computer.
2. Open **Google Antigravity IDE** and choose **File → Open Folder…**, then select `waxers-u18aaa-dashboard`.
3. Antigravity will automatically load `GEMINI.md` from the root folder as your always-on workspace rules (including your `AMAE` preference, Everett's `#17` jersey rule, the 3 themes, and the 5-hub layout).
4. Preview immediately by double-clicking `index.html` or starting a local preview server in Antigravity.

## 2. Publish as a Live Website (Free Static Hosting)

### Option A: Firebase Hosting (Recommended with Antigravity)
`firebase.json` is already included and configured.
1. Open the Antigravity agent chat and type:
   > `Publish my app to Firebase Hosting`
2. Or run in the terminal (requires Firebase CLI):
   ```bash
   firebase login
   firebase init hosting   # select an existing or new Firebase project, keep public directory as "."
   firebase deploy
   ```
3. Share your live `https://<your-project>.web.app` link with Brian — he can bookmark it or add it to his phone's home screen.

### Option B: GitHub Pages or Netlify
- **Netlify Drop:** Drag and drop the `waxers-u18aaa-dashboard` folder into [app.netlify.com/drop](https://app.netlify.com/drop) for an instant URL.
- **GitHub Pages:** Push this folder to a GitHub repo and enable **Settings → Pages → Deploy from branch (`main` / root)**.

### Optional: Wrap Inside Google Sites
Once hosted on Firebase, GitHub Pages, or Netlify, you can also display it inside a Google Site via **Pages → + → Full Page Embed** and pasting your live URL. Updating the code in Antigravity and re-deploying will automatically update the embedded Google Site too.

## 3. Updating Links Next Season
All 5 hubs and 10 URLs are stored cleanly in **`js/data.js`**. You can either edit that file directly or ask the Antigravity agent (e.g., *"Add a Playoff Schedule card to Hub 2 in js/data.js. AMAE"*).
