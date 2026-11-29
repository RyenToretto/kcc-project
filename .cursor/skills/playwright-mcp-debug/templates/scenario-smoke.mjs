/**
 * 场景冒烟模板：复制到 .playwright-mcp/scripts/<topic>.mjs 后改 BASE / 断言
 *
 *   node .playwright-mcp/scripts/<topic>.mjs
 */
import path from 'node:path'
import {
  attachConsoleGuards,
  connect,
  filterBenignConsole,
  outDir,
  shot,
  writeReport,
} from './_helpers.mjs'

const TOPIC = 'example-smoke'
const BASE = process.env.APP_BASE || 'http://127.0.0.1:5177/'
const out = outDir(TOPIC)

const report = { ok: false, checks: [], consoleErrors: [], pageErrors: [] }
let exitCode = 0

function pass(message, detail = '') {
  report.checks.push({ ok: true, message, detail: String(detail).slice(0, 400) })
  console.log(`PASS ${message}${detail ? ` — ${detail}` : ''}`)
}
function fail(message, detail = '') {
  exitCode = 1
  report.checks.push({ ok: false, message, detail: String(detail).slice(0, 400) })
  console.error(`FAIL ${message}${detail ? ` — ${detail}` : ''}`)
}

const { context, page } = await connect()
attachConsoleGuards(page, report)

try {
  await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await page.waitForTimeout(500)
  await shot(page, out, '01-loaded')
  pass('01 页面已加载', page.url())

  const bad = filterBenignConsole(report.consoleErrors)
  if (!bad.length && !report.pageErrors.length) pass('99 无异常 console/pageerror')
  else fail('99 存在异常', JSON.stringify({ bad, pageErrors: report.pageErrors }))

  report.ok = exitCode === 0
} catch (error) {
  exitCode = 1
  report.ok = false
  report.crash = String(error?.stack || error)
  await shot(page, out, '99-crash').catch(() => {})
  console.error(report.crash)
} finally {
  writeReport(out, report)
  await context.close().catch(() => {})
  process.exit(exitCode)
}
