# VibeCode

**VibeCode** is a Windows desktop coding assistant with a clean dark interface, chat history, code blocks, project context, themes, and configurable AI providers.

## Features
- Electron desktop app for Windows
- OpenAI-compatible API providers (you supply your own API key)
- Local Ollama support
- Saved conversations and theme preferences
- Attach source files as context
- Copy code and export conversations
- Windows installer and Programs & Features uninstaller
- Animated thank-you screen before uninstall when started from the app; the Windows uninstaller also has branded welcome and farewell pages

## Safety
VibeCode is intended for legitimate software development, learning, debugging, and defensive security. It must not be used to create malware, steal credentials, evade security tools, or cheat in online games.

## Requirements
- Node.js 20.19+ or 22.12+
- Windows 10/11 for the packaged installer
- An API key for a hosted provider, or Ollama running locally

## Development
```bash
npm install
npm start
```

## Build the Windows installer
```bash
npm run dist:win
```

The installer is written to `dist/`. GitHub Actions also builds it on pushes to `main`; download the generated `VibeCode-Windows-Setup` artifact from the Actions run.

## Android mobile app\n\nThe React Native companion app is in `mobile/`. Run `cd mobile && npm install && npx expo start` for development. GitHub Actions builds a release APK; download the `VibeCode-Android-APK` artifact from the Actions run.\n\n## AI provider setup
Open **Settings** in VibeCode. Choose an OpenAI-compatible provider and enter its base URL, model, and API key, or choose Ollama and enter the local Ollama URL and model. API keys are stored using Electron's OS-backed `safeStorage` when available. No provider credentials are included in this repository.

## License
MIT
