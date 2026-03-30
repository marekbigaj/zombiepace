# FEATURE_002 — Homepage Hero Layout

## Status
> `draft`

## Cel
Przeprojektowanie homepage pod kątem dwóch wyróżnionych sekcji: ręcznie oznaczonego posta oraz krótkiej sekcji "o mnie" z linkiem do historii biegowej. Layout zmienia się z jednokolumnowego na dwukolumnowy w obszarze poniżej hero posta.

## User Stories
- Jako **czytelnik** chcę **widzieć wyróżniony post na górze strony**, żeby **od razu trafić na najważniejszą treść bloga**
- Jako **czytelnik** chcę **poznać autora w kilku zdaniach**, żeby **zdecydować czy chcę czytać więcej o nim**
- Jako **autor** chcę **ręcznie decydować który post jest wyróżniony**, żeby **mieć kontrolę nad tym co widzą odwiedzający**

## Acceptance Criteria
- [ ] Wyróżniony post pobierany jest przez WordPress sticky post (`sticky: true`) — nie jest to automatycznie najnowszy post
- [ ] Jeśli nie ma sticky posta, hero sekcja wyświetla najnowszy post jako fallback
- [ ] Poniżej hero layout jest dwukolumnowy: `~2/3` lista postów + `~1/3` sidebar
- [ ] Sidebar zawiera sekcję "o mnie": zdjęcie, 2-3 zdania tekstu, przycisk/link "czytaj moją historię"
- [ ] Lista postów w main area wyświetla posty w gridzie 2-kolumnowym (dostosowanym do węższej przestrzeni)
- [ ] Layout jest responsywny — na mobile sidebar spada pod listę postów
- [ ] Link "czytaj moją historię" prowadzi do `/my-story`

## Komponenty
- `FeaturedPost` — istniejący, wymaga modyfikacji logiki pobierania (sticky post)
- `AboutSidebar` — nowy komponent (`components/features/AboutSidebar.tsx`)
- `app/[locale]/page.tsx` — aktualizacja layoutu na dwukolumnowy

## API / Dane
- `fetchPosts` w `lib/wordpress/client.ts` — dodać obsługę parametru `sticky: true` do filtrowania
- Treść sekcji "o mnie" pochodzi z WordPress Page (excerpt strony `/about` lub dedykowanej strony)

## Notatki / Pytania otwarte
- Sticky posty w WP REST API zwracane są przez parametr `?sticky=true` lub jako pierwsze przy standardowym zapytaniu — zweryfikować zachowanie API
- Ustalić który WordPress Page dostarcza excerpt do sidebara (np. strona o slugu `about` lub `my-story`)
- Zdjęcie w sidebarze jako statyczny asset w projekcie (`public/`)

---
> Po zatwierdzeniu speca — wygeneruj plan implementacji komendą:
> "Zatwierdź spec i wygeneruj plan implementacji dla FEATURE_002"