# Pokedex App — DCIT 324 Assignment 4

An Expo Router app showing live Pokemon data from PokeAPI, combining a
Drawer Navigator, Bottom Tabs, and a nested Stack.

## Structure

```
app/
  _layout.tsx              Drawer Navigator (wraps everything)
  settings.tsx               Drawer link (placeholder screen)
  help.tsx                    Drawer link (FAQ-style placeholder)
  logout.tsx                   Drawer link (simple confirm, no real auth)
  (tabs)/
    _layout.tsx               Bottom Tabs: Home, About
    about.tsx
    home/
      _layout.tsx              Nested Stack: list -> details
      index.tsx                 Pokemon list (fetches from PokeAPI)
      [id].tsx                   Pokemon Details (fetches full details)
components/
  PokemonCard.js              Reusable card: name/image/number via props,
                               own favourite (star) state
theme.js                    Shared colors, radii, spacing, type-colour map
```

## How this maps to the requirements

1. **New Expo project** with Expo Router (built on React Navigation) —
   `expo-router/drawer` gives Drawer + Stack, `expo-router`'s `Tabs` gives
   the bottom tabs. Same underlying `@react-navigation/*` packages the
   brief asks for.
2. **Reusable `PokemonCard`** — takes `name`, `image`, `number` as props.
3. **Home screen** fetches `https://pokeapi.co/api/v2/pokemon?limit=30` in
   `useEffect` on mount, with a loading spinner and an error message +
   Retry button if the request fails.
4. Fetched list renders through `PokemonCard` in a 2-column `FlatList`;
   each card has a star icon that toggles favourite state independently
   (the state lives inside the card component itself).
5. **Stack navigator** — tapping a card pushes to `/home/[id]`, which
   fetches that Pokemon's full details (`/pokemon/{id}`) and displays its
   types (colour-coded badges), height, and weight.
6. **Bottom tabs** (Home, About) wrapped in a **Drawer** with Settings,
   Help & Support, and Logout links.
7. **Design** stays flat and simple — solid colour type badges, no
   illustrations beyond the Pokemon artwork itself (which comes from the
   API, not decorative additions).

## A note on the "expo-font" version-mismatch error

Earlier projects hit `(0, _expoModulesCore.registerWebModule) is not a
function` — caused by `expo-font` drifting to a version that doesn't
match the Expo SDK. This project pins `expo-font` explicitly in
`package.json` to avoid that. If you still hit it after `npm install`,
run:
```bash
npx expo install --fix
```
before doing anything else.

## Setup

```bash
npm install
npx expo install --fix
npx expo start -c
```

Press `w` for web, or scan the QR code with Expo Go on your phone.

## Submission

1. Push this project to a GitHub repository.
2. On GitHub, click **Code → Download ZIP**.
3. Submit that ZIP file on Sakai.
