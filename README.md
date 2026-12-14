# RoomMate Cambodia

**RoomMate** is a student and young professional housing discovery, independent-living guide, and roommate-matching web application tailored for Phnom Penh, Cambodia.

Built with **React 19**, **Vite**, **TypeScript**, and **Tailwind CSS v4** following an **80/20 Soft Neobrutalism** design system — combining clean warm editorial surfaces (`#F8F7F2`, `#FFFFFF`) with high-contrast borders (`#242424`) and energetic accents (`#B9E769`, `#A8C7FA`, `#FFD166`).

## Features

- **Authentication & Demo Personas:** Instant one-click **Continue as Demo User** login (*Sophea Chan* — RUPP CS Student; *Dara Sok* — Junior Product Designer), account registration, password reset modal, and persona switching persisted in `LocalStorage`.
- **4-Step Lifestyle Questionnaire:** Captures preferred Phnom Penh districts, monthly USD budget, room styles, facilities, sleep/study schedule, and roommate expectations.
- **Find a Room & Interactive Map:** Filterable Phnom Penh listings (`rooms.ts`), interactive **OpenStreetMap** (`react-leaflet`) price-pin view, saved favorites, side-by-side comparison modal (up to 3 rooms), and full Room Details pages with booking/viewing requests.
- **Explore Guides & Articles:** 16 practical guides across 6 categories (*Living Alone*, *Financial Management*, *Daily Life Skills*, *Safety Tips*, *Living with Roommates*, *Home Decoration*) with search, category filtering, `Newest` / `Most Popular` sorting, sticky Table of Contents, and persistent `LocalStorage` bookmarks.
- **Responsive Navigation:** Desktop top bar and mobile/tablet bottom navigation bar featuring an elevated center **Find Roommates** callout.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Deployment

[vercel.json](./vercel.json) is pre-configured for **Vercel** (`vite` framework, `dist` output directory, and SPA rewrite rules for React Router).

## For AI Coding Assistants

See [AGENTS.md](./AGENTS.md) for architecture conventions, design tokens, LocalStorage keys, and modification guardrails.
