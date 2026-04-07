# Structured UI Renderer – Submission

## Session timing

- **Start time:** 8:15  
- **End time:** 9:45  

## Assumptions & priorities

### Priority order (implementation sequence)

1. **Runnable Angular baseline** — `angular-result` project with a component equivalent to `ResultView.tsx` and mock data, with working build and `ng serve`.
2. **Per–section-type components** — Split into dedicated components (`text`, `list`, `highlight`, `callout`, `freetext`) instead of a single monolithic template.
3. **Extensible system (registry + dynamic outlet)** — `SectionRendererRegistry` + `NgComponentOutlet`, without a chained `switch`/`if` as the primary type dispatcher.
4. **Layout / UI** — Positioning aligned with the prototype; then **Taiga UI** (`tui-root`, components, and tokens) for visual consistency.
5. **`metric` type** — `section-metric` component with `label` + `value`, registered in the type map.
6. **Challenge data and fixtures** — `mock-data.ts` aligned with root `src/mockData.ts` (incl. `metric`); `fixtures` export and on-screen selector for named scenarios.
7. **TypeScript typing** — `ResultViewPayload`, `SectionPayload`; `unknown` only at the boundary of the registry’s `resolve()`; no `any` in application code.
8. **List UX without duplicate controls** — Lists that contain only strings use **bullet markers** (no redundant checkbox + icon); structured lists keep a single checkbox per row.
9. **Display sanitization for `<script>`** — `stripScriptTags` helper, `stripScript` pipe, and usage on displayed text (title, sections, freetext, etc.): removes `<script>…</script>` blocks and keeps the rest; complements Angular’s default escaping in `{{ }}`.

### Explicit out-of-scope

- Handling **every** payload edge case in one go (the brief prioritizes decisions and documentation).
- **Full HTML sanitization** (other tags, `onerror`, `javascript:` URLs, etc.) — no custom `DomSanitizer` or dedicated library; only `script` block removal + template escaping.
- **Automated tests** (unit/integration/e2e) were not added to the repo.
- **TuiEditor** or a real rich-text editor for `freetext` — the UI uses a textarea + simplified visual toolbar.

### With more time

1. **Tests**: unit tests for `stripScriptTags`, the registry, and each `section-*`; `ResultView` integration with `data` and `fixtures`.
2. **Discriminated unions** on `type` for `SectionPayload` (with narrowing) once the contract stabilizes; optional runtime validation (e.g. Zod) at the boundary.
3. **Layered sanitization**: single policy in a text pipe or API interceptor; CSP; review of `innerHTML` if a section type ever allows rich HTML.

---

## Reflective questions

### What did you change and why?

A standalone Angular app was built with a **component registry** keyed by `section.type` and rendering via **`NgComponentOutlet`**, to satisfy the constraint of not using a centralized `switch`/`if` as the main dispatch mechanism. Each section type has **its own component**; unknown types fall back to a safe component. The challenge **payload** and **fixtures** are integrated with a **UI selector**. The UI uses **Taiga UI**. The **`metric`** type was added, along with explicit **types** (`ResultViewPayload`, `SectionPayload`), then **stripping `<script>` blocks in the view** with a reusable pipe, and a **list layout tweak** so simple string-only lists do not show two selection-style controls.

### What would you improve next?

Automated tests (including strings containing `<script>`), optional payload validation at the API boundary, and a documented sanitization policy if we need to go beyond removing `script` tags.

### How would you scale this if the number of section types grew ~10×?

Keep the **registry** as the single source of truth (or lazy-loaded modules that register types on startup), optional **feature flags** per type, and **code-splitting** per type if bundles grow. Avoid `ResultView` depending on concrete types: only iterate and delegate to the registry. Text pipes/utilities (sanitization, truncation) can live in a shared module imported by section components.

### How did you handle unknown/invalid data and ambiguous payloads (e.g. legacy keys, mixed list items)?

- **Registry**: `resolve(section: unknown)` validates an object and a string `type`; otherwise → **unknown** component.
- **Missing or invalid `sections`**: treated as an empty array.
- **List**: `items` null → empty list; items as strings or objects with `text`/`label` and optional fields (`checked`, `status`); **string-only** lists → bullet rendering, no duplicate checkbox + trailing icon.
- **Text**: `content` or legacy `body`.
- **Callout**: `message` or `content`; `intent`/`severity` mapped to appearance.
- **Strings with `<script>`**: `stripScriptTags` + **`stripScript`** pipe at display sites; Angular still escapes the interpolated result.

### How would you test this (what cases, what layers—unit vs integration, etc.)?

- **Unit**: `stripScriptTags` (paired tags, unclosed tag, empty string); `SectionRendererRegistry`; each `section-*` with minimal payloads and edge cases (null, missing keys).
- **Integration**: `ResultViewComponent` with default `data` and each `fixture`.
- **E2E** (optional): smoke with the fixture selector; mock text with `<script>` visible only as plain text outside the removed block.

### Which decision would you revisit first if this went to production tomorrow, and why?

The **full policy for untrusted content**: today we remove `script` blocks and rely on template escaping; in production you may need a **tag whitelist** if a type allows rich HTML, **CSP**, and **backend validation** — the current pipe is not a substitute for enterprise-grade HTML sanitization.

### Did you use AI tools? If yes, how?

Yes. AI assistance (Cursor) for Angular project scaffolding, registry/outlet refactor, Taiga UI integration, TypeScript types, mock/fixture data, the `script`-stripping pipe, list layout tweaks, and updates to this document, with human review and local `npm run build`.
