# Security Policy

## Supported versions

Security fixes go to the latest `openwebarcade-mcp` on npm and to the hosted endpoint at `https://openwebarcade.com/mcp`.

## How it works

- Submitting a game needs no account or API key. Each submission gets its own upload token, and submissions are rate limited per developer.
- Nothing goes public until a person approves it. Builds are checked automatically and run in a sandboxed browser.
- `ship_version`, `check_version` and `edit_listing` need the game's release key, which only its owner can make.
- The stdio bridge forwards JSON-RPC messages to the endpoint and nothing else. It sends `OPENWEBARCADE_RELEASE_KEY` only to the configured endpoint, as `Authorization: Bearer`.
- Every tool declares `readOnlyHint`, `destructiveHint`, `idempotentHint` and `openWorldHint`.

## Reporting a vulnerability

Do not open a public issue for a vulnerability. Email `contact@mergestorm.ai` with steps to reproduce.
