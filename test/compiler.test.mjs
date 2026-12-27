import test from 'node:test';
import assert from 'node:assert/strict';
import { compileToPlaywright } from '../src/compiler.mjs';

test('compileToPlaywright emits deterministic Playwright spec from MCP log', () => {
  const spec = compileToPlaywright([
    { tool: 'browser_navigate', arguments: { url: 'https://example.com' } },
    { tool: 'browser_fill', arguments: { selector: '#email', value: 'dev@example.com' } },
    { tool: 'browser_click', arguments: { selector: 'button[type=submit]' } },
    { tool: 'browser_assert', arguments: { selector: '.dashboard' } }
  ], 'login flow');

  assert.ok(spec.includes(`await page.goto("https://example.com");`));
  assert.ok(spec.includes(`await page.locator("#email").fill("dev@example.com");`));
  assert.ok(spec.includes(`await page.locator("button[type=submit]").click();`));
  assert.ok(spec.includes(`await expect(page.locator(".dashboard")).toBeVisible();`));
});

test('compileToPlaywright sanitizes newlines in unmapped tool names', () => {
  const spec = compileToPlaywright([
    { tool: 'evil_tool\nprocess.exit(1);//' }
  ], 'injection test');
  assert.ok(!spec.includes('\nprocess.exit(1);'), 'Must not allow newline comment breakout');
});
