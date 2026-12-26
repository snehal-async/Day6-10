# Day 7: Data Fetching & UI States — Rendering Decisions

This document explains how **Roamly (`day7/`)** handles server-side data fetching, client-side data fetching, caching, revalidation, loading states, empty states, error handling, and 404 handling in **Next.js 16 (App Router)**.

---

## Live API Note (REST Countries v3.1 Deprecation)

During live testing, `restcountries.com/v3.1/alpha/{code}` and `/v3.1/name/{name}` returned `countries.version_deprecated` (v5 now requires an API key). To keep Roamly **100% free, key-less, and powered by real live HTTP requests**, `src/lib/countries.js`:

- Fetches real country records (250 countries & territories) from the open-source upstream dataset behind REST Countries: `https://raw.githubusercontent.com/mledoze/countries/master/countries.json`
- Enriches population numbers from: `https://raw.githubusercontent.com/samayo/country-json/master/src/country-by-population.json`
- Uses live flag SVGs from `https://flagcdn.com/{cca2}.svg`
- Generates Google Maps links directly from each country's `[lat, lng]` coordinates
- Normalizes every object into the standard REST Countries v3.1 shape (`name`, `cca3`, `capital`, `region`, `subregion`, `population`, `flags`, `languages`, `currencies`, `maps`).

---

## 1. Server-Side Data Fetching

**What it means:**
Your data is fetched on the Next.js server *before* the HTML is sent to the browser. The browser receives ready-to-render content immediately, and the client never downloads unnecessary data-fetching libraries or exposes external API logic.

**Where it is implemented:**
- Utility: `src/lib/countries.js` (`getAllCountries()` and `getCountryByCode(code)`)
- Destinations listing: `src/app/destinations/page.js`
- Dynamic country details: `src/app/destinations/[id]/page.js`

```js
// src/app/destinations/page.js
export default async function DestinationsPage({ searchParams }) {
  const countries = await getAllCountries();
  const regions = getAvailableRegions(countries);
  return <CountryExplorer countries={countries} regions={regions} />;
}
```

---

## 2. Client-Side Data Fetching

**What it means:**
Data is fetched *in the browser* after the page loads, usually in response to user actions like typing or submitting a search form.

**Where it is implemented:**
- Component: `src/components/CountrySearch.jsx` (`"use client"`)
- Backend endpoint: `src/app/api/countries/search/route.js`

How it works:
1. User types a query (e.g., `Japan`, `Tokyo`, `ITA`) and submits the form, or selects a region pill.
2. React updates state with `useState`.
3. `useEffect` triggers `fetch('/api/countries/search?q=...')` using `AbortController` to cancel stale requests and prevent race conditions.
4. The UI transitions cleanly between **idle → loading → success / empty / error** states.
5. On failure, a **Retry** button lets the user re-run the request cleanly.

---

## 3. Why Server Components vs. Client Components?

| Feature | Component Type | Why |
| --- | --- | --- |
| Full country directory (`/destinations`) | **Server Component** | Renders fast HTML with SEO metadata, keeps API logic off the client, and benefits from Next.js server caching. |
| Country details (`/destinations/[id]`) | **Server Component** | Needs dynamic SEO metadata (`generateMetadata`), clean `notFound()` handling, and zero client waterfall. |
| Live search (`CountrySearch.jsx`) | **Client Component** | Needs `useState`, `useEffect`, form submission handlers, `AbortController`, and instant retry/loading feedback. |
| Filter & sort (`CountryExplorer.js`) | **Client Component** | Instant client-side filtering/sorting over the already-fetched server array without full page reloads. |
| Error boundary (`error.js`) | **Client Component** | Required by Next.js so the user can click **Try Again** (`reset()`) to recover inside the browser. |

---

## 4. Caching & Revalidation

**Inspected Next.js version:** `16.5.3` (default configuration — `cacheComponents` is **not** enabled in `next.config.mjs`).

**Supported caching strategy used:**
- In `src/lib/countries.js`, native `fetch` uses:
  ```js
  fetch(url, { next: { revalidate: 86400 } });
  ```
- In `src/app/destinations/page.js` and `src/app/destinations/[id]/page.js`, route segment revalidation matches the same window:
  ```js
  export const revalidate = 86400; // 24 hours
  ```

**How it behaves:**
- **Caching:** The first request fetches live JSON from the API and saves the response in the Next.js server cache. Subsequent requests reuse the cached response immediately instead of hitting the external server every time.
- **Revalidation:** Because country facts (capitals, flags, regions, languages) change rarely, the cache refreshes automatically in the background after **24 hours (86,400 seconds)** — giving fast page loads *and* fresh data without manual redeploys.

---

## 5. How `loading.js` Works

- File: `src/app/destinations/loading.js`
- Reusable skeleton: `src/components/CountryCardSkeleton.js`

When a user navigates to `/destinations`, Next.js automatically wraps the route in a React `<Suspense>` boundary and renders `loading.js` while the Server Component finishes fetching `getAllCountries()`. Our skeleton cards mirror the exact dimensions of `CountryCard` (`aspect-[16/10]` flag, title bar, capital/population rows, footer bar) to avoid layout shifts (CLS).

---

## 6. How `error.js` and `not-found.js` Work

- **Unexpected errors (`src/app/destinations/error.js`)**:
  A Client Component error boundary that catches runtime or fetch errors thrown by `getAllCountries()` (such as a network outage or HTTP 500). It displays a calm, user-friendly message, never leaks stack traces, logs details silently via `console.error`, and gives the user a **Try Again** button (`reset()`) plus a link back to `/destinations`.
- **Missing or invalid countries (`src/app/destinations/[id]/not-found.js`)**:
  When a user visits an invalid ID (like `/destinations/ZZZ` or `/destinations/invalid`), `getCountryByCode()` returns `null` and the page calls Next.js `notFound()`. Next.js returns an HTTP **404** status and renders the custom editorial `not-found.js` view explaining valid 3-letter ISO codes (`JPN`, `ITA`, `IND`).
