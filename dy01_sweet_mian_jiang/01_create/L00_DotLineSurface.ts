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
