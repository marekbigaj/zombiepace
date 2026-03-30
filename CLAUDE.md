# Zombie Pace — Running Blog

Personal running blog. The author is an amateur runner who runs slow but ambitious.
Tone of the blog: humorous, self-deprecating, authentic.

## Project Overview

Headless WordPress blog with a Next.js frontend.
WordPress serves as CMS (content + media). Next.js handles rendering and UX.

For detailed architecture see: @docs/ARCHITECTURE.md
For feature specs see: @specs/

## Tech Stack

- **Frontend**: Next.js 14+ (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **State management**: Redux Toolkit
- **CMS**: WordPress (headless) via REST API
- **Hosting**: TBD

## Project Structure

```
/
├── app/                  # Next.js App Router pages
├── components/           # Reusable UI components
│   ├── ui/               # Primitive components (Button, Card, etc.)
│   └── features/         # Feature-specific components (PostCard, TagFilter, etc.)
├── store/                # Redux Toolkit (slices, store config)
├── lib/                  # Utilities, API clients, helpers
│   └── wordpress/        # WordPress REST API client and types
├── types/                # Global TypeScript types and interfaces
├── docs/                 # Architecture and convention docs
└── specs/                # Feature specs (Spec Driven Development)
```

## Architecture Rules

- Use **App Router** exclusively — no Pages Router
- Prefer **Server Components** by default; use Client Components only when necessary (interactivity, hooks, browser APIs)
- Mark Client Components explicitly with `"use client"` at the top
- Data fetching from WordPress REST API happens in Server Components or via Redux Toolkit async thunks
- **Redux Toolkit** is used for global client-side state (e.g. UI state, filters, user preferences)
- Do not use Redux for data that can live in Server Components or URL state

## WordPress REST API

- Base URL stored in `NEXT_PUBLIC_WP_API_URL` environment variable
- All API calls go through `lib/wordpress/client.ts` — never call fetch directly in components
- WordPress types live in `types/wordpress.ts`
- Use ISR (Incremental Static Regeneration) for post pages — `revalidate: 3600`
- Use `unstable_cache` for repeated API calls within a request

## TypeScript Rules

- Strict mode enabled — no `any`, no `@ts-ignore` without a comment explaining why
- All WordPress API responses must have explicit types
- Use `interface` for object shapes, `type` for unions and utility types
- Export types from `types/` directory, not inline in components

## Component Rules

- Functional components only — no class components
- One component per file
- Component file name = component name (PascalCase): `PostCard.tsx`
- Props interface defined above the component, named `[ComponentName]Props`
- Example:
  ```tsx
  interface PostCardProps {
    title: string;
    excerpt: string;
    slug: string;
  }

  export function PostCard({ title, excerpt, slug }: PostCardProps) {
    // ...
  }
  ```
- Use named exports, not default exports (exception: Next.js page files)

## Styling Rules

- Tailwind CSS utility classes only — no custom CSS files unless absolutely necessary
- No inline `style` props
- Use `cn()` utility (from `lib/utils.ts`) for conditional class merging
- Responsive design mobile-first: `sm:`, `md:`, `lg:` breakpoints
- **Always use design tokens from `tailwind.config.ts`** — never use raw Tailwind color classes like `gray-500`, `orange-500` etc. directly in components
  - Accent colors: `brand-accent`, `brand-accent-dark`, `brand-accent-light`, `brand-accent-muted`, `brand-accent-subtle`
  - Neutral colors: `neutral-bg`, `neutral-surface`, `neutral-fill`, `neutral-border`, `neutral-on-dark`, `neutral-subtle`, `neutral-muted`, `neutral-secondary`, `neutral-dark`, `neutral-darkest`
  - Exception: `text-white` and opacity modifiers (e.g. `bg-white/10`) on dark/accent backgrounds are allowed

## Redux Toolkit Rules

- One slice per feature domain (e.g. `postsSlice`, `filtersSlice`)
- Slices live in `store/slices/`
- Use `createAsyncThunk` for async operations
- Selectors defined in the same slice file, named `select[Something]`
- Store config in `store/index.ts`

## Spec Driven Development

- Every new feature starts with a spec file in `specs/features/`
- Spec file name: `FEATURE_[number]_[short-name].md` (e.g. `FEATURE_001_post-listing.md`)
- Spec contains: goal, user stories, acceptance criteria, components needed, API endpoints used
- Do not implement a feature without an approved spec
- See `specs/SPEC_TEMPLATE.md` for the template

## Testing

- **Framework**: Vitest (`npm test` — single run, `npm run test:watch` — watch mode)
- **Scope**: unit tests for pure functions in `lib/` — helpers, utilities, data transformations
- **No component tests** at this stage — components are primarily presentational and Server Components
- Test files colocated with source: `helpers.ts` → `helpers.test.ts`
- Use `describe` + `it` blocks; test one behavior per `it`
- Do not mock internal modules — test real implementations
- Run tests after any change to `lib/` files

## Git Conventions

- Branch naming: `feature/short-description`, `fix/short-description`, `chore/short-description`
- Commit messages in English, imperative mood: `Add PostCard component`, `Fix tag filter logic`
- Never commit directly to `main`

## What Claude Should NOT Do

- Do not use Pages Router
- Do not use default exports in components (except page files)
- Do not call WordPress API directly in components — always use `lib/wordpress/client.ts`
- Do not use `any` type
- Do not create custom CSS when Tailwind utility classes are sufficient
- Do not use Redux for data that belongs in Server Components
