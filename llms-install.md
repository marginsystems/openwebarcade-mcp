# Installing Open Web Arcade MCP

This file guides AI coding agents (Cline, Claude Code, Cursor, Windsurf, Codex) through setting up the Open Web Arcade MCP server. Submitting a game needs no account, API key or OAuth.

## Option 1: remote Streamable HTTP (recommended)

- Server name: `openwebarcade`
- Transport: Streamable HTTP
- URL: `https://openwebarcade.com/mcp`

```json
{
  "mcpServers": {
    "openwebarcade": {
      "url": "https://openwebarcade.com/mcp"
    }
  }
}
```

## Option 2: local stdio bridge

Needs Node.js 20 or newer.

```json
{
  "mcpServers": {
    "openwebarcade": {
      "command": "npx",
      "args": ["-y", "openwebarcade-mcp"]
    }
  }
}
```

To ship new versions or edit a listed game, add `"env": { "OPENWEBARCADE_RELEASE_KEY": "owa_rk_..." }` with the game's release key from https://openwebarcade.com/account.

## Verification

Call `list_catalog_options` with `{}`. It should return the engine, genre and licence slugs and the build size limits.
