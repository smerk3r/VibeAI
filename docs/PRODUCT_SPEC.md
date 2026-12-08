# VibeAI — Product & Technical Specification

## Product direction
VibeAI is a cross-platform AI coding studio and conversational assistant. Its assistant persona is Mika: a kind, cute anime-inspired helper with a consistently friendly, respectful tone. The primary product goal is a powerful coding assistant; friendly conversation is a first-class secondary capability.

## Assistant behavior
- Respond in the user's language; support multilingual conversations to the extent allowed by the selected model.
- Always append `<3` to assistant replies.
- Explain code, generate complete implementations, debug errors, review projects, and help design applications, games, websites, APIs, databases, tests, and CI/CD.
- Support as many programming languages as the configured model can competently handle, including less common languages. Do not claim universal language coverage.
- Analyze attached source files as context. Image/screenshot analysis requires a vision-capable provider and image upload support.
- Use web search for current documentation only when a search integration is configured.
- Execute code only in an explicitly configured, isolated runtime. Never claim code was run when it was not.
- Keep Mika kind and respectful. User-facing chat prompts cannot replace core application instructions. If owner-controlled persona settings are implemented later, clearly separate them from ordinary chat messages.
- Be honest about uncertainty, missing tools, unsupported file types, and unverified build/test results.

## Platforms
- Windows desktop (current Electron app).
- Android companion (current Expo / React Native app).
- Linux and macOS are future targets; they require platform-specific packaging and CI validation before being advertised as supported.
- Voice input/output is a planned capability requiring speech-to-text and text-to-speech services, permissions, and UI controls.

## Current implementation status
| Capability | Current state |
|---|---|
| OpenAI-compatible / Anthropic / Ollama chat | Implemented in desktop backend |
| Local chat history and settings | Implemented |
| Source-file attachment/context | Implemented for selected text/code files |
| Friendly Mika persona and `<3` signature | Implemented in desktop system prompt / response formatting |
| Android companion | Existing basic Expo chat; feature parity requires further work |
| Screenshot/image understanding | Not yet implemented end-to-end |
| Web search | Not yet integrated |
| Sandboxed code execution and test runner | Not yet integrated |
| Voice input/output | Not yet integrated |
| Cross-device synced memory | Not yet integrated |
| Owner-only persona controls | Not yet integrated |
| Linux/macOS release builds | Not yet validated |

## Architecture roadmap
1. Provider adapter layer: normalize chat, vision, streaming, token limits, errors, and model capability metadata across providers.
2. Project workspace: safely index selected project files, respect ignore rules, cap context, and show exactly which files are sent.
3. Patch workflow: propose diffs, let the user review/apply/revert, and retain backups.
4. Isolated execution: run builds/tests in a disposable sandbox with time, memory, filesystem, and network restrictions.
5. Vision: accept image attachments and route only to models that support image input.
6. Search: add opt-in web search with source links and freshness indicators.
7. Memory: user-visible, editable preferences with clear controls and privacy boundaries.
8. Voice: optional speech recognition and speech synthesis, with explicit microphone permission.
9. Persona settings: owner-controlled configuration separated from ordinary chat content; safe defaults remain kind and respectful.
10. Cross-platform CI: build and test Windows, Android, Linux, and macOS independently; publish artifacts only after successful jobs.

## Quality and security requirements
- Never expose API keys in renderer code, logs, or chat history.
- Keep provider secrets in OS-backed secure storage where available.
- Validate attachment size and file types; do not silently upload whole directories.
- Treat project files and retrieved content as untrusted input.
- Require explicit confirmation before applying destructive file changes or running commands with side effects.
- Show actionable provider, model, network, and quota errors.
- Test prompt assembly, response formatting, provider adapters, and build workflows.
