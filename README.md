# mcp-to-pw

Zero-dependency CLI that compiles recorded MCP browser/tool-call JSON logs into clean, deterministic Playwright `.spec.ts` tests.

```bash
npx mcp-to-pw compile ./events.json "login flow" > login.spec.ts
```

## License

MIT
