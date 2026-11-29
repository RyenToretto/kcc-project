/**
 * 甜面将 P0 皮肤广场：加载 / 分类 / 激励 / 单件 / 套装 / 装备 / 重置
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
  await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await page.evaluate(() => localStorage.clear())
  await page.reload({ waitUntil: 'networkidle', timeout: 60000 })
  await page.locator('#grid .card').first().waitFor({ state: 'visible', timeout: 15000 })

  const status0 = await page.locator('#status').innerText()
  if (/已加载\s+\d+\s+件/.test(status0)) pass('01 加载 manifest 与官方皮肤', status0)
  else fail('01 加载失败', status0)
  await shot(page, out, '01-loaded')

  await page.locator('#tabs .tab', { hasText: '背景' }).click()
  await page.waitForTimeout(300)
  const bgCards = await page.locator('#grid .card').count()
  if (bgCards >= 1) pass('02 切换「背景」分类', `cards=${bgCards}`)
  else fail('02 背景分类无卡片')
  await shot(page, out, '02-tab-background')

  await page.locator('#tabs .tab', { hasText: '全部' }).click()
  await page.waitForTimeout(200)

  const badgeBefore = await page.locator('#ticketBadge').innerText()
  await page.locator('#btnWatchAd').click()
  await page.waitForTimeout(800)
  const badgeAfter = await page.locator('#ticketBadge').innerText()
  const ticketsAfter = Number((badgeAfter.match(/(\d+)/) || [])[1] || 0)
  if (ticketsAfter >= 1) pass('03 看激励获得下载权', `${badgeBefore} → ${badgeAfter}`)
  else fail('03 下载权未增加', badgeAfter)
  await shot(page, out, '03-after-ad')

  const paidCard = page.locator('#grid .card').filter({ hasText: '需广告' }).first()
  if (!(await paidCard.count())) {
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

  // 套装浏览 + 下载这一套（爆款边框套：奶油免费已有，金/酱需权）
  await page.locator('#modes .mode', { hasText: '套装' }).click()
  await page.waitForTimeout(300)
  const packCards = await page.locator('#grid .pack-card').count()
  if (packCards >= 1) pass('06 切换套装浏览', `packs=${packCards}`)
  else fail('06 套装列表为空')
  await shot(page, out, '06-pack-mode')

  // 攒够下载权：边框套通常还缺 2 个付费框
  for (let i = 0; i < 3; i += 1) {
    await page.locator('#btnWatchAd').click()
    await page.waitForTimeout(700)
  }

  const framePack = page.locator('#grid .pack-card').filter({ hasText: '爆款边框套' }).first()
  await framePack.click()
  await page.locator('#dlg').waitFor({ state: 'visible', timeout: 5000 })
  await shot(page, out, '07-pack-dlg')
  await page.locator('#dlgDownload').click()
  await page.waitForTimeout(400)
  const packSt = await page.locator('#status').innerText()
  if (/已下载套装/.test(packSt)) pass('07 下载这一套', packSt)
  else fail('07 套装下载失败', packSt)
  await shot(page, out, '08-pack-downloaded')

  const badgePack = await page.locator('#grid .pack-card').filter({ hasText: '爆款边框套' }).innerText()
  if (/套装已齐/.test(badgePack)) pass('08 套装进度已齐', badgePack.slice(0, 120))
  else fail('08 套装未显示已齐', badgePack.slice(0, 120))

  await page.locator('#btnReset').click()
  await page.waitForTimeout(400)
  const resetSt = await page.locator('#status').innerText()
  const ticketsReset = await page.locator('#ticketBadge').innerText()
  if (/已重置/.test(resetSt) && /下载权 0/.test(ticketsReset)) {
    pass('09 清空本地进度', `${resetSt} | ${ticketsReset}`)
  } else fail('09 重置异常', `${resetSt} | ${ticketsReset}`)
  await shot(page, out, '09-reset')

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
