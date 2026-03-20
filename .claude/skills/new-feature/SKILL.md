---
name: new-feature
description: Create a new feature spec file in specs/features/ following the project template
argument-hint: "short-name (e.g. tag-filter)"
---

Create a new feature spec for: $ARGUMENTS

## Instructions

1. The argument is the short name only (e.g. `tag-filter`, `post-listing`).
   - If no argument given, ask the user for the feature name.

2. Check `specs/features/` to find all existing spec files and determine the next available number.
   - Files are named `FEATURE_XXX_short-name.md` — find the highest XXX and increment by 1.
   - If no specs exist yet, start from `FEATURE_001`.
   - Format the number with leading zeros to 3 digits (e.g. `001`, `002`, `012`).

3. Create the file `specs/features/FEATURE_XXX_short-name.md` using the template below.

4. Fill in what you can from context (the short name suggests the goal), but leave placeholders where the user needs to decide.

5. After creating the file, show the user its path and ask them to review and fill in any remaining details.

## Spec Template

```markdown
# FEATURE_XXX — [Feature Name]

## Status
> `draft`

## Cel
[Co ta funkcjonalność ma robić i po co. 2-3 zdania.]

## User Stories
- Jako **użytkownik** chcę **[akcja]**, żeby **[korzyść]**
- Jako **użytkownik** chcę **[akcja]**, żeby **[korzyść]**

## Acceptance Criteria
- [ ] [Warunek który musi być spełniony żeby uznać feature za gotowy]
- [ ] [Warunek który musi być spełniony żeby uznać feature za gotowy]
- [ ] [Warunek który musi być spełniony żeby uznać feature za gotowy]

## Notatki / Pytania otwarte
- [Rzeczy do przedyskutowania, nierozstrzygnięte decyzje, edge case'y do omówienia]

---
> Po zatwierdzeniu speca — wygeneruj plan implementacji komendą:
> "Zatwierdź spec i wygeneruj plan implementacji dla FEATURE_XXX"
```

## Project context

- Blog is called Zombie Pace — personal running blog, humorous and self-deprecating tone
- Tech stack: Next.js 14 App Router, TypeScript strict, Tailwind CSS, Redux Toolkit, WordPress headless CMS
- WordPress REST API base: `NEXT_PUBLIC_WP_API_URL`
- All API calls go through `lib/wordpress/client.ts`
- Specs directory: `specs/features/`
- See `docs/SPEC_TEMPLATE.md` for the canonical template
- See `docs/ARCHITECTURE.md` for routing, rendering strategy, and data flow details
