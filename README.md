# JAPAN 2027 — Editorial Field Guide (8 Travelers)

An interactive, magazine-style React web app for our group of 8 travelers exploring Japan west-to-east from **Thu, May 6 – Sun, May 23, 2027** (17 nights together; Bucharest group arriving Wed, May 5; Zurich group arriving Thu, May 6; both departing Tokyo Narita NRT on Sun, May 23).

## Highlights

- **Full-Screen 6-Stop Showcase (`100vh`)**: Interactive accordion panels on desktop and full-bleed cinematic cards on mobile across Fukuoka, Hiroshima & Miyajima, Osaka + Himeji, Kyoto + Nara, Mt. Fuji Area, and Tokyo.
- **Signature Framer Motion Layout Transition**: Clicking any destination smoothly expands its photography into a full-screen hero header while all 6 city titles dock upward into a sticky glassmorphic navbar.
- **Rich Activity Catalog (130 Curated Ideas)**: Core itinerary highlights, alternative/bonus side quests, May 2027 event anchors (Aoi Matsuri on May 15 & May Grand Sumo Tournament May 9–23), and Group-of-8 practical tips.
- **Mt. Fuji Comparison Switcher**: Side-by-side interactive comparison and activity filter for **Hakone** vs. **Fujikawaguchiko**.
- **Everywhere in Japan**: 12 universal Japanese experiences (ryokan tatami/futon, onsen & tattoo-friendly private baths, karaoke, izakayas, konbini/depachika, goshuincho stamps, NPB baseball, takkyubin luggage forwarding, and more).
- **My Must-Do Shortlist**: LocalStorage-backed personal picks across all stops with one-click **"Copy My Votes for Group Chat / Sheet"** export.
- **Full-Screen Photo Lightbox**: Click any destination hero or activity card image to inspect it full-screen.

## Tech Stack

- Vite + React + TypeScript
- Tailwind CSS v4
- Framer Motion (`LayoutGroup`, `layoutId`, `AnimatePresence`)
- React Router (`HashRouter` for zero-404 GitHub Pages routing)
- Lucide React

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages

This project is pre-configured for GitHub Pages with `base: './'` in `vite.config.ts`, `HashRouter` routing, and an automated workflow in `.github/workflows/deploy.yml`.

1. Push this directory to a GitHub repository with a `main` branch.
2. In your GitHub repo, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Every push to `main` automatically builds `dist/` and deploys it to GitHub Pages.
