# arrivio-community

The Arrivio community platform — a React 19 + Vite 7 app for clubs, events, and member stories.

## Commands

```bash
npm install
npm run dev      # Vite dev server with HMR
npm run build    # Production build → dist/
npm run preview  # Preview the production build locally
npm run lint     # ESLint
npm run test     # Vitest (run once)
npm run test:ui  # Vitest watch UI
```

## Structure

```
src/
  App.jsx             # router + layouts
  main.jsx            # entry
  index.css           # Tailwind 4 + theme tokens
  assets/             # images bundled with the app
  components/         # shared UI (cards, navs, modals, hero, sphere carousel)
    ui/               # leaf primitives (buttons, dropdowns, stars)
  context/            # AuthContext, ThemeContext, LanguageContext
  data/               # static seed data (cities, clubs, events, posts, member intros)
  hooks/              # useCommunityEvents, useMemberIntros
  i18n/               # en.json / de.json
  pages/              # route-level pages (lazy-loaded in App.jsx)
  test/               # vitest setup
  utils/              # cn() + small helpers
public/               # favicon, anything served as-is
```

## Stack

Aligned with `arrivio-b2b`: react 19.2, vite 7.3, tailwindcss 4.2 (via `@tailwindcss/vite`), react-router-dom 7.13, framer-motion 12.35, lucide-react. Extras unique to community: `three` + `@react-three/fiber` + `@react-three/drei` (Hero globe), `lenis` (smooth scroll), `styled-components` (a few legacy components).

## Notes

- Auth is currently mocked in `context/AuthContext.jsx`. Wire to real Supabase before launch.
- The Hero `SphereCarousel` reads images from `src/assets/globe/*.jpg`; that folder is not yet populated.
- Per-route code-splitting via `React.lazy` + manual rollup chunks (react / three / motion / icons vendors).
