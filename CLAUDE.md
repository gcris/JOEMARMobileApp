# CLAUDE.md — JOEMAR Mobile App (PNP Geo-Tracker RN)

## Project identity

ILOCOS NORTE PPO **Project P.A.T.R.O.L** — offline-first police patrol GPS tracker for field officers. React Native translation of a native Android/iOS app (`pnp-geo-tracker-rn`, package name). Core capabilities: background location logging (native), offline SQLite queue, Supabase sync, MFA (TOTP), SOS emergency alerts, FCM push.

## Tech stack & layout

- **Expo ~51, React Native 0.74, TypeScript 5.3**. Run: `npm run start` / `android` / `ios`. Typecheck: `npx tsc --noEmit` (ignore pre-existing Deno errors under `supabase/functions/**`).
- **Env**: `.env` → `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY`. If missing/placeholder, app falls back to local simulation sandbox.
- `App.tsx` — entry; renders `DashboardView`, `LoginView`, SOS modal.
- `src/hooks/usePatrolState.ts` — central state hub: login/MFA, patrol start/stop, SOS, sync, 15s polling (GPS permission + patrol status only).
- `src/components/` — screens (`DashboardView`, `LoginView`, `PatrolSummaryScreen`, …); `src/components/PatrolMap/PatrolMap.tsx` — MapLibre route map with date/session pickers + refresh button.
- `src/services/` — `supabase.ts` (client, `storage: AsyncStorage` for session persistence), `database.ts` (reads wrapped in retry), `FCM.ts`, `supabaseMFA.ts`.
- `src/utils/errorFormatter.ts` — `formatAppError(err, ctx)`; `src/utils/retry.ts` — `withSupabaseRetry`.
- Native: `android/app/src/main/java/com/pnp/geotracker/` (Kotlin: PatrolService, SyncManager, SOS), `ios/PatrolModule/` (Swift: PatrolModule, SyncManager). Sync batches at 100 rows on both platforms.
- Edge functions (Deno): `supabase/functions/register`, `supabase/functions/send-sos-notification`. Supabase tables: `personnel`, `patrol_logs`, `rank`, `unit`, `fcm_tokens`.

## Conventions

- **User-facing errors**: never show raw `error.message`, fetch internals, or gateway payloads in UI. Route through `formatAppError(err, ctx)`; diagnostics go to `console.error` only.
- **Transient retry**: `withSupabaseRetry` (1s/2s, max 2 retries) on idempotent reads and sign-in only. Never retry 4xx or non-idempotent writes (SOS, inserts, MFA, uploads).
- **Timestamps**: Asia/Manila via `formatManilaTimestamp`; device-local date helpers in `src/services/database.ts`.
- Logs reload on sync / start / stop / SOS / login, plus the manual PatrolMap refresh button — not on the 15s poll.

## Graphiti memory rules (mandatory)

- **group_id is `pnp-geo-tracker-rn`.** Pass this exact value on every Graphiti call: `add_memory`, `add_triplet`, `search_nodes`, `search_memory_facts`, `get_episodes`, `build_communities`, `summarize_saga`. Other project groups (e.g. Mobilis, inppo) share the same server — never write into them.
- **Before** planning or modifying architecture/schemas: run `search_nodes` and `search_memory_facts` with `group_id=pnp-geo-tracker-rn` on the relevant topic and fold results into the plan.
- **After** creating/updating any plan file and after completing any feature or fix: save it via `add_memory` with `group_id=pnp-geo-tracker-rn`, a descriptive name, and the full content.
- **Rate limiting (FreeLLMAPI)**: issue `add_memory` calls **strictly sequentially** — wait for each call to return before the next. One document per call; no parallel batching.
