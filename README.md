# Full Stack Universe (`thefullstackuniverse.github.io`)

Official engineering portfolio, tutorial library, and creator growth hub for **Full Stack Universe** (`@fullstack.universe`) by **Adarsh Ranjan**.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Package Manager:** Yarn
- **Deployment:** GitHub Pages via GitHub Actions

## Project Structure

```text
src/
├── app/              # App shell and modal orchestration
├── components/
│   ├── layout/       # Navbar, Footer, Section container
│   └── ui/           # Button, Badge, BrandMark, DialogModal, SectionHeading
├── data/             # Typed content registry (channel, videos, tracks, projects, snippets)
├── features/         # Feature-sliced sections (hero, videos, tracks, projects, reels, growth)
├── hooks/            # Custom hooks (useGitHubRepos)
├── lib/              # Utilities (cn, YouTube URL helpers)
├── styles/           # Tailwind v4 theme tokens & base CSS
└── types/            # Domain TypeScript types
```

## Scripts

```sh
yarn install      # Install dependencies
yarn dev          # Start local dev server
yarn typecheck    # Run TypeScript check
yarn lint         # Run ESLint
yarn build        # Typecheck and build production bundle into dist/
yarn preview      # Preview production build locally
```

## Adding New Tutorials or Projects

- **Videos & Shorts:** Add entries to `src/data/videos.ts` using the YouTube video ID.
- **Learning Tracks:** Reference video IDs inside `src/data/tracks.ts`.
- **Open-Source Projects:** Update `src/data/projects.ts` (GitHub star/fork counts hydrate automatically from the GitHub public API with static fallback).
