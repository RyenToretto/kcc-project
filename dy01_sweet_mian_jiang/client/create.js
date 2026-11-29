import { emptySheet, renderPerlerSheet } from './perler-sheet.js'

const IDENTITY_KEY = 'smj_identity_v1'
const CREATOR_WHITELIST = ['小小山将将']

const CREATE_TYPES = [
  {
    id: 'perler',
    label: '拼豆',
    hint: '点阵 + 色号色板；右侧实时说明书（格内色号 + 材料清单）',
  },
  { id: 'icon', label: '图标', hint: '模板 128² · 面少、点/印章为主', slot: 'ico_*' },
  { id: 'frame', label: '边框', hint: '线为主 · 角饰点', slot: 'frame_*' },
  { id: 'background', label: '背景', hint: '面为主 · 可加点缀点', slot: 'bg_*' },
  { id: 'ui_panel', label: '面板', hint: '面 + 线分区', slot: 'panel_*' },
  { id: 'character_part', label: '角色', hint: '面→线→点 · 必带锚点', slot: 'part_*' },
  { id: 'clothing', label: '服装', hint: '面裙线褶 · 点扣饰', slot: 'cloth_*' },
]

const DEFAULT_PALETTE = [
  { id: 'H7', hex: '#1a1210', name: '黑' },
  { id: 'F24', hex: '#e8789a', name: '玫粉' },
  { id: 'F9', hex: '#f2a0b4', name: '浅粉' },
  { id: 'H2', hex: '#fff8f0', name: '米白' },
  { id: 'B12', hex: '#3d6b4f', name: '叶绿' },
  { id: 'D4', hex: '#d4a017', name: '金' },
  { id: 'C4', hex: '#c4783a', name: '焦糖' },
]

const $ = (id) => document.getElementById(id)

let activeType = 'perler'
let brushId = 'F24'
let erasing = false
/** @type {any} */
let sheet = null
let painting = false

function isCreator() {
  const name = localStorage.getItem(IDENTITY_KEY) || '游客'
  return CREATOR_WHITELIST.includes(name)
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
    paintEditor()
    refreshLive()
  } else {
    $('genericTitle').textContent = `${t.label} · 点线面`
    $('genericDesc').textContent = t.hint
    $('genericSlot').textContent = `发布槽位约定：${t.slot || '—'}`
  }
}

function ensurePerler() {
  if (sheet) return
  sheet = emptySheet(12, 12, DEFAULT_PALETTE)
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
}

function paintEditor() {
  const host = $('editorGrid')
  host.innerHTML = ''
  host.style.gridTemplateColumns = `repeat(${sheet.cols}, minmax(0, 1fr))`
  const hexOf = (id) => sheet.palette.find((p) => p.id === id)?.hex || '#ddd'

  for (let r = 0; r < sheet.rows; r += 1) {
    for (let c = 0; c < sheet.cols; c += 1) {
      const cell = document.createElement('div')
      cell.className = 'editor-cell'
      const id = sheet.cells[r][c]
      if (id) {
        cell.classList.add('filled')
        cell.style.background = hexOf(id)
      }
      const apply = () => {
        sheet.cells[r][c] = erasing ? null : brushId
        paintEditor()
        refreshLive()
      }
      cell.onmousedown = (e) => {
        e.preventDefault()
        painting = true
        apply()
      }
      cell.onmouseenter = () => {
        if (painting) apply()
      }
      host.appendChild(cell)
    }
  }
}

function refreshLive() {
  renderPerlerSheet($('liveSheet'), sheet)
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

  $('btnEraser').onclick = () => {
    erasing = true
  }
  $('btnClear').onclick = () => {
    sheet = emptySheet(sheet.cols, sheet.rows, sheet.palette)
    paintEditor()
    refreshLive()
  }
  window.addEventListener('mouseup', () => {
    painting = false
  })
}

boot()
