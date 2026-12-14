# Book Verse

An independent literary publication connected to Life in Bloom through the `books.lifeinbloom.com` subdomain. Book Verse has four genre worlds—Romance, Mystery, Psyche (psychological thriller), and Fear (horror)—alongside the Reading Room and the Conservatory.

## Stack

- Next.js 15 / React 19 / TypeScript
- Tailwind CSS 4 and custom responsive CSS
- Framer Motion and Lucide
- Sanity Studio for editorial content
- Portable Text for article bodies
- React Three Fiber dependencies are included for later selective 3D work

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Connect Sanity

1. Create a separate Sanity project for Book Verse at https://www.sanity.io/manage. Keep it separate from the Life in Bloom Sanity project.
2. Copy the project ID into `NEXT_PUBLIC_SANITY_PROJECT_ID` in `.env.local`.
3. Set `NEXT_PUBLIC_SANITY_DATASET=production` (or the dataset you create).
4. Install dependencies with `npm install`, then run `npm run dev`.
5. Open http://localhost:3000/studio to manage authors and Book Verse articles.
6. Create a Book Verse Article, choose its content type and genre, add an excerpt and body, then publish it. It will appear in the Reading Room and its own `/articles/[slug]` page.

The Studio schema includes article types for reviews, recommendations, book dumps, reading diaries and personal essays. Book-specific fields include title, author, cover, rating and spoiler-free status.

## Environment variables

See `.env.example`. The Sanity project ID is intentionally not committed; credentials and project-specific values belong in local or deployment environment settings.

## Deployment

Deploy this repository as its own Vercel project. Configure the same Sanity environment variables in Vercel, then point `books.lifeinbloom.com` to that project. Book Verse does not depend on the Life in Bloom frontend or its content schemas.

## Current implementation status

- Homepage and interactive genre meadow
- Four genre destination pages
- Reading Room and Conservatory pages
- Sanity Studio route and editorial schemas
- Sanity-powered article archive and article route

Search, comments, reader accounts, and the advanced 3D library experience remain future milestones. Run a production build before deployment; the GitHub changes have not yet been build-verified.
