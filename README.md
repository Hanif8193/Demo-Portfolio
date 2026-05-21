# Hanif Memon — Portfolio

A modern single-page portfolio website built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **shadcn/ui**.

## Features

- Glassmorphism card design with smooth hover animations
- Dark / Light mode toggle (defaults to dark)
- Framer Motion scroll animations and floating background orbs
- Responsive layout — mobile-first
- Full SEO metadata (Open Graph, Twitter Card)
- Three project tiers: Beginner → Intermediate → Advanced
- Each card has GitHub, Live Demo, and YouTube links opening in new tabs
- Static export — zero runtime dependencies, deploys anywhere

## Tech Stack

| Layer | Library |
|-------|---------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Components | shadcn/ui (base-ui) |
| Animations | Framer Motion |
| Icons | lucide-react + custom brand SVGs |
| Theming | next-themes |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── globals.css        # Tailwind v4 + glassmorphism utilities
│   ├── layout.tsx         # Root layout with SEO metadata
│   └── page.tsx           # Home page
├── components/
│   ├── icons/
│   │   └── BrandIcons.tsx # GitHub / LinkedIn / YouTube SVG icons
│   ├── Footer.tsx
│   ├── HeroSection.tsx
│   ├── Navbar.tsx
│   ├── ProjectCard.tsx
│   ├── ProjectsSection.tsx
│   ├── SectionTitle.tsx
│   └── ThemeToggle.tsx
├── data/
│   └── projects.ts        # All project data (single source of truth)
├── lib/
│   └── utils.ts           # shadcn cn() helper
└── providers/
    └── ThemeProvider.tsx  # next-themes wrapper
```

## Deployment

### Vercel (Recommended)

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import the repository.
3. Leave all settings as defaults — Vercel auto-detects Next.js.
4. Click **Deploy**.

Every push to `main` will trigger an automatic re-deployment.

### Manual Build

```bash
# Create optimised production build
npm run build

# Preview the production build locally
npm run start
```

### GitHub Pages / Static Export

Add `output: 'export'` to `next.config.ts` to generate a fully static site:

```ts
// next.config.ts
const nextConfig: NextConfig = {
  output: 'export',
};
```

Run `npm run build` — the output lands in the `out/` directory.

## Updating Projects

All project data lives in `src/data/projects.ts`. Edit that file to add, remove, or update projects. No other files need to change.

## License

MIT
