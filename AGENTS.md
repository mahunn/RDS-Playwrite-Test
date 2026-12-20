# Project Rules for AI Agents — NSU RDS Automation

> **CRITICAL MEMORY BANK:** Before inspecting individual files, always check [`MEMORY.md`](./MEMORY.md) for pre-indexed routes, credentials, storage states, page objects, and test commands to save tokens and execution time.

You are working on end-to-end test automation for the **North South University (NSU) RDS Portal** (`http://10.102.11.254/rds_live_php84/`).
Follow these rules for every code change, test plan, or test execution.

## Stack & Environment
- Target Environment: Local Intranet Test Server (`http://10.102.11.254/rds_live_php84/`)
- Test Framework: Playwright with TypeScript (`@playwright/test`)
- Runtime: Node.js

## Folder Structure
- `src/pages/` — Page Object classes (one file per page, extends `BasePage`)
- `src/fixtures/` — Custom fixtures extending base test (`src/fixtures/base.ts`)
- `src/utils/` — Pure helpers (no test logic or assertions)
- `tests/` — Spec files (`.spec.ts`) mirroring portal feature areas
- `tests/data/` — Test credentials and data (JSON/TS)
- `specs/` — Planner outputs (numbered Markdown test plans)

## Coding Conventions
- **Always** import `test` and `expect` from `src/fixtures/base.ts`, never from `@playwright/test` directly.
- Use `test.describe` per feature area (e.g., `test.describe('RDS Authentication', ...)`).
- File naming: kebab-case (e.g., `login.spec.ts`, `course-advising.spec.ts`).
- Never put `expect()` assertions inside Page Objects. Page Objects encapsulate element locators and user actions; assertions belong in test specs.

## Locator Priority (Strict Hierarchy)
1. `getByRole` with accessible name (e.g., `page.getByRole('button', { name: 'Next' })`)
2. `getByLabel` for form fields (e.g., `page.getByLabel('Username')`)
3. `getByPlaceholder` (e.g., `page.getByPlaceholder('Enter your username')`)
4. `getByTestId` if test IDs exist
5. `getByText` only for genuinely static UI text
6. CSS / XPath selectors — only when accessible locators cannot match legacy HTML/Bootstrap classes.

## Assertion Rules
- Web-first assertions only (e.g., `await expect(locator).toBeVisible()`).
- Never use arbitrary `page.waitForTimeout()` sleeps.
- Never use `waitForSelector()` — leverage Playwright's automatic waiting and web-first assertions.

## Git & Team Collaboration Rules (Mahin & Borshon)
Whenever the user updates code, asks to sync/push, or starts a new feature:
1. **Shared Remote:** Always use `origin` (`https://github.com/mahunn/RDS-Playwrite-Test.git`), never `upstream` (`NSURDSSCRIPT`), unless explicitly requested.
2. **Sync Before Work:** Run `git checkout main` and `git pull --rebase origin main` before branching.
3. **Feature-Branch Workflow:** Do not commit new work directly onto `main`; create or use a descriptive branch (`feature/mahin-<topic>`). After verifying relevant tests and `npx tsc --noEmit`, commit using Conventional Commits, push to `origin <branch>`, and share the PR link (`https://github.com/mahunn/RDS-Playwrite-Test/pull/new/<branch>`).
4. **Keep URLs Conflict-Free:** Never overwrite `src/utils/config.ts` with a personal URL—update gitignored `.env` (`BASE_URL=...`) or pass `$env:BASE_URL="..."`.
5. **Keep Reports Untracked:** Never stage or commit files under `playwright-report/` or `test-results/`.
