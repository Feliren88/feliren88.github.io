# Career walking deck implementation plan

The user approved the six-slide plan in the conversation and requested implementation.
Therefore, implement the browser presentation and one-page introduction in this checkout.

## Design and constraints

Use the light editorial direction, existing fonts, and Vicky's real portrait.
Generate one design study and two coordinated illustrations with the built-in imagegen tool.
Keep slide text, evidence, citations, and diagrams editable.
The core story links production ML experience with research on decisions under uncertainty.
ENCP remains a preprint, and its help-seeking experiment uses perfect simulated assistance.
Artefact's 90% interval coverage remains a target.
The master deck contains general fit and proposed onboarding priorities.

## Implementation tasks

- [x] Add a browser check for navigation, deep links, reading mode, mobile layouts, missing JavaScript, and printing. Run it before adding the feature.
- [x] Add shared career content, sourced claims, generated illustrations, and image prompts.
- [x] Add the six-slide Jekyll page, scoped layout and styling, local Reveal.js assets, and progressive presentation controls.
- [x] Add the one-page summary and CV entry link, then verify shared content.
- [x] Run the browser check, inspect all slides and mobile views, and export both PDFs.
- [x] Run `make check` and `make test`, review the diff, and record verification.

## Interfaces

The main page lives at `/career-deck/`.
Its reading mode uses `?view=read`, while PDF layout uses `?print-pdf`.
The short introduction lives at `/career-deck/one-page/`.
Both pages consume `_data/career_deck.yml` and the existing identity record.
PDFs and optimised illustrations live under `assets/career-deck/`.
Original artwork and generation prompts remain under `docs/career-deck/`, excluded from publication.

## Review focus

Check that mobile readers receive fluid layouts and legible text.
Check that failed JavaScript leaves all six sections readable.
Check that refreshing a slide URL restores that slide.
Check that mode changes preserve the current section.
Check that printing produces six slides and one summary page without controls or notes.

## Implementation decisions

Use the dedicated `codex/career-walking-deck` branch in the requested checkout.
This keeps the changes directly reviewable without moving the user's working directory.
The approved conversation plan supplies the specification, so no additional approval is required.
Implement directly, then request an independent final code review as required by the execution skill.
Package downloads and loopback listening ports are unavailable in this environment.
Therefore, use Node's native Chrome debugging client with request interception and a debugging pipe.
The browser check is `scripts/check_career_deck.mjs` and requires no installed package.
The initial check failed because the new route was absent, before the implementation existed.
An independent review identified print reset conflicts and reading-position loss.
The implementation now restores print gutters and tracks the visible reading section.
The browser check also verifies the expected PDF page counts and public link destinations.

## Verification

Verification completed on 24 October 2026.

- `make check` built the site and reported zero SEO audit flags.
- `make test` passed seven Python tests and all six Node checks.
- The Chrome check passed controls, deep links, reloads, overview, and reading-mode round trips.
- It also passed both themes, mobile layouts, phone text width, and disabled JavaScript.
- All slides fitted desktop and laptop canvases, plus a narrow print-dialog viewport.
- PDF checks passed content bounds, public link destinations, six deck pages, and one A4 summary page.
- Both offline HTML snapshots opened directly from disk with their embedded assets.
- The exported PDFs were rendered and visually inspected, including all captions and footers.
- An independent code review confirmed the reported defects were addressed.

The print check now waits for Reveal's `pdf-ready` event.
Moreover, responsive media rules apply only to screens, preserving full print layouts.
Phone spacing rules use section selectors so the base layout cannot override them.

The saved review snapshots live in `docs/career-deck/`.
The published routes and PDFs remain under `/career-deck/` and `assets/career-deck/`.
