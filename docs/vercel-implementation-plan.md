# Vercel Deployment — Implementation Plan

## Kontekst

- Framework: Next.js 14 App Router z `next-intl` (routing wielojęzyczny)
- Tryb danych: `USE_MOCK = true` — WordPress jeszcze nie istnieje; build nie wymaga działającego CMS
- Docelowa domena: `zombiepace.vercel.app` (własna domena w przyszłości)
- Repozytorium: GitHub

## Architektura CI/CD

```
push / PR
    │
    ▼
GitHub Actions (.github/workflows/ci.yml)
    ├── npm test       ← testy jednostkowe (Vitest)
    └── npm run lint   ← ESLint
         │
         ✓ pass → Vercel dostaje zielone światło → deploy
         ✗ fail → Vercel zablokowany (required status check)
```

Vercel **nie deployuje samodzielnie** — czeka na pozytywny wynik CI.
Dzięki temu na produkcję trafia tylko kod który przeszedł testy i lint.

---

## Co trzeba zrobić

### 1. Przygotowanie repozytorium

**Problem:** Vercel i GitHub Actions domyślnie operują na branchu `main`, a projekt jest na `master`.

**Rozwiązanie:** utwórz branch `main`, ustaw jako domyślny w GitHub, zmerguj `master` → `main`.

```bash
git checkout -b main
git push origin main
# w GitHub: Settings → Branches → Default branch → main
```

---

### 2. Weryfikacja builda lokalnie

Przed podłączeniem do Vercel upewnij się że `next build` przechodzi bez błędów:

```bash
npm run build
npm test
```

**Znane rzeczy do sprawdzenia przed buildem:**
- Footer w `app/[locale]/layout.tsx` używa surowych klas Tailwind (`text-orange-500`, `border-gray-200` etc.) zamiast tokenów z configa — nie blokuje builda, ale warto ujednolicić przy okazji
- Testy: `npm test` — 23/23 ✓

---

### 3. GitHub Actions — plik CI

Utwórz plik `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  ci:
    name: Test & Lint
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm test

      - name: Run lint
        run: npm run lint
```

**Co robi:**
- Triggeruje się przy każdym pushu na `main` i przy każdym pull requeście do `main`
- Instaluje zależności (`npm ci` — deterministyczna instalacja z lockfile)
- Uruchamia testy Vitest
- Uruchamia ESLint

---

### 4. Zmienne środowiskowe

Plik `.env.local` nie jest commitowany do repo. Vercel musi mieć zmienne ustawione ręcznie w panelu.

**Wymagane zmienne:**

| Zmienna | Wartość (teraz) | Uwagi |
|---|---|---|
| `NEXT_PUBLIC_WP_API_URL` | `https://cms.zombiepace.com/wp-json` | Placeholder — CMS jeszcze nie istnieje, ale zmienna jest wymagana przez kod |

Gdy WordPress będzie gotowy — zaktualizować tę wartość w panelu Vercel.

**Jak ustawić:**
`Project → Settings → Environment Variables → Add`
Ustawić dla środowisk: ✓ Production ✓ Preview ✓ Development

---

### 5. Konfiguracja next.config.ts

Plik już poprawnie skonfigurowany — `remotePatterns` zawiera:
- `picsum.photos` — obrazy mockowe (potrzebne teraz)
- `cms.zombiepace.com` — przyszły WordPress

Gdy WordPress będzie działał pod inną domeną — zaktualizować `hostname` w `next.config.ts`.

---

### 6. Podłączenie projektu do Vercel

1. Wejdź na vercel.com → **Add New Project**
2. Importuj repozytorium z GitHub
3. Framework preset: **Next.js** (auto-wykryty)
4. Root directory: `.` (domyślnie)
5. Build command: `npm run build` (domyślnie)
6. Dodaj zmienne środowiskowe (patrz punkt 4)
7. Kliknij **Deploy**

---

### 7. Blokada Vercel na wynik CI (required status check)

Po pierwszym udanym deployu — zablokuj możliwość deployu bez zielonego CI:

1. GitHub → repo → **Settings → Branches → Branch protection rules**
2. Dodaj regułę dla brancha `main`
3. Włącz **Require status checks to pass before merging**
4. Dodaj check: `Test & Lint` (nazwa joba z `ci.yml`)
5. Włącz **Require branches to be up to date before merging**

Vercel respektuje te reguły — nie zdeployuje kodu z czerwonym CI.

---

### 8. Co NIE jest potrzebne teraz

- `vercel.json` — Next.js jest auto-wykrywany, domyślna konfiguracja wystarczy
- `WP_SECRET_KEY` — potrzebny dopiero gdy WordPress będzie działał i będzie potrzebna ISR revalidation na żądanie
- Własna domena — można skonfigurować później w `Project → Settings → Domains`

---

## Kolejność kroków

```
1. npm run build && npm test     ← weryfikacja lokalna
2. git checkout -b main          ← przygotowanie brancha
3. Utwórz .github/workflows/ci.yml
4. git push origin main          ← push do GitHub (triggeruje pierwsze CI)
5. Vercel: import repo           ← podłączenie projektu
6. Vercel: env vars              ← ustawienie NEXT_PUBLIC_WP_API_URL
7. Vercel: Deploy                ← pierwszy deploy
8. GitHub: branch protection     ← blokada main na wynik CI
```

---

## Po uruchomieniu WordPressa

Gdy CMS będzie gotowy:

1. Zaktualizuj `NEXT_PUBLIC_WP_API_URL` w panelu Vercel na rzeczywisty URL
2. Ustaw `USE_MOCK = false` w `lib/wordpress/client.ts`
3. Zaktualizuj `hostname` w `next.config.ts` jeśli domena WP jest inna niż `cms.zombiepace.com`
4. Skonfiguruj ISR revalidation webhook w WordPress + `WP_SECRET_KEY` w Vercel
