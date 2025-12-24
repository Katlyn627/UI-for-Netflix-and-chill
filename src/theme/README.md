# Movie Dating App UI Starter (React Native + React Navigation)

A clean **drop-in folder structure** for a movie-themed dating app UI built with **React Native** and **React Navigation**.

## Use it in your existing app
1) Copy the entire `src/` folder into your project root.
2) Copy `App.tsx` into your project root (or merge with your existing entry file).
3) Install deps (Expo):
   - `npx expo install @react-navigation/native react-native-screens react-native-safe-area-context @react-navigation/bottom-tabs @react-navigation/native-stack`
   - `npx expo install expo-linear-gradient react-native-svg`
   (Bare RN: use `npm i` equivalents and follow platform linking as needed.)

## What’s included
- Root stack: Auth → Main tabs
- Main tabs: Discover, Matches, Chat, Movies, Profile
- Modal routes: FiltersSheet, MoviePickerSheet, WatchInviteModal, ReportFlow
- Components: CinematicBackground, AppButton, Card, PosterFrame, TicketStub, ActionDock
- Theme tokens: `src/theme/theme.ts`

## Quick note
In `src/navigation/RootNavigator.tsx`, replace `isAuthed = true` with your real auth state.
