import {
  createSparse,
  imageRgbaToCells,
  renderPerlerSheet,
  sparseGet,
  sparseSet,
  sparseToSheet,
  sheetIntoSparse,
} from './perler-sheet.js'

const IDENTITY_KEY = 'smj_identity_v1'
const CREATOR_WHITELIST = ['小小山将将']
const DEFAULT_IDENTITY = '小小山将将'

const CREATE_TYPES = [
  {
    id: 'perler',
    label: '拼豆',
    hint: '无限画布：滚轮缩放 / 空格或中键平移 / 左键点涂；可上传图片自动量化填格',
  },
  { id: 'icon', label: '图标', hint: '模板 128² · 面少、点/印章为主', slot: 'ico_*' },
  { id: 'frame', label: '边框', hint: '线为主 · 角饰点', slot: 'frame_*' },
  { id: 'background', label: '背景', hint: '面为主 · 可加点缀点', slot: 'bg_*' },
  { id: 'ui_panel', label: '面板', hint: '面 + 线分区', slot: 'panel_*' },
  { id: 'character_part', label: '角色', hint: '面→线→点 · 必带锚点', slot: 'part_*' },
  { id: 'clothing', label: '服装', hint: '面裙线褶 · 点扣饰', slot: 'cloth_*' },
]

/** 对齐参考说明书常见色号（可扩展） */
const DEFAULT_PALETTE = [
  { id: 'H7', hex: '#1a1210', name: '黑' },
  { id: 'M7', hex: '#6b5a52', name: '深灰褐' },
  { id: 'H2', hex: '#fff8f0', name: '米白' },
  { id: 'F24', hex: '#e8789a', name: '玫粉' },
  { id: 'G17', hex: '#7a4a2a', name: '褐' },
  { id: 'E6', hex: '#ff6b9a', name: '亮粉' },
  { id: 'M4', hex: '#d2b48c', name: '浅驼' },
  { id: 'B12', hex: '#3d6b4f', name: '叶绿' },
  { id: 'F9', hex: '#f2a0b4', name: '浅粉' },
  { id: 'B17', hex: '#8fbf5a', name: '芽绿' },
  { id: 'E15', hex: '#f0b090', name: '桃' },
  { id: 'F14', hex: '#f5c4d0', name: '淡粉' },
  { id: 'M11', hex: '#7a4a6a', name: '紫褐' },
  { id: 'F21', hex: '#f8d5de', name: '极淡粉' },
  { id: 'H4', hex: '#c8c0bc', name: '浅灰' },
]

const $ = (id) => document.getElementById(id)

let activeType = 'perler'
let brushId = 'F24'
let erasing = false
/** @type {ReturnType<typeof createSparse> | null} */
let sparse = null
let painting = false
let panning = false
let spaceDown = false
let lastPan = null
let view = { scale: 22, ox: 0, oy: 0 }
let raf = 0

function isCreator() {
  let name = localStorage.getItem(IDENTITY_KEY)
  if (name === null || name === '') {
    name = DEFAULT_IDENTITY
    localStorage.setItem(IDENTITY_KEY, name)
  }
  return CREATOR_WHITELIST.includes(name)
}

function hexOf(id) {
  return sparse.palette.find((p) => p.id === id)?.hex || '#ddd'
}

function renderTypeNav() {
  const nav = $('typeNav')
  nav.innerHTML = ''
  for (const t of CREATE_TYPES) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = `tab${t.id === activeType ? ' active' : ''}`
    btn.textContent = t.label
    btn.onclick = () => {
      activeType = t.id
      renderTypeNav()
      showStudio()
    }
    nav.appendChild(btn)
  }
}

function showStudio() {
  const t = CREATE_TYPES.find((x) => x.id === activeType)
  $('typeHint').textContent = t?.hint || ''
  const isPerler = activeType === 'perler'
  $('perlerStudio').hidden = !isPerler
  $('genericStudio').hidden = isPerler
  if (isPerler) {
    ensurePerler()
    scheduleDraw()
    refreshLive()
  } else {
    $('genericTitle').textContent = `${t.label} · 点线面`
    $('genericDesc').textContent = t.hint
    $('genericSlot').textContent = `发布槽位约定：${t.slot || '—'}`
  }
}

function ensurePerler() {
  if (sparse) return
  sparse = createSparse(DEFAULT_PALETTE)
  const sel = $('paletteSelect')
  sel.innerHTML = ''
  for (const p of DEFAULT_PALETTE) {
    const opt = document.createElement('option')
    opt.value = p.id
    opt.textContent = `${p.id} ${p.name || ''}`
    sel.appendChild(opt)
  }
  sel.value = brushId
  sel.onchange = () => {
    brushId = sel.value
    erasing = false
  }
  resizeCanvas()
  bindCanvas()
}

function canvasEl() {
  return /** @type {HTMLCanvasElement} */ ($('editorCanvas'))
}

function resizeCanvas() {
  const canvas = canvasEl()
  const rect = canvas.getBoundingClientRect()
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.max(320, Math.floor(rect.width * dpr))
  canvas.height = Math.max(240, Math.floor(rect.height * dpr))
  scheduleDraw()
}

function screenToCell(clientX, clientY) {
  const canvas = canvasEl()
  const rect = canvas.getBoundingClientRect()
  const x = ((clientX - rect.left) / rect.width) * canvas.width
  const y = ((clientY - rect.top) / rect.height) * canvas.height
  const c = Math.floor((x - view.ox) / view.scale)
  const r = Math.floor((y - view.oy) / view.scale)
  return { c, r }
}

function paintAt(clientX, clientY) {
  const { c, r } = screenToCell(clientX, clientY)
  sparseSet(sparse, c, r, erasing ? null : brushId)
  scheduleDraw()
  refreshLive()
}

function scheduleDraw() {
  if (raf) return
  raf = requestAnimationFrame(() => {
    raf = 0
    drawCanvas()
  })
}

function drawCanvas() {
  const canvas = canvasEl()
  const ctx = canvas.getContext('2d')
  if (!ctx || !sparse) return
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  const cell = view.scale
  const startC = Math.floor(-view.ox / cell) - 1
  const startR = Math.floor(-view.oy / cell) - 1
  const endC = Math.ceil((canvas.width - view.ox) / cell) + 1
  const endR = Math.ceil((canvas.height - view.oy) / cell) + 1

  for (let r = startR; r <= endR; r += 1) {
    for (let c = startC; c <= endC; c += 1) {
      const x = view.ox + c * cell
      const y = view.oy + r * cell
      const id = sparseGet(sparse, c, r)
      if (id) {
        ctx.fillStyle = hexOf(id)
        ctx.fillRect(x, y, cell, cell)
        if (cell >= 14) {
          ctx.fillStyle = contrastFor(hexOf(id))
          ctx.font = `${Math.max(8, Math.floor(cell * 0.38))}px ui-monospace, monospace`
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillText(id, x + cell / 2, y + cell / 2)
        }
      } else {
        ctx.strokeStyle = 'rgba(0,0,0,0.06)'
        ctx.strokeRect(x + 0.5, y + 0.5, cell - 1, cell - 1)
      }
    }
  }
}

function contrastFor(hex) {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? [...h].map((c) => c + c).join('') : h
  const n = parseInt(full.slice(0, 6), 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.55 ? '#fff8f0' : '#1a1210'
}

function refreshLive() {
  if (!sparse) return
  const sheet = sparseToSheet(sparse, 0)
  // 空画布给一个占位说明书
  if (!sparse.map.size) {
    renderPerlerSheet($('liveSheet'), {
      cols: 8,
      rows: 8,
      palette: sparse.palette,
      cells: Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => null)),
    })
    return
  }
  renderPerlerSheet($('liveSheet'), sheet)
}

function bindCanvas() {
  const canvas = canvasEl()
  if (canvas.dataset.bound === '1') return
  canvas.dataset.bound = '1'

  canvas.addEventListener('mousedown', (e) => {
    if (e.button === 1 || (e.button === 0 && spaceDown)) {
      panning = true
      lastPan = { x: e.clientX, y: e.clientY }
      e.preventDefault()
      return
    }
    if (e.button !== 0) return
    painting = true
    paintAt(e.clientX, e.clientY)
  })
  window.addEventListener('mousemove', (e) => {
    if (panning && lastPan) {
      const canvas = canvasEl()
      const rect = canvas.getBoundingClientRect()
      const dx = ((e.clientX - lastPan.x) / rect.width) * canvas.width
      const dy = ((e.clientY - lastPan.y) / rect.height) * canvas.height
      view.ox += dx
      view.oy += dy
      lastPan = { x: e.clientX, y: e.clientY }
      scheduleDraw()
      return
    }
    if (painting) paintAt(e.clientX, e.clientY)
  })
  window.addEventListener('mouseup', () => {
    painting = false
    panning = false
    lastPan = null
  })
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      const before = screenToCell(e.clientX, e.clientY)
      const factor = e.deltaY < 0 ? 1.1 : 0.9
      view.scale = Math.min(64, Math.max(6, view.scale * factor))
      const canvas = canvasEl()
      const rect = canvas.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * canvas.width
      const y = ((e.clientY - rect.top) / rect.height) * canvas.height
      view.ox = x - before.c * view.scale - view.scale / 2
      view.oy = y - before.r * view.scale - view.scale / 2
      scheduleDraw()
    },
    { passive: false },
  )
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
      spaceDown = true
      e.preventDefault()
    }
  })
  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space') spaceDown = false
  })
  window.addEventListener('resize', () => resizeCanvas())
}

async function importImageFile(file) {
  const cols = Number($('importCols').value) || 32
  const url = URL.createObjectURL(file)
  try {
    const img = await loadImage(url)
    const rows = Math.max(8, Math.round((img.height / img.width) * cols))
    const off = document.createElement('canvas')
    off.width = cols
    off.height = rows
    const ctx = off.getContext('2d')
    ctx.clearRect(0, 0, cols, rows)
    ctx.drawImage(img, 0, 0, cols, rows)
    const { data } = ctx.getImageData(0, 0, cols, rows)
    const cells = imageRgbaToCells(data, cols, rows, sparse.palette, 28)
    sheetIntoSparse({ cols, rows, palette: sparse.palette, cells }, sparse, 0, 0)
    view.scale = Math.min(28, Math.max(10, Math.floor(420 / Math.max(cols, rows))))
    view.ox = 40
    view.oy = 40
    scheduleDraw()
    refreshLive()
    $('typeHint').textContent = `已从图生成 ${cols}×${rows} 格（最近色号量化）；可继续手涂微调`
  } finally {
    URL.revokeObjectURL(url)
  }
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('图片加载失败'))
    img.src = src
  })
}

function boot() {
  if (!isCreator()) {
    $('gateMsg').hidden = false
    $('studio').hidden = true
    return
  }
  $('gateMsg').hidden = true
  $('studio').hidden = false
  renderTypeNav()
  showStudio()

  $('btnPaint').onclick = () => {
    erasing = false
  }
  $('btnEraser').onclick = () => {
    erasing = true
  }
  $('btnClear').onclick = () => {
    sparse.map.clear()
    scheduleDraw()
    refreshLive()
  }
  $('fileImage').onchange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    await importImageFile(file)
    e.target.value = ''
  }
}

boot()
