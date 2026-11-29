const STORAGE_KEY = 'smj_p0_state_v1'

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
let activeCategory = 'all'
/** @type {any} */
let selected = null

const $ = (id) => document.getElementById(id)

function assetUrl(file) {
  return `../assets/${file}`
}

function freeIds() {
  return new Set(manifest.assets.filter((a) => a.free).map((a) => a.id))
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

function refreshTicket() {
  $('ticketBadge').textContent = `下载权 ${tickets}`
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

function renderTabs() {
  const cats = ['all', ...new Set(manifest.assets.map((a) => a.category))]
  const tabs = $('tabs')
  tabs.innerHTML = ''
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
}

function renderGrid() {
  const grid = $('grid')
  grid.innerHTML = ''
  const list =
    activeCategory === 'all'
      ? manifest.assets
      : manifest.assets.filter((a) => a.category === activeCategory)
  for (const a of list) {
    const card = document.createElement('article')
    card.className = 'card'
    const isOwned = owned.has(a.id)
    card.innerHTML = `
      <img src="${assetUrl(a.file)}" alt="${a.name}" />
      <h3>${a.name}</h3>
      <div class="tag">${a.slot} · ${a.category}</div>
      <span class="badge ${isOwned ? 'owned' : ''}">${isOwned ? '已拥有' : a.free ? '免费' : '需广告'}</span>
    `
    card.onclick = () => openDlg(a)
    grid.appendChild(card)
  }
}

function openDlg(a) {
  selected = a
  $('dlgTitle').textContent = a.name
  $('dlgImg').src = assetUrl(a.file)
  $('dlgDesc').textContent = `${a.category} / ${a.slot} · 作者 ${a.author}${
    owned.has(a.id) ? ' · 已在库中' : a.free ? ' · 免费可领' : ' · 需消耗下载权'
  }`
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
  if (tickets <= 0) return 'need_ad'
  tickets -= 1
  owned.add(id)
  refreshTicket()
  saveState()
  return 'ok'
}

function equipSelected() {
  if (!selected) return
  if (!owned.has(selected.id)) {
    setStatus('请先下载再装备')
    return
  }
  equip[selected.slot] = selected.id
  saveState()
  applyStage()
  setStatus(`已装备 ${selected.name} → ${selected.slot}`)
  renderGrid()
}

$('dlg').addEventListener('close', () => {
  const v = $('dlg').returnValue
  if (v === 'download' && selected) {
    const r = takeAsset(selected.id)
    if (r === 'need_ad') setStatus('下载权不足，请先看激励视频')
    else if (r === 'owned') setStatus('已在库中')
    else {
      setStatus(`已下载 ${selected.name}`)
      renderGrid()
    }
  }
  if (v === 'equip') equipSelected()
})

$('btnWatchAd').onclick = () => watchAd(true)
$('btnReset').onclick = () => {
  localStorage.removeItem(STORAGE_KEY)
  owned = new Set()
  equip = {}
  tickets = 0
  seedDefaults()
  refreshTicket()
  applyStage()
  renderGrid()
  setStatus('已重置为官方免费皮')
}

async function main() {
  const res = await fetch('../assets/manifest.json')
  manifest = await res.json()
  loadState()
  seedDefaults()
  refreshTicket()
  applyStage()
  renderTabs()
  renderGrid()
  setStatus(`已加载 ${manifest.assets.length} 件官方皮肤`)
}

main().catch((err) => {
  console.error(err)
  setStatus('加载失败：请用本地静态服务打开 client（见 LOCAL_TEST.md）')
})
