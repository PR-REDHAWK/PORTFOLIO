# Priyanshu Panwar — Portfolio

An interactive gallery-style developer portfolio built with Next.js, React, TypeScript, and Tailwind CSS v4. Designed as a continuous six-chapter exhibition, it pairs classical paintings with responsive typography, scroll-synchronized backdrops, and engineering case-study monographs.

## Exhibition Overview

The home experience is organized into six narrative chapters (`src/app/page.tsx` and `src/data/exhibition.ts`), with a persistent crossfading backdrop (`GalleryBackdrop`) and chapter rail (`ExhibitionRail`):

| Chapter | Section | Focus | Backdrop Painting |
| --- | --- | --- | --- |
| 01 | The Beginning (`#beginning`) | Introduction | *The Voyage of Life: Childhood* — Thomas Cole (1842) |
| 02 | The Explorer (`#explorer`) | About & Background | *Wanderer Above the Sea of Fog* — Caspar David Friedrich (c. 1818) |
| 03 | The Workshop (`#workshop`) | Technical Stack | *Galleria Nazionale di Parma* — Musei di Parma |
| 04 | The Discovery (`#discovery`) | Featured Projects | *Disputation of the Holy Sacrament* — Raphael (1509-1510) |
| 05 | The Academy (`#academy`) | Competitive Programming & Hackathons | *The School of Athens* — Raphael (1509-1511) |
| 06 | Beyond the Horizon (`#horizon`) | Contact & Resume | *The Starry Night* — Vincent van Gogh (1889) |

## Engineering Case Studies

Each featured project links to a dedicated monograph page at `/projects/[slug]` (`src/app/projects/[slug]/page.tsx`):

- **SentinelAI** (`/projects/sentinel-ai`): Autonomous operational AI platform for e-commerce reliability, multi-service telemetry normalization, causal DAG root-cause analysis, and human-in-the-loop remediation.
- **SecurePlay** (`/projects/secureplay`): AI-powered parental protection layer for gaming microtransactions combining client-side facial age estimation, behavioral risk scoring, and OTP approval workflows.
- **Monsoon** (`/projects/monsoon`): End-to-end probabilistic monsoon forecasting and agro-advisory platform built for Smart India Hackathon 2026 using calibrated XGBoost models and FastAPI.

## Tech Stack

- **Framework**: Next.js 16 (`cacheComponents`, `partialPrefetching`, Turbopack)
- **Library**: React 19, TypeScript 5
- **Styling**: Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Typography**: `Cormorant Garamond`, `Geist`, and `Geist Mono` via `next/font/google`
- **Linting & Typechecking**: ESLint 9 (`eslint-config-next`) and `tsc --noEmit`

## Project Structure

```text
.
├── public/
│   ├── images/                  # Project dashboard screenshots
│   ├── paintings/               # Chapter backdrop paintings
│   └── Priyanshu_Panwar_Resume.pdf
├── src/
│   ├── app/
│   │   ├── globals.css          # Theme tokens and global styles
│   │   ├── layout.tsx           # Root layout, fonts, and metadata
│   │   ├── page.tsx             # Six-chapter exhibition landing page
│   │   └── projects/[slug]/     # Dynamic project case study pages
│   ├── components/
│   │   ├── contact/             # Contact section and interactive form
│   │   ├── exhibition/          # Chapter sections, backdrop, and rail navigation
│   │   ├── intro/               # Opening hero visuals
│   │   ├── layout/              # Header and footer
│   │   ├── projects/            # Project cards and media placeholders
│   │   ├── sections/            # Content sections (about, achievements, projects)
│   │   ├── skills/              # Technical stack icons
│   │   └── ui/                  # Scroll reveal and UI primitives
│   └── data/
│       ├── achievements.ts      # Competitive programming and hackathon records
│       ├── exhibition.ts        # Chapter metadata, paintings, and color palettes
│       ├── projects.ts          # Project architectures, metrics, and challenges
│       ├── site.ts              # Profile, navigation, education, and social links
│       └── skills.ts            # Categorized technical inventory
├── next.config.ts
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm (or your preferred Node package manager)

### Installation

```bash
npm install
```

### Development

Start the local development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the production bundle
- `npm run start` — Serve the production build
- `npm run lint` — Run ESLint across the codebase
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)

## Content Configuration

Portfolio content is separated from presentation inside `src/data/`:

- `src/data/site.ts` — Personal profile, navigation items, education, and contact links
- `src/data/exhibition.ts` — Chapter sequence, painting assets, and scrim palettes
- `src/data/projects.ts` — Project case studies, system architectures, and evaluation metrics
- `src/data/skills.ts` — Skill categories and currently explored topics
- `src/data/achievements.ts` — Competitive programming profiles and hackathon milestones
