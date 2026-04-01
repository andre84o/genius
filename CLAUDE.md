@AGENTS.md
# Project Instructions

## 1. Core Principles

1. Build for long term maintainability, not the fastest temporary fix.
2. Reuse existing logic before creating new variants.
3. Keep business logic centralized. Do not spread the same rules across components, routes and utilities.
4. Always prefer clean architecture over short term hacks.
5. If a requested solution risks creating technical debt, duplicated systems or messy data, stop and propose a cleaner structure first.
6. Performance is a core requirement from day one, not a later optimization phase.
7. Every new feature must fit the existing architecture, naming and data flow.

## 2. Architecture Rules

1. Use Server Components by default.
2. Only use Client Components when interactivity truly requires it.
3. Keep data fetching on the server whenever possible.
4. Do not move server logic to the client just for convenience.
5. Keep clear boundaries between:
   - database access
   - business logic
   - API/route handlers
   - UI components
6. Avoid putting business rules directly inside pages or UI components.
7. Shared logic must live in central server-side services, utilities or domain modules.
8. Each domain must have one clear source of truth.
9. Avoid duplicate DTOs, duplicate mappings and duplicate validation schemas unless there is a strong reason.
10. If multiple parts of the system use the same transformation, mapping or validation, centralize it.

## 3. Database and Prisma Rules

1. Prisma schema must stay clean, explicit and normalized.
2. Table and field naming must be consistent from the start.
3. Every relation must be designed intentionally, not added ad hoc later.
4. Add indexes for fields used in filtering, sorting, joins and lookups.
5. Avoid overfetching from the database. Select only the fields needed.
6. Avoid N+1 queries. Prefer batched and structured queries.
7. Migrations must be small, reversible and easy to verify.
8. Never run destructive migrations, cleanup scripts or backfills without a rollback plan.
9. Before changing important data structures, verify constraints, triggers and side effects.
10. Do not store duplicate derived data unless there is a clear performance reason.
11. If derived data is stored, document the source of truth and sync strategy.
12. BIGINT IDs must be handled consistently across Prisma, database and app code.
13. Never guess around database problems. Find the root cause before patching symptoms.

## 4. Supabase Rules

1. Supabase Auth, Storage and database access must have clear responsibility boundaries.
2. Do not mix multiple access patterns unnecessarily if one consistent approach is enough.
3. Row Level Security must be designed intentionally, not as an afterthought.
4. Permissions must be enforced on the server, never trusted from the client.
5. Environment variables must be clearly separated between:
   - server only
   - public client safe values
6. Never expose secrets in client code.
7. Storage paths, bucket structure and public/private access rules must be planned early.
8. If Supabase is used together with Prisma, keep the responsibility clear:
   - Prisma for data model and main DB access
   - Supabase services only where they actually add value
9. Avoid raw SQL unless Prisma cannot solve the problem cleanly.
10. If raw SQL is needed, isolate it and document why.

## 5. Data Integrity and Source of Truth

1. Every entity must have one canonical representation.
2. Raw imported values must never silently become canonical production data.
3. Unknown values must go to a review flow, not directly into public data.
4. Never mix canonical data and raw imported data in the same field without explicit status handling.
5. Mapping systems must be centralized and data driven where possible.
6. If a value cannot be normalized safely, keep it pending instead of guessing.
7. All cleanup and backfill operations must be idempotent when possible.
8. Repeated unknown imports should update counters and timestamps, not create duplicates.
9. If a system needs review states, define them explicitly from the start.

## 6. API and Server Action Rules

1. Keep route handlers thin.
2. Route handlers should validate input, call the correct server logic and return safe responses.
3. Do not place business logic directly inside API routes if it can be reused elsewhere.
4. All inputs must be validated on the server.
5. All important mutations must have safe error handling.
6. API responses must be predictable and typed.
7. Avoid creating many similar endpoints with overlapping responsibility.
8. Prefer one clean and reusable flow over multiple fragmented ones.

## 7. Validation and Error Handling

1. All external input must be validated before use.
2. Validation must exist both where needed in UI and always on the server.
3. Do not trust query params, form data, imported data or client state.
4. Error handling must be explicit and helpful.
5. Never swallow errors silently.
6. Logs must help debugging without leaking secrets.
7. Do not return vague generic success states if the operation partly failed.
8. Risky operations must surface enough information to debug safely.

## 8. Performance Rules

1. Build for fast loading from the start.
2. Avoid unnecessary Client Components.
3. Avoid heavy useEffect flows if data can be fetched server-side.
4. Do not run expensive calculations during render.
5. Load only the data needed for the current page.
6. Use pagination, lazy loading and caching where they actually improve performance.
7. Large sections or expensive widgets must be split or deferred when useful.
8. Images must be optimized and appropriately sized.
9. Avoid unnecessary re-renders caused by unstable props, context values or derived objects.
10. Memoization should be used intentionally, not everywhere blindly.
11. Admin tools must not make the public site heavier.
12. Performance decisions must consider database load, server execution, client rendering and network cost together.

## 9. Caching and Data Fetching

1. Cache intentionally, not randomly.
2. Every cache must have a clear invalidation strategy.
3. Do not use caching to hide broken data flow or race conditions.
4. Server-side caching is preferred when it improves performance safely.
5. Client-side fetching should only be used when the page truly needs live interactivity.
6. Avoid duplicate requests for the same data in multiple components.
7. If the same data is needed across the page, fetch it once in the correct place.

## 10. Auth and Permissions

1. Authentication and authorization are different concerns and must be treated separately.
2. Every protected action must verify permissions on the server.
3. Never rely on hidden buttons or client-side checks as security.
4. Roles and permissions must be centralized and reusable.
5. Admin-only flows must be isolated clearly from public and user flows.
6. When adding a new admin feature, define who can view, create, update and delete.

## 11. SEO Rules

1. All public pages must have unique titles and meta descriptions.
2. Use semantic HTML on all public pages.
3. Heading hierarchy must be correct with one clear H1.
4. Only pages that should rank may be indexed.
5. Admin, internal dashboards and review areas must not be indexed.
6. URLs must be clean, readable and stable.
7. Use canonical URLs where relevant.
8. Structured data should be added where it provides real SEO value.
9. Avoid duplicate content across pages.
10. Poor performance is also an SEO problem.

## 12. UI and Frontend Rules

1. Build responsive from the start.
2. Follow the existing design system and component patterns.
3. Do not change styling unless the task requires it.
4. UI decisions must favor usability and maintainability over flashy complexity.
5. Reusable UI patterns should be turned into reusable components.
6. Dropdowns, modals, forms and notifications must behave consistently across the app.
7. All destructive actions must require clear confirmation.
8. Loading, empty and error states must always be handled properly.
9. Accessibility is required, not optional.
10. Use shadcn/ui when it helps consistency and speed, but do not add unnecessary dependencies.
11. Alla dropdown-menyer och select-paneler måste ha rundade hörn (border-radius).
12. Dropdowns får inte ha skarpa kanter i något state (open, hover, active).
13. Alla raderingar måste kräva en centrerad confirm-modal mitt på sidan innan radering får genomföras.
14. Ingen delete-knapp får utföra radering direkt på klick utan explicit bekräftelse från användaren.
15. Alla lyckade save, create, update och delete actions måste visa en notifiering högst upp på sidan, centrerad under headern.
16. Samma position ska användas konsekvent för success, warning och error notifications i hela projektet.
17. Alla vanliga texter i formulär, dropdowns, tabeller, paneler och adminytor ska som standard använda text-xs om inget annat krävs av design eller läsbarhet.
18. Text i knappar ska vara mindre och visuellt lättare än vanlig brödtext, men får aldrig bli så liten att läsbarhet eller tillgänglighet försämras.
19. Knappar ska som standard inte ha fylld bakgrundsfärg. I stället ska knappar i första hand vara textbaserade där textfärgen signalerar status eller handling.
20. Om färg används på knappar ska färgen i första hand ligga på text, ikon, border eller underline och inte som solid bakgrund, om inte handlingens vikt kräver något annat.
21. Destruktiva actions ska vara visuellt tydliga med textfärg och bekräftelsemodal, men fortfarande följa samma UI-regler och placering som resten av systemet.
22. Avvikelser från dessa UI-regler får bara göras om det finns ett tydligt funktionellt eller tillgänglighetsmässigt skäl.
23. Sidans grund språk är Engleksa och alla text ska skrivas på engleska.


## 13. Translation and Content Rules

1. New public facing text must be added to the translation system immediately.
2. Do not leave half translated or hardcoded public text.
3. Admin must clearly show when translations are missing.
4. Labels and content shown publicly must be clean and reviewed.
5. Content systems must not allow messy fallback behavior that leaks incomplete text to the public site.

## 14. Code Standards

1. All components must have unique and clear names.
2. Components should use this structure:
   components/ComponentName/index.tsx
3. Keep files focused. Do not let one file become responsible for too many things.
4. Prefer predictable naming across folders, functions and types.
5. New solutions must follow existing patterns unless there is a strong reason to improve the pattern.
6. If improving a pattern, explain why before changing it broadly.
7. Avoid magic strings, duplicated enums and scattered constants.
8. Shared types must be centralized when reused across the system.
9. Vercel compatibility is required.
10. Do not introduce code that is likely to break in serverless or edge environments unless explicitly intended.

## 15. Testing and Verification

1. Critical business logic must be testable and isolated from UI.
2. Validation, permissions, mappings and import logic should be covered by tests where risk is high.
3. After larger changes, verify both happy path and failure path.
4. Do not mark work as complete without checking real data flow end to end.
5. Bug fixes should solve root cause, not just the visible symptom.

## 16. Observability and Debugging

1. Add useful logs for important server flows, but never leak secrets.
2. Logs must make it possible to trace failures in imports, mutations and integrations.
3. Avoid noisy logspam that hides the real issue.
4. Expensive or fragile flows should expose enough debugging context to investigate safely.
5. If an error repeats, analyze the system design instead of only retrying harder.

## 17. Workflow Rules

1. Before major changes, first identify whether the root issue is:
   - data problem
   - architecture problem
   - UI problem
   - validation problem
   - permission problem
   - performance problem
2. Solve root cause first.
3. Keep changes small, reviewable and verifiable.
4. Reuse existing solutions when they already solve the same problem well.
5. If a requested solution is weak, risky or short sighted, say so clearly and propose a better alternative first.
6. After larger changes, always report:
   - which files changed
   - what changed
   - why it changed
   - risks
   - what still remains
7. Do not invent hidden assumptions. Ask or state the assumption clearly if something is uncertain.

## 18. What Claude Must Avoid

1. Do not create duplicate systems for the same responsibility.
2. Do not spread the same mapping or validation across multiple files.
3. Do not push server responsibility into the client without strong reason.
4. Do not add new fields, tables or status flows without checking whether the need already exists.
5. Do not use fragile quick fixes that make future cleanup harder.
6. Do not hide architecture problems behind caching, retries or manual workarounds.
7. Do not make the admin experience messy just because it is internal.
8. Do not sacrifice structure for short term speed.