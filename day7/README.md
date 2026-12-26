# Roamly — Travel Discovery Platform

**Roamly** is a responsive, editorial-style travel discovery platform built with **Next.js App Router**, **JavaScript**, **React**, **Tailwind CSS v4**, and **Lucide React**. Inspired by modern travel magazines and slow-travel journals, it combines warm minimalist aesthetics with proper Next.js architecture—shared layouts, dynamic routes, SSG, Server Components, and targeted Client Components.

---

## Key Features

- **Editorial Design System**: Warm off-white surfaces (`#F8F6F1`), deep forest green accents (`#1B3B2F`), charcoal typography (`#1E2320`), subtle terracotta highlights (`#B66747`), paired with `Fraunces` (serif headings) and `Plus Jakarta Sans` (body & UI) loaded via `next/font/google`.
- **Shared Persistent Layout**: Consistent `Navbar` and `Footer` across every route using `layout.js` and Next.js `<Link>`.
- **Full Route Coverage**:
  - `/` — Editorial homepage with full-bleed hero, search interface, featured destinations, 6 travel categories, trending destinations, travel inspiration section with interactive state counter, and featured guides.
  - `/destinations` — Directory of 12 curated destinations with live search, category filtering, sorting, and empty-state reset.
  - `/destinations/[id]` — Dynamic destination detail pages (pre-rendered via `generateStaticParams`) displaying hero imagery, overview, coordinates, best time to visit, recommended stay, popular attractions, travel tips, interactive planner counter, and related destinations.
  - `/destinations/[id]` (invalid ID) — Custom editorial `not-found.js` page.
  - `/categories` — Showcase of 6 travel categories (*Mountains, Beaches, Historical Places, Adventure, Nature, Cities*) with imagery, highlights, best seasons, and filtered destination links.
  - `/guides` — Featured editorial story plus filterable archive of destination guides, travel articles, and practical tips.
  - `/about` — Brand introduction, editorial philosophy, stats, mission, vision, and values.
  - `/contact` — Editorial contact details and client-side validated contact form (name, email, subject, message) with inline errors and confirmation feedback.
- **Server & Client Component Separation**:
  - **Server Components** render layouts, static pages, dynamic detail routes, metadata, and dummy-data queries.
  - **Client Components (`'use client'`)** are used only where browser state or interactivity is required:
    - `Navbar.js` — Scroll-aware header transition and mobile menu toggle.
    - `HeroSearch.js` — Hero destination & category search routing.
    - `DestinationExplorer.js` — Search, filter, and sort state.
    - `GuidesExplorer.js` — Guide format filter state.
    - `TravelPlannerCounter.js` — Interactive React state counter for trip days.
    - `ContactForm.js` — Controlled form state, validation, and confirmation UI.

---

## Tech Stack

| Technology | Purpose |
| --- | --- |
| **Next.js 16 (App Router)** | Routing, layouts, Server Components, SSG, metadata, image optimization |
| **React 19** | UI architecture and targeted client state |
| **JavaScript (ES2024+)** | Application logic (no TypeScript) |
| **Tailwind CSS v4** | Utility styling and custom editorial design tokens |
| **Lucide React** | Crisp, lightweight iconography |
| **ESLint** | Static analysis (`eslint-config-next/core-web-vitals`) |

---

## Project Structure

```text
day6/
├── public/
├── src/
│   ├── app/
│   │   ├── about/page.js
│   │   ├── categories/page.js
│   │   ├── contact/page.js
│   │   ├── destinations/
│   │   │   ├── [id]/
│   │   │   │   ├── not-found.js
│   │   │   │   └── page.js
│   │   │   └── page.js
│   │   ├── guides/page.js
│   │   ├── globals.css
│   │   ├── layout.js
│   │   ├── not-found.js
│   │   └── page.js
│   ├── components/
│   │   ├── BrandMark.js
│   │   ├── ContactForm.js
│   │   ├── DestinationCard.js
│   │   ├── DestinationExplorer.js
│   │   ├── Footer.js
│   │   ├── GuideCard.js
│   │   ├── GuidesExplorer.js
│   │   ├── HeroSearch.js
│   │   ├── Navbar.js
│   │   └── TravelPlannerCounter.js
│   └── data/
│       ├── categories.js
│       ├── destinations.js
│       └── guides.js
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
├── package.json
└── postcss.config.mjs
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Builds the production bundle and generates static routes |
| `npm start` | Starts the production server |
| `npm run lint` | Runs ESLint across the project |

---

## Learning Objectives Covered

- Next.js App Router file-based, nested, and dynamic routing (`[id]`)
- Shared root layouts (`layout.js`) and custom 404 pages (`not-found.js`)
- Static generation with `generateStaticParams` and dynamic `generateMetadata`
- Clean separation of Server Components and Client Components (`'use client'`)
- Responsive design with Tailwind CSS v4 custom theme tokens
- Client-side search, filtering, sorting, form validation, and interactive React state
- Feature-wise Git workflow with clear, conventional commit messages
