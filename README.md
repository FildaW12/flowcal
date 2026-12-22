# FlowCal — Calm Student Calendar PWA

A lightweight, mobile-first, offline-capable Progressive Web App built for overwhelmed students to manage **School**, **Work**, and **Free** time cleanly—with zero external dependencies and local-first `localStorage` persistence.

## Features
- **Modes & Calm Filtering:** `All`, `School`, `Work`, `Free` with distinct mode colors and live status banners.
- **Anti-Overwhelm Calm Focus View:** One-tap `Calm` toggle focuses on Today's Flow, breathing gaps between classes, quick student templates, and upcoming exam/assignment deadlines.
- **Now / Next Mini-Widget:** Live progress bar for your active block, countdown for what's next, and upcoming deadline badges.
- **Smart Event Creation:**
  - Changing **Start Date** auto-syncs **End Date**.
  - Changing **Start Time** shifts **End Time** by your mode's configured interval (default 60 min).
  - **Save & +1** advances to the next time slot for fast weekly timetable entry.
- **Theme-Aware Custom Pickers:** Bubble date picker with quick pills (`Today`, `Tomorrow`, `+1 Week`) and alarm-style dual scroll wheels (`00–23` hr, `00–59` min).
- **Micro Focus Timer:** Built-in Pomodoro / current-event countdown ring with a gentle Web Audio chime.
- **Localization & Holidays:** `CZ`, `SK`, `GB`, `US`, `DE`, `ES`, `FR` with automatic `cs`/`en` language switching, dynamic Easter & public holidays, and namedays.
- **Data Portability:** `.ics` import (into any mode) & export, plus JSON backup/restore.
- **Phone Home-Screen Widget Studio:**
  - Live Small (2×2) & Medium (4×2) previews.
  - One-click **iOS Scriptable** widget generator + iCloud JSON snapshot export.
  - Dedicated compact `?widget=1` URL for Android Web Widget apps + PWA home-screen shortcuts.
  - Zero-code `.ics` export for native Apple/Google Calendar widgets.

## Running Locally
Serve the folder with any static file server (needed for Service Worker & PWA install):

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Deploying to GitHub Pages
Push `index.html`, `style.css`, `app.js`, `manifest.json`, and `sw.js` to a GitHub repository and enable **Settings → Pages**. Remember to bump `CACHE_NAME` in `sw.js` whenever you ship asset updates.
