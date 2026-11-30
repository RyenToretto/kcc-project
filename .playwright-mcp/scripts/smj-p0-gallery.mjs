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
  await page.evaluate(() => {
    localStorage.clear()
    // 测激励扣权路径：今日免费用尽
    localStorage.setItem(
      'smj_daily_free_v1',
      JSON.stringify({ day: new Date().toISOString().slice(0, 10), used: 99 }),
    )
  })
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

  const ticketsMidBefore = await page.locator('#ticketBadge').innerText()
  await page.locator('#btnSkipAd').click()
  await page.waitForTimeout(700)
  const ticketsMidAfter = await page.locator('#ticketBadge').innerText()
  const skipSt = await page.locator('#status').innerText()
  if (/中途关闭/.test(skipSt) && ticketsMidBefore === ticketsMidAfter) {
    pass('03b 中途关闭不发奖', skipSt)
  } else fail('03b 中途关闭异常', `${skipSt} | ${ticketsMidBefore}→${ticketsMidAfter}`)

  const freeText = await page.locator('#freeBadge').innerText()
  if (/今日免费/.test(freeText)) pass('03c 每日免费额度展示', freeText)
  else fail('03c 免费额度缺失', freeText)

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
    if (/已下载|今日免费/.test(st)) pass('04 下载入库', st)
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

  // 拼豆说明书：色号格 + 材料清单
  await page.locator('#modes .mode', { hasText: '单件' }).click()
  await page.waitForTimeout(200)
  await page.locator('#tabs .tab', { hasText: '拼豆' }).click()
  await page.waitForTimeout(200)
  await page.locator('#grid .card').first().click()
  await page.locator('#dlg').waitFor({ state: 'visible', timeout: 5000 })
  await page.locator('#dlgPerler .perler-cell').first().waitFor({ state: 'visible', timeout: 8000 })
  const matHead = await page.locator('#dlgPerler .perler-materials-head').innerText()
  const cellText = await page.locator('#dlgPerler .perler-cell').filter({ hasText: /\w+/ }).first().innerText()
  if (/材料清单/.test(matHead) && /共\s*\d+\s*色/.test(matHead) && cellText.trim()) {
    pass('09 拼豆说明书色号+清单', `${matHead} | cell=${cellText}`)
  } else fail('09 拼豆说明书缺失', `${matHead} | ${cellText}`)
  await shot(page, out, '09-perler-sheet')
  await page.locator('#dlg button[value="cancel"]').click()
  await page.waitForTimeout(200)

  // 默认小山身份即有创作台；再测退出→游客→切回
  await page.goto(BASE, { waitUntil: 'networkidle', timeout: 60000 })
  await page.evaluate(() => localStorage.removeItem('smj_identity_v1'))
  await page.reload({ waitUntil: 'networkidle', timeout: 60000 })
  let createVisible = await page.locator('#btnCreate').isVisible()
  const idLabel = await page.locator('#identityLabel').innerText()
  if (createVisible && /创作者/.test(idLabel)) pass('10 默认小山身份与创作台', idLabel)
  else fail('10 默认身份异常', `${idLabel} create=${createVisible}`)
  await page.locator('#btnIdentity').click()
  await page.waitForTimeout(300)
  const afterExit = await page.locator('#identityLabel').innerText()
  const createHidden = await page.locator('#btnCreate').evaluate((el) => el.hasAttribute('hidden'))
  if (/游客/.test(afterExit) && createHidden) pass('10b 退出后隐藏创作台', afterExit)
  else fail('10b 退出后仍显示创作台', `${afterExit} hidden=${createHidden}`)
  await page.locator('#btnIdentity').click()
  await page.waitForTimeout(300)
  await shot(page, out, '10-creator-entry')
  await Promise.all([
    page.waitForURL(/create\.html/, { timeout: 15000 }),
    page.locator('#btnCreate').click(),
  ]).catch(async () => {
    await page.goto(new URL('create.html', BASE).href, {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    })
  })
  await page.locator('#typeNav .tab', { hasText: '拼豆' }).waitFor({ state: 'visible', timeout: 10000 })
  const types = await page.locator('#typeNav .tab').count()
  if (types >= 5) pass('11 创作台多类型入口', `types=${types}`)
  else fail('11 创作类型不足', `types=${types}`)
  await page.locator('#editorCanvas').waitFor({ state: 'visible', timeout: 5000 })
  const box = await page.locator('#editorCanvas').boundingBox()
  if (box) {
    await page.mouse.click(box.x + box.width * 0.4, box.y + box.height * 0.4)
    await page.waitForTimeout(200)
  }
  const liveMat = await page.locator('#liveSheet .perler-materials-head').innerText()
  if (/材料清单/.test(liveMat)) pass('12 无限画布点涂+实时清单', liveMat)
  else fail('12 实时清单缺失', liveMat)
  await shot(page, out, '11-create-perler')

  // 上传不透明色块图 → 自动量化填格
  const pngBuf = await page.evaluate(async () => {
    const c = document.createElement('canvas')
    c.width = 8
    c.height = 8
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#1a1210'
    ctx.fillRect(0, 0, 4, 8)
    ctx.fillStyle = '#e8789a'
    ctx.fillRect(4, 0, 4, 8)
    const blob = await new Promise((resolve) => c.toBlob(resolve, 'image/png'))
    const ab = await blob.arrayBuffer()
    return Array.from(new Uint8Array(ab))
  })
  await page.locator('#fileImage').setInputFiles({
    name: 'blocks.png',
    mimeType: 'image/png',
    buffer: Buffer.from(pngBuf),
  })
  await page.waitForTimeout(800)
  const hint = await page.locator('#typeHint').innerText()
  const afterImport = await page.locator('#liveSheet .perler-materials-head').innerText()
  if (/已从图生成/.test(hint) && /共\s*[1-9]\d*\s*色/.test(afterImport)) {
    pass('12b 上传图自动填格', `${hint} | ${afterImport}`)
  } else fail('12b 图转豆失败', `${hint} | ${afterImport}`)
  await shot(page, out, '12-import-image')

  await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await page.locator('#btnReset').click()
  await page.waitForTimeout(400)
  const resetSt = await page.locator('#status').innerText()
  const ticketsReset = await page.locator('#ticketBadge').innerText()
  if (/已重置/.test(resetSt) && /下载权 0/.test(ticketsReset)) {
    pass('13 清空本地进度', `${resetSt} | ${ticketsReset}`)
  } else fail('13 重置异常', `${resetSt} | ${ticketsReset}`)
  await shot(page, out, '13-reset')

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
