# AGENTS.md — Roomly Project Guidelines

> Instructions and architectural context for AI coding agents working in `e:\RoomMate`.

## 1. Project Overview & Domain Context

- **Product:** **Roomly Cambodia** — a frontend web application for university students and young professionals in Phnom Penh, Cambodia to find rooms, read independent-living guides, match with compatible roommates, and manage rental bookings.
- **Brand Name Rule (`Roomly`, NOT `RoomMate`):** The product and brand name is strictly **Roomly** (or **Roomly Cambodia**). Even though the repository folder path is `e:\RoomMate`, internal `LocalStorage` keys use the legacy `roommate_*_v1` prefix, and the lowercase English noun *roommate* refers to a person sharing housing (e.g., *Find Roommates*), **never** write `RoomMate` as the app/platform name in UI copy, mock data, headings, modals, or AI responses — always write **Roomly**.
- **No Backend Rule:** Do **not** create a backend server, database, or external auth API. All data lives in typed TypeScript mock modules (`src/data/`) and persists client-side via `window.localStorage` (`src/hooks/useLocalStorage.ts`, `src/hooks/useAuth.tsx`, `src/hooks/useExploreBookmarks.ts`, `src/hooks/useRoomComparison.ts`).
- **Cambodia Local Context:**
  - Districts: `Toul Kork`, `Boeung Keng Kang 1 (BKK1)`, `Boeung Keng Kang 3 (BKK3)`, `Tuol Tom Poung (Russian Market)`, `Sen Sok`, `Tonle Bassac`, `Chroy Changvar`, `Chamkarmon`
  - Pricing in USD (`$/mo`), EDC state electricity & water utility context, moto parking, and landmarks such as RUPP, IFL, ITC, Norton University, NUM, and Aeon Mall.

## 2. Tech Stack & Commands

- **Stack:** React 19, Vite 8, TypeScript 7 (`strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`), Tailwind CSS v4 (`@tailwindcss/vite`), React Router v7 (`BrowserRouter`), Lucide React, Leaflet + React-Leaflet (`OpenStreetMap`).
- **Commands:**
  - `npm run dev` — start local Vite dev server
  - `npm run build` — run `tsc -b && vite build` (must pass with 0 errors before finishing any change)
  - `npm run preview` — preview production `dist/` output

## 3. 80/20 Soft Neobrutalism Design System

Defined in `src/index.css` and `src/components/ui/`:

- **80% Clean Editorial Surfaces:**
  - Canvas background: `#F8F7F2`
  - Card/surface background: `#FFFFFF`
  - Subtle borders: `#E5E3DA`
  - Soft shadow: `0 2px 12px rgba(32, 32, 32, 0.04)`
  - Primary ink: `#202020`, secondary/muted text: `#737373`
- **20% Neobrutalist Accents** (for primary CTAs, active tabs, badges, featured cards, and the pop-up center nav button):
  - Accent Lime: `#B9E769`
  - Accent Blue: `#A8C7FA`
  - Highlight Yellow: `#FFD166`
  - Brutal border & offset shadows: `2px solid #242424` with `2px 2px 0px #242424`, `3px 3px 0px #242424`, or `4px 4px 0px #242424`
- **Typography:** Display headings use `Space Grotesk` (`font-display`); body and UI text use `Plus Jakarta Sans` (`font-sans`).
- **Shared UI Primitives (`src/components/ui/`):** Always reuse `Button`, `Card`, `Badge`, `Input`, `Avatar`, and `ModalDialog` (native `<dialog>`) instead of duplicating base control styles.

## 4. Layout, Navigation & Routing (`src/App.tsx`, `src/layouts/MainLayout.tsx`)

- **Shared Shell:** All authenticated routes live inside `<ProtectedRoute><MainLayout /></ProtectedRoute>`, which provides:
  - `Navbar` (`src/components/navigation/Navbar.tsx`) — top header + desktop 5-tab pill bar + Demo Snapshot & Account menu
  - `BottomNavBar` (`src/components/navigation/BottomNavBar.tsx`) — fixed bottom navigation bar on mobile/tablet (`< lg`)
  - Status banner, footer, and Demo Snapshot / Switch Persona modals
- **5 Primary Navigation Sections (`src/data/navigation.ts`):**
  1. `Find a Room` (`/find-room`)
  2. `Explore` (`/explore`)
  3. **`Find Roommates` (`/find-roommates`)** — intentionally centered and visually popped up above the bar (`-mt-7` squircle badge on mobile, elevated pill on desktop) to draw user attention
  4. `My Bookings` (`/my-bookings`) — shows active bookings count badge
  5. `Profile` (`/profile`)
- **Mobile Clearance:** `MainLayout` reserves bottom padding (`pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] lg:pb-0`) and `CompareTrayBar` sits above `BottomNavBar` on `< lg`. Keep any future floating bottom bars aware of `BottomNavBar`.

## 5. Feature Status & Modification Guardrails

Do **not** break or rebuild completed features when adding new sections:

- **Completed Features:**
  - **Authentication & Demo Personas:** `LoginPage.tsx`, `RegisterPage.tsx`, `src/components/auth/`, `src/hooks/useAuth.tsx`, `src/data/demoAccounts.ts` (Sophea Chan & Dara Sok).
  - **4-Step Lifestyle Questionnaire:** `QuestionnairePage.tsx`, `src/components/questionnaire/`, `src/data/questionnaireOptions.ts`.
  - **Find a Room:** `FindRoomPage.tsx`, `RoomDetailsPage.tsx`, `src/components/rooms/`, `src/data/rooms.ts` (list + OpenStreetMap view, filters, saved rooms, side-by-side comparison up to 3 rooms, and viewing/booking requests).
  - **Explore:** `Explore.tsx`, `ExplorePage.tsx`, `ArticleDetails.tsx`, `src/components/explore/`, `src/data/articles.ts` (16 multi-section guides across 6 categories, search, sorting, category filtering, TOC, related articles, and persistent bookmarks).
  - **Find Roommates:** `FindRoommates.tsx`, `FindRoommatesPage.tsx`, `RoommateDetails.tsx`, `src/components/roommates/` (`TopMatchSpotlight`, `RoommateCard`, `RoommateFiltersPanel`, `ContactRoommateModal`, `MyRoommatePreferencesSection`), `src/data/roommates.ts`, `src/utils/roommateCompatibility.ts`, `src/hooks/useRoommateMatches.ts` (orbital Top Match Spotlight, weighted compatibility scoring, filters/sorting, editable preferences, and 2-user mutual-match social media safety gate — no search bar).
  - **My Bookings:** `MyBookings.tsx`, `MyBookingsPage.tsx`, `src/components/bookings/`, `src/data/bookings.ts`, `src/data/payments.ts` (unified reservations + simulated payment tracking connected to `Find a Room` booking requests).
  - **Profile:** `Profile.tsx`, `ProfilePage.tsx`, `src/components/profile/` (profile overview, LocalStorage-compressed avatar upload & default portrait fallback, personal info editing, accommodation & roommate preference editors synced with `Find a Room` and `Find Roommates`, synced `Saved Rooms`, notification/language/password account settings, privacy controls, and simulated account deletion & logout confirmation).

## 6. LocalStorage Keys

- `roommate_accounts_v1` — registered & demo user accounts, bookings & payments (`useAuth.tsx`)
- `roommate_session_v1` — active login session (`useAuth.tsx`)
- `roommate_remember_v1` — remembered login email (`useAuth.tsx`)
- `roommate_questionnaire_drafts_v1` — 4-step questionnaire progress drafts (`QuestionnairePage.tsx`)
- `roommate_compare_ids_v1` — selected room IDs for comparison (`useRoomComparison.ts`)
- `roommate_explore_bookmarks_v1` — saved Explore article IDs (`useExploreBookmarks.ts`)
- `roommate_matches_v1` — 2-user mutual roommate match consent states (`useRoommateMatches.ts`)

## 7. Assets, Accessibility & Deployment

- **Images:** Store real photography locally under `public/images/{rooms,articles,avatars,lifestyle}/`. Never replace photographs with emojis, CSS gradients, or solid color blocks.
- **Accessibility:** Use native `<dialog>` (`ModalDialog`), `<label htmlFor>` on form inputs, `aria-pressed` on toggle buttons, sequential headings (`<h1>` -> `<h2>` -> `<h3>`), and `fetchPriority="high"` only on hero/LCP images.
- **Vercel Hosting (`vercel.json`):** Configured for Vite (`npm run build` -> `dist`) with an SPA catch-all rewrite (`"/(.*)" -> "/index.html"`) so React Router sub-routes work on refresh.
