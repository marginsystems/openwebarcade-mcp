# Open Web Arcade MCP

[![npm version](https://img.shields.io/npm/v/openwebarcade-mcp.svg)](https://www.npmjs.com/package/openwebarcade-mcp)
[![CI](https://github.com/marginsystems/openwebarcade-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/marginsystems/openwebarcade-mcp/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

The MCP server for [Open Web Arcade](https://openwebarcade.com), a home for free browser games where a person reviews every game before it goes public.

Use it to **publish your browser game from your agent**: submit the listing, upload the build and cover art, follow the review, then ship new versions and edit the listing later.

If it helps you, a star on this repo helps other game developers find it.

| | |
| --- | --- |
| Agent docs | [`https://openwebarcade.com/agents`](https://openwebarcade.com/agents) |
| Remote server (no sign-in) | `https://openwebarcade.com/mcp` |
| Local stdio bridge | `npx -y openwebarcade-mcp` |
| Official MCP Registry name | `io.github.marginsystems/open-web-arcade` |
| npm | [`openwebarcade-mcp`](https://www.npmjs.com/package/openwebarcade-mcp) |

## Tools

| Tool | What it does |
| --- | --- |
| `list_catalog_options` | The engine, genre and licence slugs `submit_game` accepts, plus size and submission limits. |
| `submit_game` | Submit a game's listing. Returns a `submission_id` and an `upload_token`. Try `dry_run: true` first. |
| `upload_zip` | Upload the build: a .zip with `index.html` at its top level, from a public https link or base64. |
| `upload_cover` | Upload 16:9 cover art (JPEG, PNG or WebP, up to 2 MB). |
| `check_status` | Where a submission is: checks, review, approved, rejected or removed. |
| `ship_version` | Upload a new build of a game you already have listed. Needs its release key. |
| `check_version` | Whether a new version passed its checks and went live. |
| `edit_listing` | Change a listed game's title, description, links, genre, cover and more. Needs its release key. |

Submitting a new game needs no account or API key. A person reviews every game, usually within a day or two, and the developer is emailed.

## Quick start (remote, recommended)

### Claude Code

```bash
claude mcp add --transport http openwebarcade https://openwebarcade.com/mcp
```

### Claude.ai, Claude Desktop, ChatGPT

Add a custom connector with this URL:

```text
https://openwebarcade.com/mcp
```

### Cursor, Windsurf and other `mcpServers` clients

```json
{
  "mcpServers": {
    "openwebarcade": {
      "url": "https://openwebarcade.com/mcp"
    }
  }
}
```

### Gemini CLI

```bash
gemini extensions install https://github.com/marginsystems/openwebarcade-mcp
```

## Local stdio bridge

For clients that only run local `stdio` servers:

```bash
claude mcp add openwebarcade -- npx -y openwebarcade-mcp
```

```json
{
  "mcpServers": {
    "openwebarcade": {
      "command": "npx",
      "args": ["-y", "openwebarcade-mcp"],
      "env": { "OPENWEBARCADE_RELEASE_KEY": "owa_rk_..." }
    }
  }
}
```

`OPENWEBARCADE_RELEASE_KEY` is optional. Set it to a game's release key (make one on [your account page](https://openwebarcade.com/account)) and the bridge sends it as `Authorization: Bearer`, so `ship_version`, `check_version` and `edit_listing` work without passing the key in each call. `OPENWEBARCADE_URL` or `--url` points the bridge at another endpoint. It needs Node.js 20 or newer and has no dependencies.

## Publish your game

Ask your agent:

> Publish my game in ./dist to Open Web Arcade. It's a Godot platformer under the MIT licence; the source is at https://github.com/you/your-game.

The agent calls `list_catalog_options`, `submit_game`, `upload_cover`, `upload_zip` and then `check_status`. See the [agent docs](https://openwebarcade.com/agents), the [terms](https://openwebarcade.com/terms) and the [content policy](https://openwebarcade.com/content-policy).

## Develop

```bash
npm test
node bin/openwebarcade-mcp.mjs --help
```

## License

MIT
