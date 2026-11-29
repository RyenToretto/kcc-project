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
