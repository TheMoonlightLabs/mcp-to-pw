export function compileToPlaywright(events, testName = 'recorded MCP workflow') {
  const list = Array.isArray(events) ? events : [];
  const lines = [
    `import { test, expect } from '@playwright/test';`,
    ``,
    `test(${JSON.stringify(testName)}, async ({ page }) => {`
  ];

  for (const ev of list) {
    if (!ev || typeof ev !== 'object') continue;
    const tool = String(ev.tool || ev.name || '');
    const args = (ev.arguments && typeof ev.arguments === 'object') ? ev.arguments : (ev.args || {});

    if (tool.includes('navigate') || tool.includes('goto')) {
      lines.push(`  await page.goto(${JSON.stringify(String(args.url || '/'))});`);
    } else if (tool.includes('click')) {
      lines.push(`  await page.locator(${JSON.stringify(String(args.selector || 'body'))}).click();`);
    } else if (tool.includes('fill') || tool.includes('type')) {
      lines.push(`  await page.locator(${JSON.stringify(String(args.selector || 'input'))}).fill(${JSON.stringify(String(args.value || args.text || ''))});`);
    } else if (tool.includes('assert') || tool.includes('expect')) {
      lines.push(`  await expect(page.locator(${JSON.stringify(String(args.selector || 'body'))})).toBeVisible();`);
    } else if (tool) {
      const safeTool = tool.replace(/[\r\n]+/g, ' ');
      lines.push(`  // Unmapped MCP tool: ${safeTool}`);
    }
  }

  lines.push(`});`, ``);
  return lines.join('\n');
}
