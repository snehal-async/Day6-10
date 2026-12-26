# Day 6–10 — Next.js & Frontend Projects

A collection of modern web development projects built during **Days 6–10**, focused on clean UI/UX, responsive design, React/Next.js App Router architecture, and structured Git workflows.

---

## Projects

| Day | Project | Description | Tech Stack | Folder |
| --- | --- | --- | --- | --- |
| **Day 6** | **Roamly — Travel Discovery Platform** | Editorial-style travel discovery platform with shared layouts, dynamic routes, SSG, search & filtering, Server/Client Components, and validated contact form. | Next.js 16, React 19, JavaScript, Tailwind CSS v4, Lucide React | [`day6/`](./day6) |

---

## Running a Project Locally

Clone the repository and navigate into the project folder you want to run:

```bash
git clone https://github.com/snehal-async/Day6-10.git
cd Day6-10/day6
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Day 6 Highlights (`day6/`)

- **Routes**: `/`, `/destinations`, `/destinations/[id]`, `/categories`, `/guides`, `/about`, `/contact`
- **Destinations**: 12 curated destinations across 6 categories (*Mountains, Beaches, Historical Places, Adventure, Nature, Cities*)
- **Interactive Features**: Hero search, live directory search/filter/sort, guide category filtering, interactive `TravelPlannerCounter` (React state), and validated contact form
- **Quality Checks**: Clean `npm run lint` (0 errors, 0 warnings) and `npm run build` (20/20 static pages generated)

See [`day6/README.md`](./day6/README.md) for full documentation, project structure, and scripts.

---

## Repository Structure

```text
Day6-10/
├── day6/          # Roamly — Travel Discovery Platform (Next.js App Router)
├── .gitignore
└── README.md
```

---

## Author

- **Snehal Solanke** — [@snehal-async](https://github.com/snehal-async)
