import { renderPerlerSheet } from './perler-sheet.js'

const STORAGE_KEY = 'smj_p0_state_v1'
const IDENTITY_KEY = 'smj_identity_v1'
const FREE_KEY = 'smj_daily_free_v1'
const CREATOR_WHITELIST = ['小小山将将']
/** 本地 P0 默认即以小山身份进入（可退出） */
const DEFAULT_IDENTITY = '小小山将将'
/** 每日免费下载次数（不耗下载权） */
const DAILY_FREE_N = 1

const CATEGORY_LABELS = {
  all: '全部',
  icon: '图标',
  frame: '边框',
  background: '背景',
  ui_panel: '面板',
  character_part: '角色',
  clothing: '服装',
  perler: '拼豆',
}

/** @type {any} */
let manifest = null
/** @type {Set<string>} */
let owned = new Set()
/** @type {Record<string, string>} */
let equip = {}
let tickets = 0
/** @type {'asset' | 'pack'} */
let browseMode = 'asset'
let activeCategory = 'all'
let activeProjectId = 'all'
/** @type {any} */
let selectedAsset = null
/** @type {any} */
let selectedPack = null
/** @type {string} */
let displayName = DEFAULT_IDENTITY

const $ = (id) => document.getElementById(id)

function isCreator() {
  return CREATOR_WHITELIST.includes(displayName)
}

function loadIdentity() {
  const saved = localStorage.getItem(IDENTITY_KEY)
  // 显式存过「游客」则尊重；未存过则默认小山并落盘
  if (saved === null || saved === '') {
    displayName = DEFAULT_IDENTITY
    saveIdentity()
  } else {
    displayName = saved
  }
}

function saveIdentity() {
  localStorage.setItem(IDENTITY_KEY, displayName)
}

function refreshIdentityUi() {
  const creator = isCreator()
  $('identityLabel').textContent = creator ? `创作者：${displayName}` : '游客模式'
  const createBtn = $('btnCreate')
  createBtn.hidden = !creator
  createBtn.setAttribute('aria-hidden', creator ? 'false' : 'true')
  if (!creator) createBtn.setAttribute('hidden', '')
  else createBtn.removeAttribute('hidden')
  $('btnIdentity').textContent = creator ? '退出创作身份' : '切换为小山创作身份'
}

function assetUrl(file) {
  return `../assets/${file}`
}

function freeIds() {
  return new Set(manifest.assets.filter((a) => a.free).map((a) => a.id))
}

function projectName(projectId) {
  return manifest.projects.find((p) => p.id === projectId)?.name || projectId
}

function assetsOfPack(pack) {
  return pack.assetIds
    .map((id) => manifest.assets.find((a) => a.id === id))
    .filter(Boolean)
}

function packProgress(pack) {
  const list = assetsOfPack(pack)
  const have = list.filter((a) => owned.has(a.id)).length
  return { total: list.length, have, missing: list.filter((a) => !owned.has(a.id)) }
}

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    if (!raw) return
    owned = new Set(raw.owned || [])
    equip = raw.equip || {}
    tickets = raw.tickets || 0
  } catch {
    /* ignore */
  }
}

function saveState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ owned: [...owned], equip, tickets }),
  )
}

function seedDefaults() {
  for (const id of freeIds()) owned.add(id)
  if (!equip.bg_main && owned.has('bg_hall')) equip.bg_main = 'bg_hall'
  if (!equip.frame_avatar && owned.has('frame_cream')) equip.frame_avatar = 'frame_cream'
  saveState()
}

function setStatus(msg) {
  $('status').textContent = msg
}

function todayStr() {
  return new Date().toISOString().slice(0, 10)
}

function loadFreeState() {
  try {
    const raw = JSON.parse(localStorage.getItem(FREE_KEY) || 'null')
    if (!raw || raw.day !== todayStr()) return { day: todayStr(), used: 0 }
    return { day: raw.day, used: Number(raw.used) || 0 }
  } catch {
    return { day: todayStr(), used: 0 }
  }
}

function saveFreeState(st) {
  localStorage.setItem(FREE_KEY, JSON.stringify(st))
}

function freeLeft() {
  const st = loadFreeState()
  return Math.max(0, DAILY_FREE_N - st.used)
}

function consumeFree() {
  const st = loadFreeState()
  st.day = todayStr()
  st.used += 1
  saveFreeState(st)
  refreshFreeBadge()
}

function refreshTicket() {
  $('ticketBadge').textContent = `下载权 ${tickets}`
}

function refreshFreeBadge() {
  $('freeBadge').textContent = `今日免费 ${freeLeft()}`
}

function applyStage() {
  const bgId = equip.bg_main
  const frameId = equip.frame_avatar
  const bg = manifest.assets.find((a) => a.id === bgId)
  const frame = manifest.assets.find((a) => a.id === frameId)
  const stageBg = $('stageBg')
  if (bg) stageBg.style.backgroundImage = `url("${assetUrl(bg.file)}")`
  const img = $('frameOverlay')
  if (frame) {
    img.src = assetUrl(frame.file)
    img.style.display = 'block'
  } else {
    img.style.display = 'none'
  }
}

function renderModes() {
  const modes = $('modes')
  modes.innerHTML = ''
  for (const [id, label] of [
    ['asset', '单件'],
    ['pack', '套装'],
  ]) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = `mode${browseMode === id ? ' active' : ''}`
    btn.textContent = label
    btn.dataset.mode = id
    btn.onclick = () => {
      browseMode = /** @type {'asset' | 'pack'} */ (id)
      selectedAsset = null
      selectedPack = null
      renderModes()
      renderTabs()
      renderGrid()
    }
    modes.appendChild(btn)
  }
}

function renderTabs() {
  const tabs = $('tabs')
  tabs.innerHTML = ''
  if (browseMode === 'asset') {
    const cats = ['all', ...new Set(manifest.assets.map((a) => a.category))]
    for (const c of cats) {
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = `tab${c === activeCategory ? ' active' : ''}`
      btn.textContent = CATEGORY_LABELS[c] || c
      btn.onclick = () => {
        activeCategory = c
        renderTabs()
        renderGrid()
      }
      tabs.appendChild(btn)
    }
    return
  }
  const projects = [{ id: 'all', name: '全部项目' }, ...manifest.projects]
  for (const p of projects) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = `tab${p.id === activeProjectId ? ' active' : ''}`
    btn.textContent = p.name
    btn.onclick = () => {
      activeProjectId = p.id
      renderTabs()
      renderGrid()
    }
    tabs.appendChild(btn)
  }
}

function renderGrid() {
  const grid = $('grid')
  grid.innerHTML = ''
  if (browseMode === 'pack') {
    renderPackGrid(grid)
    return
  }
  const list =
    activeCategory === 'all'
      ? manifest.assets
      : manifest.assets.filter((a) => a.category === activeCategory)
  for (const a of list) {
    const card = document.createElement('article')
    card.className = 'card'
    card.dataset.assetId = a.id
    const isOwned = owned.has(a.id)
    card.innerHTML = `
      <img src="${assetUrl(a.file)}" alt="${a.name}" />
      <h3>${a.name}</h3>
      <div class="tag">${a.slot} · ${a.category}</div>
      <span class="badge ${isOwned ? 'owned' : ''}">${isOwned ? '已拥有' : a.free ? '免费' : '需广告'}</span>
    `
    card.onclick = () => openAssetDlg(a)
    grid.appendChild(card)
  }
}

function renderPackGrid(grid) {
  const packs =
    activeProjectId === 'all'
      ? manifest.packs
      : manifest.packs.filter((p) => p.projectId === activeProjectId)
  for (const pack of packs) {
    const list = assetsOfPack(pack)
    const { total, have, missing } = packProgress(pack)
    const cover = list[0]
    const paidNeed = missing.filter((a) => !a.free).length
    const card = document.createElement('article')
    card.className = 'card pack-card'
    card.dataset.packId = pack.id
    const badge =
      missing.length === 0
        ? '<span class="badge owned">套装已齐</span>'
        : paidNeed === 0
          ? '<span class="badge">免费可领</span>'
          : `<span class="badge">需 ${paidNeed} 下载权</span>`
    card.innerHTML = `
      <img src="${cover ? assetUrl(cover.file) : ''}" alt="${pack.name}" />
      <h3>${pack.name}</h3>
      <div class="tag">${projectName(pack.projectId)} · ${have}/${total}</div>
      ${badge}
    `
    card.onclick = () => openPackDlg(pack)
    grid.appendChild(card)
  }
}

async function openAssetDlg(a) {
  selectedAsset = a
  selectedPack = null
  $('dlgTitle').textContent = a.name
  $('dlgDesc').textContent = `${a.category} / ${a.slot} · 作者 ${a.author}${
    owned.has(a.id) ? ' · 已在库中' : a.free ? ' · 免费可领' : ' · 需消耗下载权'
  }`
  $('dlgDownload').textContent = '下载'
  $('dlgDownload').hidden = false
  $('dlgEquip').hidden = a.category === 'perler'
  const perlerBox = $('dlgPerler')
  perlerBox.hidden = true
  perlerBox.innerHTML = ''
  if (a.category === 'perler' && a.source) {
    $('dlgImg').style.display = 'none'
    try {
      const sheet = await (await fetch(assetUrl(a.source))).json()
      perlerBox.hidden = false
      renderPerlerSheet(perlerBox, sheet)
      $('dlgDesc').textContent += ' · 说明书：格内色号 + 材料清单'
    } catch (err) {
      console.error(err)
      $('dlgImg').src = assetUrl(a.file)
      $('dlgImg').style.display = 'block'
      $('dlgDesc').textContent += ' · 说明书加载失败，已回退静图'
    }
  } else {
    $('dlgImg').src = assetUrl(a.file)
    $('dlgImg').style.display = 'block'
  }
  $('dlg').showModal()
}

function openPackDlg(pack) {
  selectedPack = pack
  selectedAsset = null
  $('dlgPerler').hidden = true
  $('dlgPerler').innerHTML = ''
  const { total, have, missing } = packProgress(pack)
  const paidNeed = missing.filter((a) => !a.free).length
  const cover = assetsOfPack(pack)[0]
  $('dlgTitle').textContent = pack.name
  if (cover) {
    $('dlgImg').src = assetUrl(cover.file)
    $('dlgImg').style.display = 'block'
  } else {
    $('dlgImg').style.display = 'none'
  }
  $('dlgDesc').textContent = `${projectName(pack.projectId)} · 进度 ${have}/${total}${
    missing.length === 0
      ? ' · 已全部在库'
      : paidNeed === 0
        ? ' · 剩余均为免费件'
        : ` · 领取整套还需 ${paidNeed} 次下载权`
  }`
  $('dlgDownload').textContent = '下载这一套'
  $('dlgDownload').hidden = false
  $('dlgEquip').hidden = true
  $('dlg').showModal()
}

async function watchAd(ended = true) {
  setStatus('播放激励视频…')
  await new Promise((r) => setTimeout(r, 600))
  if (ended) {
    tickets += 1
    refreshTicket()
    saveState()
    setStatus('完整观看，获得 1 次下载权')
  } else {
    setStatus('中途关闭，不发奖')
  }
}

function takeAsset(id) {
  if (owned.has(id)) return 'owned'
  const asset = manifest.assets.find((a) => a.id === id)
  if (!asset) return 'missing'
  if (asset.free || freeIds().has(id)) {
    owned.add(id)
    saveState()
    return 'ok'
  }
  if (freeLeft() > 0) {
    consumeFree()
    owned.add(id)
    saveState()
    return 'ok_free'
  }
  if (tickets <= 0) return 'need_ad'
  tickets -= 1
  owned.add(id)
  refreshTicket()
  saveState()
  return 'ok'
}

/** 按件扣权领取整套；免费件不计权 */
function takePack(packId) {
  const pack = manifest.packs.find((p) => p.id === packId)
  if (!pack) return 'missing'
  const missing = assetsOfPack(pack).filter((a) => !owned.has(a.id))
  if (!missing.length) return 'owned'
  const paidNeed = missing.filter((a) => !a.free).length
  if (paidNeed > tickets) return 'need_ad'
  for (const a of missing) {
    if (!a.free) tickets -= 1
    owned.add(a.id)
  }
  refreshTicket()
  saveState()
  return 'ok'
}

function equipSelected() {
  if (!selectedAsset) return
  if (!owned.has(selectedAsset.id)) {
    setStatus('请先下载再装备')
    return
  }
  equip[selectedAsset.slot] = selectedAsset.id
  saveState()
  applyStage()
  setStatus(`已装备 ${selectedAsset.name} → ${selectedAsset.slot}`)
  renderGrid()
}

$('dlg').addEventListener('close', () => {
  const v = $('dlg').returnValue
  if (v === 'download' && selectedPack) {
    const r = takePack(selectedPack.id)
    if (r === 'need_ad') setStatus('下载权不足，请先看激励视频')
    else if (r === 'owned') setStatus('该套已全部在库')
    else {
      setStatus(`已下载套装 ${selectedPack.name}`)
      renderGrid()
    }
  } else if (v === 'download' && selectedAsset) {
    const r = takeAsset(selectedAsset.id)
    if (r === 'need_ad') setStatus('下载权不足，请先看激励视频')
    else if (r === 'owned') setStatus('已在库中')
    else if (r === 'ok_free') {
      setStatus(`已用今日免费次数下载 ${selectedAsset.name}`)
      renderGrid()
    } else {
      setStatus(`已下载 ${selectedAsset.name}`)
      renderGrid()
    }
  }
  if (v === 'equip') equipSelected()
})

$('btnWatchAd').onclick = () => watchAd(true)
$('btnSkipAd').onclick = () => watchAd(false)
$('btnIdentity').onclick = () => {
  displayName = isCreator() ? '游客' : '小小山将将'
  saveIdentity()
  refreshIdentityUi()
  setStatus(isCreator() ? '已切换为小山，可进创作台' : '已退出创作身份')
}
$('btnReset').onclick = () => {
  localStorage.removeItem(STORAGE_KEY)
  owned = new Set()
  equip = {}
  tickets = 0
  seedDefaults()
  refreshTicket()
  applyStage()
  renderModes()
  renderTabs()
  renderGrid()
  setStatus('已重置为官方免费皮')
}

async function main() {
  const res = await fetch('../assets/manifest.json')
  manifest = await res.json()
  loadIdentity()
  loadState()
  seedDefaults()
  refreshIdentityUi()
  refreshTicket()
  refreshFreeBadge()
  applyStage()
  renderModes()
  renderTabs()
  renderGrid()
  setStatus(`已加载 ${manifest.assets.length} 件 / ${manifest.packs.length} 套`)
}

main().catch((err) => {
  console.error(err)
  setStatus('加载失败：请用本地静态服务打开 client（见 LOCAL_TEST.md）')
})
