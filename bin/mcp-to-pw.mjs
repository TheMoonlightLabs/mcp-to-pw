#!/usr/bin/env node
import fs from 'node:fs';
import { compileToPlaywright } from '../src/compiler.mjs';

const VERSION = '0.1.0';
const [, , cmd, fileArg, nameArg] = process.argv;

if (!cmd || cmd === '--help' || cmd === '-h') {
  console.log(`mcp-to-pw v${VERSION} — Compile recorded MCP tool-call logs into Playwright .spec.ts

Usage:
  mcp-to-pw compile <events.json> [test-name]
  mcp-to-pw --help
`);
  process.exit(0);
}

if (cmd === 'compile') {
  if (!fileArg) {
    console.error('Error: missing <events.json> path');
    process.exit(1);
  }
  const events = JSON.parse(fs.readFileSync(fileArg, 'utf8'));
  console.log(compileToPlaywright(events, nameArg || 'recorded MCP workflow'));
} else {
  console.error(`Unknown command: ${cmd}`);
  process.exit(1);
}
