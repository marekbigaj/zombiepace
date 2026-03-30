# FEATURE_003 — Vercel Integration

## Status
> `draft`

## Cel
Wdrożenie frontendu Next.js na platformę Vercel z pełnym pipeline'm CI/CD. GitHub Actions uruchamia testy i lint przed każdym deployem — na produkcję trafia tylko kod który przeszedł CI. Vercel obsługuje preview deployments dla pull requestów i auto-deploy na `main`.

## User Stories
- Jako **autor** chcę **aby blog był dostępny publicznie pod adresem URL**, żeby **czytelnicy mogli go odwiedzać**
- Jako **autor** chcę **aby każdy push na `main` automatycznie wdrażał zmiany po przejściu testów**, żeby **nie musieć ręcznie deployować i mieć pewność że produkcja jest stabilna**
- Jako **autor** chcę **aby pull requesty generowały preview URL**, żeby **móc sprawdzić zmiany wizualnie przed merge'em**
- Jako **autor** chcę **aby deploy był blokowany gdy testy lub lint nie przechodzą**, żeby **na produkcję nigdy nie trafił zepsuty kod**

## Acceptance Criteria
- [ ] Projekt podłączony do Vercel i połączony z repozytorium GitHub
- [ ] Branch `main` istnieje i jest domyślnym branchem w repozytorium
- [ ] Plik `.github/workflows/ci.yml` istnieje i uruchamia `npm test` + `npm run lint`
- [ ] CI triggeruje się przy każdym pushu na `main` i przy każdym PR do `main`
- [ ] Zmienna środowiskowa `NEXT_PUBLIC_WP_API_URL` skonfigurowana w panelu Vercel (Production + Preview + Development)
- [ ] Auto-deploy na Vercel działa po pushu na `main` — ale tylko po przejściu CI
- [ ] Preview deployments generowane dla pull requestów
- [ ] Branch protection na `main` wymaga przejścia CI przed merge'em
- [ ] Build przechodzi bez błędów na Vercel (`next build`)
- [ ] Blog dostępny pod `zombiepace.vercel.app`

## Komponenty / Pliki
- `.github/workflows/ci.yml` — nowy plik GitHub Actions
- `next.config.ts` — już skonfigurowany, bez zmian
- Panel Vercel — konfiguracja ręczna (env vars, branch protection)

## Notatki / Pytania otwarte
- Domena: na start `zombiepace.vercel.app`, własna domena w przyszłości
- WordPress jeszcze nie założony — `USE_MOCK = true` pozostaje; `NEXT_PUBLIC_WP_API_URL` w Vercel ustawiony jako placeholder
- Preview i production wskazują na ten sam WordPress (gdy będzie gotowy)
- `WP_SECRET_KEY` (do ISR revalidation) — zostawić na później
- Szczegółowy plan implementacji: `docs/vercel-implementation-plan.md`

---
> Po zatwierdzeniu speca — wygeneruj plan implementacji komendą:
> "Zatwierdź spec i wygeneruj plan implementacji dla FEATURE_003"
