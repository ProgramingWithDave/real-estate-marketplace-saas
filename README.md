# Plaza Real Estate — Full-Stack Real Estate Marketplace SaaS

A production-style real estate marketplace built to demonstrate modern full-stack engineering: multi-role authentication, subscription monetization, headless CMS, geospatial search, and a complete agent dashboard — all on the Next.js App Router.

> **Portfolio project** showcasing end-to-end SaaS architecture, not a tutorial clone.

---

## Highlights

| Area | What it demonstrates |
|------|---------------------|
| **Architecture** | Next.js 16 App Router, React Server Components, Server Actions, route groups |
| **Auth & billing** | Clerk authentication, role-based access, subscription gating via Clerk Billing |
| **Content** | Sanity CMS with embedded Studio, GROQ queries, live content updates |
| **Maps & geo** | Mapbox GL, address autocomplete, interactive location picker |
| **Forms & validation** | React Hook Form + Zod, image upload to Sanity assets |
| **UI/UX** | shadcn/ui, Radix primitives, Tailwind CSS 4, dark mode, accessible patterns |
| **Performance** | React Compiler, parallel server fetches, dynamic map imports, Sanity CDN |

---

## Features

### For home buyers
- Browse and search properties with advanced filters (price, beds, baths, sqft, amenities, and more)
- Grid and map views powered by Mapbox
- Property detail pages with image galleries, agent contact, and sharing
- Save favorite listings (authenticated)
- User onboarding flow synced across Clerk and Sanity

### For real estate agents (paid tier)
- **Agent subscription** via Clerk Billing (`agent` plan)
- Full dashboard: listings CRUD, lead inbox, status management, profile
- Create listings with drag-and-drop images, address autocomplete, and map-based geolocation
- Lead pipeline with status tracking
- Public agent profiles linked to listings

### Platform & content
- Embedded **Sanity Studio** at `/studio` for content management
- Real-time content via Sanity Live (`sanityFetch` + `SanityLive`)
- Seed scripts for demo properties, agents, and leads
- SEO metadata, Open Graph, and semantic HTML

---

## Tech Stack

**Frontend**
- [Next.js 16](https://nextjs.org) · [React 19](https://react.dev) · TypeScript
- [Tailwind CSS 4](https://tailwindcss.com) · [shadcn/ui](https://ui.shadcn.com) · Radix UI
- [React Hook Form](https://react-hook-form.com) · [Zod](https://zod.dev) · [Lucide](https://lucide.dev)

**Backend & data**
- [Sanity](https://www.sanity.io) (headless CMS, GROQ, image CDN, typegen)
- [Clerk](https://clerk.com) (auth, user metadata, subscriptions & billing)
- Next.js Server Actions for mutations with server-side auth checks

**Maps**
- [Mapbox GL](https://www.mapbox.com) · [react-map-gl](https://visgl.github.io/react-map-gl/) · Mapbox Geocoding SDK

**Tooling**
- [Biome](https://biomejs.dev) (lint & format) · React Compiler · Sanity TypeGen

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Next.js App Router                        │
├─────────────────┬───────────────────────┬───────────────────────┤
│   (main)        │     (dashboard)       │      /studio          │
│ Public marketplace│ Agent SaaS dashboard │  Sanity Studio        │
│ Properties, search│ Listings, leads,     │  Content editing      │
│ Saved, pricing  │ billing, onboarding  │                       │
└────────┬────────┴──────────┬───────────┴───────────┬───────────┘
         │                     │                       │
         ▼                     ▼                       ▼
   Clerk Middleware      Server Actions           Sanity API
   (auth, plans,         (properties, leads,       (GROQ + Live
    onboarding gates)     users, agents)           content API)
         │                     │                       │
         └─────────────────────┴───────────────────────┘
                               │
                    Sanity Dataset (properties,
                    agents, leads, users, amenities)
```

**Access control flow** (middleware):
1. Public routes — no auth required
2. Protected routes — Clerk session required
3. Onboarding — redirects until `onboardingComplete` metadata is set
4. Agent dashboard — requires active `agent` subscription + agent onboarding

---

## Project Structure

```
app/
├── (main)/          # Public marketplace (home, properties, pricing, saved)
├── (dashboard)/     # Agent dashboard (listings, leads, billing, profile)
└── studio/          # Embedded Sanity Studio

actions/             # Server Actions (properties, leads, users, agents)
components/          # UI, forms, maps, property cards, dashboard widgets
lib/sanity/          # GROQ queries
sanity/              # Schema types, client, live config
scripts/seed/        # Demo data seeding
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- Accounts: [Clerk](https://clerk.com), [Sanity](https://www.sanity.io), [Mapbox](https://account.mapbox.com)

### 1. Clone and install

```bash
git clone https://github.com/YOUR_USERNAME/real-estate-marketplace-saas.git
cd real-estate-marketplace-saas
npm install
```

### 2. Environment variables

Create `.env.local` in the project root:

```bash
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Sanity
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-02-14
SANITY_API_TOKEN=          # Editor token for writes & seed scripts

# Mapbox
NEXT_PUBLIC_MAPBOX_TOKEN=
```

### 3. Configure Clerk

1. Create a Clerk application and add the keys above.
2. Set up an **Agent** subscription plan in Clerk Billing (plan key: `agent`).
3. Enable sign-in/sign-up URLs matching your local or deployed domain.

### 4. Configure Sanity

1. Create a Sanity project and add project ID + dataset.
2. Generate a token with **Editor** permissions for `SANITY_API_TOKEN`.
3. Deploy the schema (runs automatically with `npm run dev` via Sanity CLI).

### 5. Seed demo data (optional)

```bash
npx tsx scripts/seed/seed.ts
npx tsx scripts/seed/seed-agent-listings.ts
npx tsx scripts/seed/seed-agent-leads.ts
```

### 6. Run locally

```bash
npm run dev
```

| URL | Description |
|-----|-------------|
| [http://localhost:3000](http://localhost:3000) | Marketplace |
| [http://localhost:3000/studio](http://localhost:3000/studio) | Sanity Studio |
| [http://localhost:3000/dashboard](http://localhost:3000/dashboard) | Agent dashboard (requires subscription) |

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Lint with Biome |
| `npm run format` | Format with Biome |
| `npm run typegen` | Regenerate Sanity TypeScript types |

---

## Technical Decisions

**Why Server Actions over REST routes?**  
Mutations (create listing, submit lead, update status) colocate with React components, stay type-safe end-to-end, and enforce auth inside each action — matching Next.js security guidance.

**Why Sanity over a SQL database?**  
Structured content (properties, agents, leads) benefits from a flexible schema, built-in image pipeline, embedded Studio for non-developers, and live preview — typical for marketplace/catalog products.

**Why Clerk Billing?**  
Subscription gating (`has({ plan: "agent" })`) in middleware demonstrates a real SaaS monetization path without custom Stripe webhook infrastructure in this portfolio scope.

**Why parallel fetches on the dashboard?**  
Independent Sanity queries run via `Promise.all` to avoid request waterfalls — a deliberate performance pattern for server-rendered dashboards.

---

## What This Project Shows Employers & Investors

- **Product thinking** — Two-sided marketplace (buyers + paying agents), onboarding funnels, and subscription tiers
- **Security** — Middleware route protection, server-side auth in actions, ownership checks on mutations
- **Scalable patterns** — Headless CMS, composable UI, typed data layer, environment-based configuration
- **Polish** — Accessible forms, loading states, toast feedback, responsive layout, map/list dual views
- **DevOps readiness** — Linting, type generation, seed scripts, production image config for Sanity CDN

---

## Deployment

Optimized for [Vercel](https://vercel.com):

1. Push to GitHub and import the repository in Vercel.
2. Add all environment variables from `.env.local`.
3. Configure Clerk production URLs and Sanity CORS origins for your domain.

---

## Author

Built by **Programming with Dave** as a portfolio piece demonstrating full-stack SaaS development with the modern React/Next.js ecosystem.

---

## License

This project is available for review as a portfolio demonstration. Contact the author for licensing inquiries.
