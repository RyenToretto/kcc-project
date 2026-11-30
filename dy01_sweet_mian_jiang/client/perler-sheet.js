/** 浏览器侧拼豆说明书工具（与 L00_DotLineSurface 合同一致） */

export function materialStats(sheet) {
  const map = new Map()
  for (const row of sheet.cells) {
    for (const id of row) {
      if (!id) continue
      map.set(id, (map.get(id) || 0) + 1)
    }
  }
  const stats = []
  for (const p of sheet.palette) {
    const count = map.get(p.id) || 0
    if (count > 0) stats.push({ ...p, count })
  }
  return stats.sort((a, b) => b.count - a.count || a.id.localeCompare(b.id))
}

export function contrastInk(hex) {
  const h = String(hex || '').replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const n = parseInt(full.slice(0, 6), 16)
  if (Number.isNaN(n)) return '#1a1210'
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return lum < 0.55 ? '#fff8f0' : '#1a1210'
}

export function emptySheet(cols, rows, palette) {
  return {
    cols,
    rows,
    palette,
    cells: Array.from({ length: rows }, () => Array.from({ length: cols }, () => null)),
  }
}

export function hexToRgb(hex) {
  const h = String(hex || '').replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const n = parseInt(full.slice(0, 6), 16)
  if (Number.isNaN(n)) return { r: 0, g: 0, b: 0 }
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
}

export function nearestPaletteId(r, g, b, palette) {
  let best = palette[0]?.id || 'H7'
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

export function imageRgbaToCells(data, cols, rows, palette, alphaMin = 28) {
  const cells = Array.from({ length: rows }, () => Array.from({ length: cols }, () => null))
  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < cols; x += 1) {
      const i = (y * cols + x) * 4
      const a = data[i + 3] ?? 0
      if (a < alphaMin) {
        cells[y][x] = null
        continue
      }
      cells[y][x] = nearestPaletteId(data[i], data[i + 1], data[i + 2], palette)
    }
  }
  return cells
}

/** 稀疏无限格：key = "c,r" */
export function createSparse(palette) {
  return { palette, map: new Map() }
}

export function sparseKey(c, r) {
  return `${c},${r}`
}

export function sparseSet(sparse, c, r, id) {
  const k = sparseKey(c, r)
  if (!id) sparse.map.delete(k)
  else sparse.map.set(k, id)
}

export function sparseGet(sparse, c, r) {
  return sparse.map.get(sparseKey(c, r)) || null
}

export function sparseBounds(sparse, pad = 0) {
  if (!sparse.map.size) return { minC: 0, minR: 0, maxC: 15, maxR: 15 }
  let minC = Infinity
  let minR = Infinity
  let maxC = -Infinity
  let maxR = -Infinity
  for (const k of sparse.map.keys()) {
    const [cs, rs] = k.split(',')
    const c = Number(cs)
    const r = Number(rs)
    if (c < minC) minC = c
    if (r < minR) minR = r
    if (c > maxC) maxC = c
    if (r > maxR) maxR = r
  }
  return {
    minC: minC - pad,
    minR: minR - pad,
    maxC: maxC + pad,
    maxR: maxR + pad,
  }
}

/** 包围盒导出有界说明书 */
export function sparseToSheet(sparse, pad = 0) {
  const b = sparseBounds(sparse, pad)
  const cols = b.maxC - b.minC + 1
  const rows = b.maxR - b.minR + 1
  const cells = Array.from({ length: rows }, () => Array.from({ length: cols }, () => null))
  for (const [k, id] of sparse.map) {
    const [cs, rs] = k.split(',')
    const c = Number(cs) - b.minC
    const r = Number(rs) - b.minR
    if (r >= 0 && r < rows && c >= 0 && c < cols) cells[r][c] = id
  }
  return { cols, rows, palette: sparse.palette, cells, originC: b.minC, originR: b.minR }
}

export function sheetIntoSparse(sheet, sparse, originC = 0, originR = 0) {
  sparse.map.clear()
  for (let r = 0; r < sheet.rows; r += 1) {
    for (let c = 0; c < sheet.cols; c += 1) {
      const id = sheet.cells[r]?.[c]
      if (id) sparseSet(sparse, originC + c, originR + r, id)
    }
  }
}

/** 渲染说明书：网格（色号）+ 材料清单 */
export function renderPerlerSheet(container, sheet) {
  container.innerHTML = ''
  container.classList.add('perler-sheet')

  const grid = document.createElement('div')
  grid.className = 'perler-grid'
  grid.style.gridTemplateColumns = `repeat(${sheet.cols}, minmax(0, 1fr))`

  const hexOf = (id) => sheet.palette.find((p) => p.id === id)?.hex || '#ccc'

  for (let r = 0; r < sheet.rows; r += 1) {
    for (let c = 0; c < sheet.cols; c += 1) {
      const id = sheet.cells[r]?.[c] ?? null
      const cell = document.createElement('div')
      cell.className = 'perler-cell'
      if (id) {
        const hex = hexOf(id)
        cell.style.background = hex
        cell.style.color = contrastInk(hex)
        cell.textContent = id
        cell.title = id
      } else {
        cell.classList.add('empty')
      }
      grid.appendChild(cell)
    }
  }
  container.appendChild(grid)

  const stats = materialStats(sheet)
  const list = document.createElement('div')
  list.className = 'perler-materials'
  const head = document.createElement('div')
  head.className = 'perler-materials-head'
  head.innerHTML = `<strong>材料清单</strong><span>共 ${stats.length} 色</span>`
  list.appendChild(head)
  const body = document.createElement('div')
  body.className = 'perler-materials-body'
  for (const s of stats) {
    const row = document.createElement('div')
    row.className = 'perler-mat'
    row.innerHTML = `
      <span class="swatch" style="background:${s.hex}"></span>
      <span class="code">${s.id}</span>
      <span class="qty">×${s.count}</span>
    `
    body.appendChild(row)
  }
  list.appendChild(body)
  container.appendChild(list)
  return { stats }
}
