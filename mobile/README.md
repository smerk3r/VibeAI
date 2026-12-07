# VibeCode Mobile

Android/iOS companion app for VibeCode, built with Expo + React Native.

## Features
- Mobile-first AI coding chat
- OpenAI-compatible, Anthropic Claude, and Ollama-compatible providers
- Chat messages and selectable code/text
- Provider/model/base URL settings
- API key stored with Expo SecureStore
- Dark purple/cyan VibeCode design

## Run locally
```bash
cd mobile
npm install
npx expo start
```

For Android development, install Expo Go or build a native app with `npx expo prebuild --platform android`.

## Android APK
Open the repository's **Actions** tab and run **Build VibeCode Android APK**, or push a change under `mobile/`. Download the `VibeCode-Android-APK` artifact from the completed workflow.

## Notes
A hosted provider requires your own API key. Ollama must be running on a network address reachable from the phone; localhost on the phone is not the computer running Ollama.