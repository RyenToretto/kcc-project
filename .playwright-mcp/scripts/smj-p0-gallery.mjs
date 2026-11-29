/**
 * 甜面将 P0 皮肤广场：加载 / 分类 / 激励 / 下载 / 装备 / 重置
 *
 *   node .playwright-mcp/scripts/smj-p0-gallery.mjs
 */
import {
  attachConsoleGuards,
  connect,
  filterBenignConsole,
  outDir,
  shot,
  writeReport,
} from './_helpers.mjs'

const TOPIC = 'smj-p0-gallery'
const BASE = process.env.SMJ_BASE || 'http://127.0.0.1:5177/client/'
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
  // 干净会话：清空本页 storage
  await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await page.evaluate(() => localStorage.clear())
  await page.reload({ waitUntil: 'networkidle', timeout: 60000 })
  await page.locator('#grid .card').first().waitFor({ state: 'visible', timeout: 15000 })

  const status0 = await page.locator('#status').innerText()
  if (/已加载\s+\d+\s+件/.test(status0)) pass('01 加载 manifest 与官方皮肤', status0)
  else fail('01 加载失败', status0)
  await shot(page, out, '01-loaded')

  // 分类 Tab：背景
  await page.locator('#tabs .tab', { hasText: '背景' }).click()
  await page.waitForTimeout(300)
  const bgCards = await page.locator('#grid .card').count()
  if (bgCards >= 1) pass('02 切换「背景」分类', `cards=${bgCards}`)
  else fail('02 背景分类无卡片')
  await shot(page, out, '02-tab-background')

  // 全部 → 找需广告的卡（非已拥有）
  await page.locator('#tabs .tab', { hasText: '全部' }).click()
  await page.waitForTimeout(200)

  // 激励视频 +1
  const badgeBefore = await page.locator('#ticketBadge').innerText()
  await page.locator('#btnWatchAd').click()
  await page.waitForTimeout(800)
  const badgeAfter = await page.locator('#ticketBadge').innerText()
  const ticketsAfter = Number((badgeAfter.match(/(\d+)/) || [])[1] || 0)
  if (ticketsAfter >= 1) pass('03 看激励获得下载权', `${badgeBefore} → ${badgeAfter}`)
  else fail('03 下载权未增加', badgeAfter)
  await shot(page, out, '03-after-ad')

  // 打开一张「需广告」卡并下载
  const paidCard = page.locator('#grid .card').filter({ hasText: '需广告' }).first()
  const paidCount = await paidCard.count()
  if (!paidCount) {
    fail('04 无「需广告」皮肤可测')
  } else {
    await paidCard.click()
    await page.locator('#dlg').waitFor({ state: 'visible', timeout: 5000 })
    await shot(page, out, '04-dlg-preview')
    await page.locator('#dlgDownload').click()
    await page.waitForTimeout(400)
    const st = await page.locator('#status').innerText()
    if (/已下载/.test(st)) pass('04 消耗下载权并入库', st)
    else fail('04 下载未成功', st)
  }

  // 装备：打开背景类已拥有卡 → 装备
  await page.locator('#tabs .tab', { hasText: '背景' }).click()
  await page.waitForTimeout(200)
  const ownedBg = page.locator('#grid .card').filter({ hasText: '已拥有' }).first()
  await ownedBg.click()
  await page.locator('#dlg').waitFor({ state: 'visible', timeout: 5000 })
  await page.locator('#dlgEquip').click()
  await page.waitForTimeout(400)
  const equipSt = await page.locator('#status').innerText()
  if (/已装备/.test(equipSt)) pass('05 装备背景到槽位', equipSt)
  else fail('05 装备失败', equipSt)
  await shot(page, out, '05-equipped')

  // 重置
  await page.locator('#btnReset').click()
  await page.waitForTimeout(400)
  const resetSt = await page.locator('#status').innerText()
  const ticketsReset = await page.locator('#ticketBadge').innerText()
  if (/已重置/.test(resetSt) && /下载权 0/.test(ticketsReset)) {
    pass('06 清空本地进度', `${resetSt} | ${ticketsReset}`)
  } else fail('06 重置异常', `${resetSt} | ${ticketsReset}`)
  await shot(page, out, '06-reset')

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
  console.log(report.ok ? 'REPORT_OK' : 'REPORT_FAIL')
  await context.close().catch(() => {})
  process.exit(exitCode)
}
