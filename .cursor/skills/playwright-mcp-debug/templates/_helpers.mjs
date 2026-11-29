/**
 * Playwright CDP 共用工具（可复制到 .playwright-mcp/scripts/_helpers.mjs）
 */
import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/** 复制到 `.playwright-mcp/scripts/` 后，两级上溯即为仓库根 */
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
export const CDP = process.env.CDP_URL || 'http://127.0.0.1:9222'

export function outDir(topic) {
  return path.join(ROOT, '.playwright-mcp/logs', topic)
}

export async function connect(viewport = { width: 1280, height: 900 }) {
  const browser = await chromium.connectOverCDP(CDP)
  const storageState = await browser.contexts()[0]?.storageState().catch(() => undefined)
  const context = await browser.newContext({ storageState, viewport })
  // 诱饵页：降低其它自动化抢默认 context 的干扰
  await context.newPage()
  await new Promise((r) => setTimeout(r, 800))
  const page = await context.newPage()
  return { browser, context, page }
}

export async function shot(page, dir, name) {
  fs.mkdirSync(dir, { recursive: true })
  const file = path.join(dir, `${name}.png`)
  const client = await page.context().newCDPSession(page)
  const { data } = await client.send('Page.captureScreenshot', {
    format: 'png',
    fromSurface: true,
  })
  fs.writeFileSync(file, Buffer.from(data, 'base64'))
  await client.detach().catch(() => {})
  return file
}

export function attachConsoleGuards(page, report) {
  page.on('console', (msg) => {
    if (msg.type() === 'error') report.consoleErrors.push(msg.text())
  })
  page.on('pageerror', (err) => {
    report.pageErrors.push(String(err?.message || err))
  })
}

/** 过滤明显无害噪声；业务 error 仍应失败 */
export function filterBenignConsole(errors) {
  return errors.filter(
    (text) =>
      !/Download the React DevTools|Download the Vue Devtools|favicon\.ico|DEPRECATED/i.test(
        text,
      ),
  )
}

export function writeReport(dir, report) {
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'report.json'), JSON.stringify(report, null, 2))
}
