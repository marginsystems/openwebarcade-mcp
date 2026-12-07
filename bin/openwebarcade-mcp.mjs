#!/usr/bin/env node
import { DEFAULT_MCP_URL, PACKAGE_VERSION, resolveConfig, runStdioBridge } from "../src/bridge.mjs";

const HELP = `openwebarcade-mcp v${PACKAGE_VERSION}
Stdio MCP bridge for Open Web Arcade (${DEFAULT_MCP_URL})

Usage:
  npx -y openwebarcade-mcp [--url <url>]

Environment:
  OPENWEBARCADE_URL           Override the MCP endpoint URL (default: ${DEFAULT_MCP_URL})
  OPENWEBARCADE_RELEASE_KEY   Optional release key (owa_rk_...) sent as Authorization: Bearer for ship_version, check_version and edit_listing

Clients that support remote Streamable HTTP servers can connect to ${DEFAULT_MCP_URL} directly.
Submitting a new game needs no account or API key.
`;

try {
  const cfg = resolveConfig({ argv: process.argv.slice(2), env: process.env });
  if (cfg.showHelp) process.stderr.write(HELP);
  else if (cfg.showVersion) process.stdout.write(`${PACKAGE_VERSION}\n`);
  else await runStdioBridge({ input: process.stdin, output: process.stdout, errorOut: process.stderr, url: cfg.url, releaseKey: cfg.releaseKey });
} catch (err) {
  process.stderr.write(`openwebarcade-mcp: ${err instanceof Error ? err.message : String(err)}\n`);
  process.exitCode = 1;
}
