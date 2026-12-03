// Demo build (VITE_DEMO=1) — what runs on the GitHub Pages deployment.
//
// Pages can only serve static files, so there is no API: passkey sign-in, per-profile sync
// and the admin dashboard all need the Node backend and are simply not part of a demo build.
// The app therefore stays in guest mode (everything in localStorage) and boots with a seeded
// example history (demoSeed.js), so the charts, heatmap, streaks and "last time you lifted…"
// pre-fills have something to show instead of an empty shell.
//
// Only these three constants are shared with normal builds: Vite replaces VITE_DEMO at build
// time, so the demo-only UI folds away and the seed generator — imported dynamically — never
// lands in a self-hosted bundle.
//
// Personal build (VITE_PERSONAL=1): the same static, no-backend build for one person who hosts
// it on a plain static host such as Firebase Hosting. It starts empty (no example history), has
// no demo coach, and says "your data" instead of "demo". It implies DEMO for everything else.
export const PERSONAL = import.meta.env.VITE_PERSONAL === '1'
export const DEMO = import.meta.env.VITE_DEMO === '1' || PERSONAL
export const DEMO_SEEDED = 'gym_demo_seeded_v1'
export const REPO = 'https://gitlab.com/DuarteSantos8/opengym'
