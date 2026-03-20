# Architecture — Zombie Pace Blog

## Overview

Headless WordPress + Next.js 14 (App Router) blog.
WordPress is a pure CMS — it has no frontend. Next.js handles all rendering, routing and UX.
The blog also hosts standalone running mini-apps (calculators, tools) built as React components.

```
┌─────────────────────┐         REST API          ┌─────────────────────┐
│                     │ ◄───────────────────────► │                     │
│  WordPress (CMS)    │                           │  Next.js (Frontend) │
│                     │    JSON responses          │                     │
│  - Posts            │ ──────────────────────►   │  - Rendering        │
│  - Pages            │                           │  - Routing          │
│  - Tags/Categories  │                           │  - Mini-apps        │
│  - CPTs             │                           │  - Search UI        │
│                     │                           │                     │
└─────────────────────┘                           └─────────────────────┘
         │                                                   │
    WordPress                                           Vercel / CDN
    Hosting                                          (hosting TBD)
```

## Content Types in WordPress

### Standard
| Type | REST Endpoint | Notes |
|---|---|---|
| Posts | `/wp/v2/posts` | Główne wpisy biegowe |
| Pages | `/wp/v2/pages` | O mnie, Kontakt |
| Tags | `/wp/v2/tags` | Tematyczne tagi wpisów |
| Categories | `/wp/v2/categories` | Opcjonalnie |
| Media | `/wp/v2/media` | Obrazy, zdjęcia z biegów |

### Custom Post Types (CPT)
| Type | REST Endpoint | Notes |
|---|---|---|
| Race Results | `/wp/v2/race-results` | Wyniki startów: dystans, czas, tempo |
| Routes | `/wp/v2/routes` | Opisy tras biegowych |

CPTs rejestrowane przez `functions.php` lub dedykowany plugin z `show_in_rest: true`.

## Data Flow

### Static content (posts, pages, CPTs)
```
WordPress REST API
      │
      ▼
lib/wordpress/client.ts   ← jedyne miejsce wywołań fetch()
      │
      ▼
Server Component (app/...)
      │
      ├── przekazuje props do Client Components
      └── renderuje HTML po stronie serwera
```

### Dynamic / interactive content (search, filters)
```
User action (UI)
      │
      ▼
Redux Toolkit (store/slices/)
      │
      ▼
createAsyncThunk → lib/wordpress/client.ts → WordPress REST API
      │
      ▼
Client Component re-render
```

### Mini-apps (kalkulatory, narzędzia)
```
app/tools/[tool-name]/page.tsx   ← Server Component (shell, metadata)
      │
      ▼
components/tools/[ToolName]/     ← Client Component ("use client")
      │
      └── logika aplikacji działa w całości po stronie klienta
          (brak połączenia z WordPress dla mini-apps)
```

## Routing (App Router)

```
app/
├── page.tsx                        # Homepage — lista postów
├── post/
│   └── [slug]/
│       └── page.tsx                # Pojedynczy post
├── tag/
│   └── [slug]/
│       └── page.tsx                # Strona tagu
├── search/
│   └── page.tsx                    # Wyszukiwarka (?q=...)
├── about/
│   └── page.tsx                    # O mnie (WordPress Page)
├── contact/
│   └── page.tsx                    # Kontakt (WordPress Page)
├── race-results/
│   └── page.tsx                    # Lista wyników startów
├── routes/
│   └── page.tsx                    # Lista tras
└── tools/
    ├── page.tsx                    # Katalog mini-apps
    ├── pace-calculator/
    │   └── page.tsx                # Kalkulator tempa
    └── [tool-name]/
        └── page.tsx                # Kolejne narzędzia
```

## Rendering Strategy

| Widok | Strategia | Revalidate |
|---|---|---|
| Homepage (lista postów) | ISR | 3600s (1h) |
| Pojedynczy post | ISR | 3600s (1h) |
| Strona tagu | ISR | 3600s (1h) |
| O mnie / Kontakt | SSG (static) | `false` — rebuild on deploy |
| Wyniki startów | ISR | 3600s (1h) |
| Trasy | ISR | 3600s (1h) |
| Wyszukiwarka | SSR | brak cache — dynamiczne |
| Mini-apps (kalkulatory) | SSG (static) | `false` — brak danych z WP |

## WordPress API Client

Wszystkie wywołania REST API przechodzą przez `lib/wordpress/client.ts`.
Nigdy nie wywołuj `fetch()` bezpośrednio w komponentach ani stronach.

```
lib/wordpress/
├── client.ts        # Główny klient — funkcje fetchPosts(), fetchPost(), fetchPage() itd.
├── types.ts         # TypeScript typy dla odpowiedzi WP REST API
└── helpers.ts       # Transformacje danych (np. stripHtml, formatDate)
```

Przykładowa sygnatura funkcji w `client.ts`:
```ts
fetchPosts(params?: { tag?: string; search?: string; page?: number }): Promise<WPPost[]>
fetchPost(slug: string): Promise<WPPost>
fetchPage(slug: string): Promise<WPPage>
fetchRaceResults(): Promise<WPRaceResult[]>
fetchRoutes(): Promise<WPRoute[]>
```

## Images

> ⚠️ Decyzja do podjęcia: Next.js Image z domeną WP vs zewnętrzny CDN (Cloudinary)

Do czasu decyzji: używaj Next.js `<Image>` z domeną WordPress dodaną do `next.config.ts`:
```ts
images: {
  remotePatterns: [{ hostname: 'twoja-domena-wordpress.com' }]
}
```

Gdy decyzja zapadnie — zaktualizować tę sekcję i `CLAUDE.md`.

## Redux Toolkit — kiedy używać

**Używaj Redux dla:**
- Stanu wyszukiwarki (query, wyniki, loading/error)
- Filtrów na liście postów (aktywny tag, sortowanie)
- UI state wspólnego dla wielu komponentów (np. otwarty modal)

**Nie używaj Redux dla:**
- Danych fetchowanych w Server Components (posty, strony, CPTs)
- Lokalnego stanu pojedynczego komponentu (`useState` wystarczy)
- URL state (parametry wyszukiwania trzymaj w `searchParams`)

## Mini-apps (Running Tools)

Każde narzędzie to izolowany moduł w `components/tools/[ToolName]/`.
Narzędzia działają w całości po stronie klienta — brak zależności od WordPress.

Struktura narzędzia:
```
components/tools/PaceCalculator/
├── PaceCalculator.tsx    # Główny komponent ("use client")
├── useCalculator.ts      # Hook z logiką kalkulatora
├── types.ts              # Lokalne typy
└── index.ts              # Re-export
```

Każde narzędzie ma własną specyfikację w `specs/tools/`.

## Environment Variables

```bash
NEXT_PUBLIC_WP_API_URL=https://cms.zombiepace.com/wp-json   # URL WordPress REST API
WP_SECRET_KEY=...                                            # Opcjonalnie — do revalidacji ISR
```

## Open Decisions

| Decyzja | Status | Notatka |
|---|---|---|
| Hosting frontendu | ⏳ TBD | Vercel, Netlify lub VPS |
| Obsługa obrazów | ⏳ TBD | Next.js Image vs Cloudinary |
| Komentarze | ⏳ TBD | WP comments, Disqus lub brak |
| Analityka | ⏳ TBD | Plausible, GA4 lub brak |
