/**
 * [主题]: 2D AABB 重叠触发（碰撞直觉）
 * [难度]: Medium
 * [前置]: 节点坐标；正式项目可改用引擎 2D 物理
 *
 * 官方 2D 物理：
 * https://docs.cocos.com/creator/3.8/manual/zh/physics-2d/physics-2d.html
 *
 * 本课不替代 Collider2D；先建立「重叠检测」心智，再上编辑器组件。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type Aabb = { x: number; y: number; w: number; h: number }

export function overlaps(a: Aabb, b: Aabb): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
}

export class Trigger2D {
  private inside = new Set<string>()

  constructor(public readonly self: Aabb) {}

  /** 返回本帧 enter / stay / exit id 列表 */
  sync(others: ReadonlyArray<{ id: string; box: Aabb }>): {
    enter: string[]
    stay: string[]
    exit: string[]
  } {
    const now = new Set<string>()
    for (const o of others) {
      if (overlaps(this.self, o.box)) now.add(o.id)
    }
    const enter: string[] = []
    const stay: string[] = []
    const exit: string[] = []
    for (const id of now) {
      if (this.inside.has(id)) stay.push(id)
      else enter.push(id)
    }
    for (const id of this.inside) {
      if (!now.has(id)) exit.push(id)
    }
    this.inside = now
    return { enter, stay, exit }
  }
}

export function runTests(): void {
  assert.equal(overlaps({ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 5, w: 10, h: 10 }), true)
  assert.equal(overlaps({ x: 0, y: 0, w: 10, h: 10 }, { x: 11, y: 0, w: 5, h: 5 }), false)

  const t = new Trigger2D({ x: 0, y: 0, w: 10, h: 10 })
  let r = t.sync([{ id: 'coin', box: { x: 2, y: 2, w: 2, h: 2 } }])
  assert.deepEqual(r.enter, ['coin'])
  r = t.sync([{ id: 'coin', box: { x: 2, y: 2, w: 2, h: 2 } }])
  assert.deepEqual(r.stay, ['coin'])
  r = t.sync([])
  assert.deepEqual(r.exit, ['coin'])

  console.log('✅ AabbTrigger2D 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ AABB 触发 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
