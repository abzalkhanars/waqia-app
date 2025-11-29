# HifdhPro — Qur'an Memorization Coach

Premium Expo + TypeScript application for Qur'an memorization, testing, analytics, scheduling, and buddy coordination. All persistent state lives in Supabase (auth, database, and storage).

## Requirements

- Node.js 18+
- Expo CLI (`npm install --global expo-cli`)
- Supabase project with tables defined in `instruction.md`

## Quick start

```bash
cp .env.example .env # fill in Supabase URL + anon key
npm install
npm run start
```

Run on iOS/Android simulators with `npm run ios` / `npm run android` or on web via `npm run web`.

## Project structure

```
App.tsx                # Fonts + providers + root navigation
src/
  components/          # Buttons, cards, grids, typography
  screens/             # Feature modules (Auth, Tester, Qur'an, Lessons, Mistakes, Analytics)
  navigation/          # React Navigation stacks + tabs
  services/            # Supabase client + CRUD helpers
  store/               # Zustand state containers
  hooks/               # Data hooks (Supabase session, Qur'an data)
  data/                # Quran text + metadata JSON
  theme/               # Color, spacing, typography tokens
```

## Environment variables

| Name | Description |
| --- | --- |
| `EXPO_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |

Set them in `.env` or `app.json` `extra` block.

## Scripts

- `npm run start` — start Expo dev server
- `npm run ios` / `npm run android` — run native builds
- `npm run lint` — lint with ESLint
- `npm run test` — run Jest unit tests

## Testing

The Jest + Testing Library stack is configured via `jest-expo`. Add tests under `__tests__/` or alongside components.

## Supabase setup

Create tables (`profiles`, `schedule`, `mistakes`, `analytics`, `buddies`) plus storage bucket `avatars`. Enable email magic-link auth and row-level security that restricts access to each user's rows.

## Assets

`assets/` folder includes temporary glyphs for icon/splash. Replace with production artwork before release.

## Analytics & Sync

- Supabase Realtime can be enabled as needed by subscribing in `services/supabase.ts`.
- Tester + Mistakes flows log data to Supabase tables, while analytics writes daily statistics to `analytics` table.

## Deployment

Configure `app.json` + EAS build profiles, then run `eas build --profile production`. Keep Supabase keys secure via EAS secrets.
