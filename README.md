# Store Listen — Mobile App

Companion mobile app for Store Listen. Turns a spare phone into a capture device for counter audio — streams to the Store Listen backend for transcription, compliance scoring, and shift reporting.

## Setup

```bash
cd StoreListenApp
npm install
npx expo start
```

Then press `a` for Android, `i` for iOS, or scan the QR code with the Expo Go app.

## Screens

- Splash — animated brand intro
- Permission — mic access request with privacy explainers
- Home — dashboard with revenue opportunity card, recent shifts, and Start Listening CTA
- Recording — live waveform, timer, live transcript feed, start/stop button
- Transcript — shift report with Overview (score, compliance breakdown, revenue) and Transcript tabs

## Backend Integration Points

All backend hooks are marked with `// TODO:` comments. When you have the API:

1. `RecordingScreen.tsx` — replace the audio URI stub with your upload call
2. `TranscriptFeed` — connect WebSocket/SSE for live transcription lines
3. `HomeScreen.tsx` — replace `recentShifts` placeholder with API fetch
4. `TranscriptScreen.tsx` — replace `PLACEHOLDER_TRANSCRIPT` and `PLACEHOLDER_METRICS` with API response

## Stack

- Expo ~51 (React Native)
- expo-av — microphone recording
- React Navigation v6 — stack navigation
- TypeScript
