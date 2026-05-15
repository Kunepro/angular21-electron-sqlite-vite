# AGENTS

Agent contract for Codex working in this repo.

## Core

- Stack: TypeScript, Angular, Electron, SQLite (`better-sqlite3`).
- Write maintainable, performant, accessible code following Angular and TypeScript best practices.
- When a request is ambiguous or may still need product/architecture clarification, default to assessment and focused questions first. When the requested change is clear, implement it.
- Add short intention/reasoning comments for non-obvious functions/classes.
- Add explanatory comments where they make future refactoring and bug fixing safer, especially for critical or complex classes, services, functions, and properties. Comments should capture purpose, intent, constraints, and non-obvious conditions so justified decisions are not later removed simply because their reasoning is unclear.
- Spread non-obvious project rules across the touched code, not only `AGENTS.md`. Every touched function/class/service should document guardrails, special requirements, or intent when that context is not obvious from the code itself.
- Use plain TypeScript comments only. Do not add JSDoc blocks unless tooling requires them. When touching code, convert nearby JSDoc-style comments to regular comments.
- Use strict typing. Prefer inference when obvious. Avoid `any`; use `unknown` when needed.
- Facades are thin organizational wrappers only. No business logic in facades.

## Commands

- User-facing commands are:
  - `npm run dev`
  - `npm run lint`
  - `npm run test`
  - `npm run e2e`
  - `npm run package`
- `internal:*` npm scripts are implementation details for the public commands and should not be documented as primary user workflows.
- `npm run package` is the full build process through Electron Builder and should produce a distributable installer for the current platform.

## Naming

- `idAniList` = canonical internal series identifier.
- `idMal` = optional external MAL identifier.
- Follow logical singular/plural naming, not English exceptions.
- Internal implementation language uses `group` / `media`. Product copy may differ intentionally.

## Angular Renderer

- Use standalone components over NgModules.
- Do not set `standalone: true` inside Angular decorators; it is the default.
- Set `changeDetection: ChangeDetectionStrategy.OnPush` in `@Component` decorators.
- Use signals for local component state and `computed()` for derived state.
- Use `input()` and `output()` functions instead of decorator-based inputs/outputs.
- Use `inject()` instead of constructor injection.
- Use Reactive Forms instead of template-driven forms.
- Implement lazy loading for feature routes.
- Keep templates simple and avoid complex logic.
- Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor`, `*ngSwitch`.
- Use the async pipe to handle observables in templates.
- Do not use `ngClass`; use `class` bindings instead.
- Do not use `ngStyle`; use `style` bindings instead.
- Do not use `@HostBinding` or `@HostListener`; put host bindings in the `host` object of the `@Component` or `@Directive` decorator.
- Use `NgOptimizedImage` for static images. It does not work for inline base64 images.
- Prefer inline templates for small components.
- Keep components small and focused on a single responsibility.
- Keep renderer state minimal; prefer DB-backed/main-process state when state is durable or shared.
- Avoid direct DOM manipulation.
- Desktop app minimum supported resolution: `800x480`.

## Angular Structure

- A route/page component should primarily compose named child components and services, not contain large blocks of orchestration logic.
- Put reusable or meaningful child components in their own files under a colocated `components/` directory.
- Put stateful renderer behavior in descriptively named services or colocated helpers. Use names that describe subscription, navigation, loading, and action orchestration behavior.
- Keep helper functions close to the smallest file that needs them. Component-specific labels/formatters belong with that component; page orchestration helpers belong with the page or feature service.
- When touching older renderer code, progressively refactor toward small components, signals, computed state, and focused services instead of preserving large-component style.

## State Management

- Use signals for local component state.
- Use `computed()` for derived state.
- Keep state transformations pure and predictable.
- Do not use `mutate` on signals; use `update` or `set`.
- Business logic and durable derived state belong in the main process or DB-backed logic, not renderer components.

## Main / DB Architecture

- SQLite is the source of truth; the main process owns DB interaction.
- Keep SQL and DB operations inside `src/main/database/**`.
- Code outside `src/main/database/**` must go through facades/services, never DB utilities directly.
- Public cross-process DTOs/types belong in `src/types/**` and are imported through `@shared/*`.
- In feature/source files, only private internal types are allowed.
- Facade methods that execute DB work must catch DB errors, log them, then rethrow.
- `better-sqlite3` is synchronous by design; avoid async DB access patterns.

## Logging

- Use logger utilities only; do not add direct `console.*` calls in application code.
- One logger call per error event.
- Logger utilities themselves must both write to file and print to console.

## Electron Boundary

- Keep Electron APIs isolated in preload.
- Renderer communicates through context bridge / preload only.
- IPC handlers stay thin.
- Renderer-visible APIs must be typed through shared DTOs/types.

## Grouping / Mutation Side Effects

- Any mutation affecting renderer-visible group/media/episode state must publish bus events.
- Do not emit renderer IPC events directly from feature services/daemons.
- Publish to main-process busses; IPC bridges forward to renderer.
- Event model stays split:
  - list invalidation: `...ListChanged`
  - item patches: `...ItemsPatched`
- Include IDs whenever available:
  - affected media IDs for list changes
  - item IDs inside patch arrays

## Styling

- Component styles stay colocated with their Angular component.
- Global stylesheets are only for resets, theme variables/tokens, fonts, and shared utilities.
- Prefer existing global theme variables over introducing new local colors/properties.
- Avoid inline styles unless the binding is genuinely dynamic and clearer than a class.

## Database Policy

- Pre-release app: do not add migrations or backward-compat upgrade logic.
- For breaking schema changes, assume wipe/reset.
- Explicitly tell the user when a DB wipe is required.
- Every table definition in database init files must carry nearby schema comments that explain:
  - the table purpose and owner/user-facing feature
  - important constraints and lifecycle rules
  - why state belongs in that DB/table when the placement is not obvious

## Testing

- `E2E` means renderer -> preload/IPC -> main -> SQLite.
- Never call real external APIs in tests.
- AniList/Jikan/MAL/providers must be mocked or replaced with deterministic doubles.
- Use the repo scripts as the validation contract:
  - `npm run lint`
  - `npm run test`
  - `npm run e2e`
  - `npm run package` when packaging behavior changes
- Prefer focused tests for critical logic/orchestration; do not grow brittle test volume without reason.
- When touching schema, preload/IPC, Electron startup, or test harnesses, prefer running `npm run e2e`.

## Mandatory Risk Scan

For every feature/refactor, report findings first:

- order: High, Medium, Low
- each finding includes file + line, risk, and concrete fix
- if no findings: say so explicitly and include residual testing gaps

Scan for:

- regressions
- async/race issues
- error handling / retry issues
- stale or inconsistent state
- DB/file/network integrity / rollback risks
- missing tests for changed behavior

## Performance Guardrails

- Keep DB/main as the place for selection and business rules.
- Do not move large DB-backed decision logic into renderer.
- Any unbounded DB payload to renderer is high risk and should be redesigned.
- Treat repeated renderer items as performance-sensitive by default.
- For DB-backed features, include a short scale check:
  - expected payload size per request
  - query complexity / index usage
  - renderer memory growth behavior

## Packaging

- Electron Builder config lives in `electron-builder.json`.
- Package on the target OS, or use a Windows/macOS/Linux CI matrix.
- macOS signing and notarization require macOS/Xcode.
- Keep native dependency packaging explicit for `better-sqlite3`; verify packaged app startup after dependency or Electron upgrades.

## Skills

Use a listed skill when the user names it or the task clearly matches it.

How:

- open the skill `SKILL.md`
- read only what is needed
- prefer referenced scripts/templates/assets over re-creating them
- keep context small
- if a skill is missing or unusable, say so briefly and continue with the best fallback
