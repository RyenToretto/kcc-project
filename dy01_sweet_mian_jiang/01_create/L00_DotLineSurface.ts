/**
 * [主题]: 点·线·面 图层模型（原创皮肤最小表达）
 * [难度]: Medium
 * [前置]: SKIN_TAXONOMY / DOT_LINE_SURFACE 文档
 *
 * 制作顺序建议：面 → 线 → 点；导出前三层合并栅格化。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type Vec2 = { x: number; y: number }

export type DotPrim = { kind: 'dot'; x: number; y: number; color: string; size: number }
export type LinePrim = { kind: 'line'; points: Vec2[]; color: string; width: number }
export type SurfacePrim = {
  kind: 'surface'
  /** 简单矩形面；后续可扩多边形 */
  x: number
  y: number
  w: number
  h: number
  color: string
}

export type Prim = DotPrim | LinePrim | SurfacePrim

export type SkinDraft = {
  category: string
  surfaces: SurfacePrim[]
  lines: LinePrim[]
  dots: DotPrim[]
}

export function createEmptyDraft(category: string): SkinDraft {
  return { category, surfaces: [], lines: [], dots: [] }
}

export function addSurface(d: SkinDraft, s: Omit<SurfacePrim, 'kind'>): void {
  d.surfaces.push({ kind: 'surface', ...s })
}

export function addLine(d: SkinDraft, l: Omit<LinePrim, 'kind'>): void {
  if (l.points.length < 2) throw new Error('线至少 2 个点')
  d.lines.push({ kind: 'line', ...l })
}

export function addDot(d: SkinDraft, p: Omit<DotPrim, 'kind'>): void {
  d.dots.push({ kind: 'dot', ...p })
}

/** 统计图元，供 UI 显示「点线面」完成度 */
export function layerStats(d: SkinDraft): { surface: number; line: number; dot: number } {
  return { surface: d.surfaces.length, line: d.lines.length, dot: d.dots.length }
}

/**
 * 拼豆：把点阵导出为网格着色（忽略线面或仅作外框）
 * cells[row][col] = color | null
 */
export function dotsToPerlerGrid(
  dots: DotPrim[],
  cols: number,
  rows: number,
): (string | null)[][] {
  const grid: (string | null)[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => null),
  )
  for (const d of dots) {
    const c = Math.min(cols - 1, Math.max(0, Math.floor(d.x * cols)))
    const r = Math.min(rows - 1, Math.max(0, Math.floor(d.y * rows)))
    grid[r][c] = d.color
  }
  return grid
}

/** 色号色板：创作与说明书共用；cells 只存 id */
export type PaletteColor = { id: string; hex: string; name?: string }

export type PerlerSheet = {
  cols: number
  rows: number
  palette: PaletteColor[]
  /** cells[r][c] = palette.id | null */
  cells: (string | null)[][]
}

export type MaterialStat = PaletteColor & { count: number }

export function emptyPerlerSheet(cols: number, rows: number, palette: PaletteColor[]): PerlerSheet {
  return {
    cols,
    rows,
    palette,
    cells: Array.from({ length: rows }, () => Array.from({ length: cols }, () => null)),
  }
}

export function materialStats(sheet: PerlerSheet): MaterialStat[] {
  const map = new Map<string, number>()
  for (const row of sheet.cells) {
    for (const id of row) {
      if (!id) continue
      map.set(id, (map.get(id) || 0) + 1)
    }
  }
  const stats: MaterialStat[] = []
  for (const p of sheet.palette) {
    const count = map.get(p.id) || 0
    if (count > 0) stats.push({ ...p, count })
  }
  for (const [id, count] of map) {
    if (!sheet.palette.some((p) => p.id === id)) {
      stats.push({ id, hex: '#888888', name: '未登记', count })
    }
  }
  return stats.sort((a, b) => b.count - a.count || a.id.localeCompare(b.id))
}

/** 深色底用浅字，浅色底用深字 */
export function contrastInk(hex: string): '#fff8f0' | '#1a1210' {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const n = parseInt(full.slice(0, 6), 16)
  if (Number.isNaN(n)) return '#1a1210'
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return lum < 0.55 ? '#fff8f0' : '#1a1210'
}

export function paletteHex(sheet: PerlerSheet, id: string | null): string | null {
  if (!id) return null
  return sheet.palette.find((p) => p.id === id)?.hex ?? null
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const n = parseInt(full.slice(0, 6), 16)
  if (Number.isNaN(n)) return { r: 0, g: 0, b: 0 }
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
}

/** 最近色号（欧氏距离）；透明像素由调用方决定是否置空 */
export function nearestPaletteId(
  r: number,
  g: number,
  b: number,
  palette: PaletteColor[],
): string {
  let best = palette[0]?.id ?? 'H7'
  let bestD = Infinity
  for (const p of palette) {
    const rgb = hexToRgb(p.hex)
    const d = (r - rgb.r) ** 2 + (g - rgb.g) ** 2 + (b - rgb.b) ** 2
    if (d < bestD) {
      bestD = d
      best = p.id
    }
  }
  return best
}

/**
 * 把 RGBA 位图量化成拼豆格（上行优先）。
 * `data` 长度须为 cols*rows*4。
 */
export function imageRgbaToCells(
  data: Uint8ClampedArray | Uint8Array,
  cols: number,
  rows: number,
  palette: PaletteColor[],
  alphaMin = 28,
): (string | null)[][] {
  const cells: (string | null)[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => null),
  )
  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < cols; x += 1) {
      const i = (y * cols + x) * 4
      const a = data[i + 3] ?? 0
      if (a < alphaMin) {
        cells[y]![x] = null
        continue
      }
      cells[y]![x] = nearestPaletteId(data[i]!, data[i + 1]!, data[i + 2]!, palette)
    }
  }
  return cells
}

/** 简单「是否像一件完整皮」的启发式：至少一面，或（拼豆）至少若干点 */
export function isPublishable(d: SkinDraft, mode: 'normal' | 'perler'): boolean {
  if (mode === 'perler') return d.dots.length >= 4
  return d.surfaces.length >= 1
}

export function runTests(): void {
  const d = createEmptyDraft('frame')
  assert.equal(isPublishable(d, 'normal'), false)
  addSurface(d, { x: 0.1, y: 0.1, w: 0.8, h: 0.8, color: '#ffe6f0' })
  addLine(d, {
    points: [
      { x: 0.1, y: 0.1 },
      { x: 0.9, y: 0.1 },
      { x: 0.9, y: 0.9 },
      { x: 0.1, y: 0.9 },
      { x: 0.1, y: 0.1 },
    ],
    color: '#333',
    width: 2,
  })
  addDot(d, { x: 0.5, y: 0.5, color: '#f00', size: 2 })
  assert.deepEqual(layerStats(d), { surface: 1, line: 1, dot: 1 })
  assert.equal(isPublishable(d, 'normal'), true)

  const perler = createEmptyDraft('perler')
  for (let i = 0; i < 4; i++) {
    addDot(perler, { x: i / 4, y: 0.5, color: '#0af', size: 1 })
  }
  assert.equal(isPublishable(perler, 'perler'), true)
  const grid = dotsToPerlerGrid(perler.dots, 4, 2)
  assert.equal(grid[1]!.filter(Boolean).length >= 1, true)

  const palette: PaletteColor[] = [
    { id: 'H7', hex: '#1a1a1a', name: '黑' },
    { id: 'F24', hex: '#e8789a', name: '玫粉' },
    { id: 'H2', hex: '#f5f5f5', name: '白' },
  ]
  const sheet = emptyPerlerSheet(3, 2, palette)
  sheet.cells[0]![0] = 'H7'
  sheet.cells[0]![1] = 'F24'
  sheet.cells[0]![2] = 'F24'
  sheet.cells[1]![0] = 'H2'
  const stats = materialStats(sheet)
  assert.equal(stats[0]!.id, 'F24')
  assert.equal(stats[0]!.count, 2)
  assert.equal(stats.length, 3)
  assert.equal(contrastInk('#1a1a1a'), '#fff8f0')
  assert.equal(contrastInk('#f5f5f5'), '#1a1210')
  assert.equal(paletteHex(sheet, 'F24'), '#e8789a')
  assert.equal(nearestPaletteId(0, 0, 0, palette), 'H7')
  assert.equal(nearestPaletteId(250, 250, 250, palette), 'H2')
  const rgba = new Uint8ClampedArray([
    0, 0, 0, 255, 255, 255, 255, 255, 0, 0, 0, 10, 232, 120, 154, 255,
  ])
  const fromImg = imageRgbaToCells(rgba, 2, 2, palette, 28)
  assert.equal(fromImg[0]![0], 'H7')
  assert.equal(fromImg[0]![1], 'H2')
  assert.equal(fromImg[1]![0], null)
  assert.equal(fromImg[1]![1], 'F24')

  let badLine = false
  try {
    addLine(d, { points: [{ x: 0, y: 0 }], color: '#000', width: 1 })
  } catch {
    badLine = true
  }
  assert.equal(badLine, true)

  console.log('✅ DotLineSurface 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 点·线·面 草稿模型 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
