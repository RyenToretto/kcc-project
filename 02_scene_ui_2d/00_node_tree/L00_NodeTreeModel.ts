/**
 * [主题]: 节点树与本地坐标（离线模型）
 * [难度]: Easy
 * [前置]: 01_ts_components
 *
 * 场景结构：https://docs.cocos.com/creator/3.8/manual/zh/concepts/scene/scene.html
 * 编辑器里用层级管理器搭树；本课用纯数据理解父子与世界坐标累加。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type Vec2 = { x: number; y: number }

export class SceneNode {
  readonly children: SceneNode[] = []
  parent: SceneNode | null = null

  constructor(
    public readonly name: string,
    public localPos: Vec2 = { x: 0, y: 0 },
  ) {}

  addChild(child: SceneNode): void {
    if (child.parent) child.parent.removeChild(child)
    child.parent = this
    this.children.push(child)
  }

  removeChild(child: SceneNode): void {
    const i = this.children.indexOf(child)
    if (i >= 0) this.children.splice(i, 1)
    child.parent = null
  }

  /** 直观版：世界坐标 = 祖先本地坐标之和（2D 平移简化，忽略旋转缩放） */
  worldPos(): Vec2 {
    let x = this.localPos.x
    let y = this.localPos.y
    let p = this.parent
    while (p) {
      x += p.localPos.x
      y += p.localPos.y
      p = p.parent
    }
    return { x, y }
  }

  find(path: string): SceneNode | null {
    const parts = path.split('/').filter(Boolean)
    let cur: SceneNode = this
    for (const part of parts) {
      const next = cur.children.find((c) => c.name === part)
      if (!next) return null
      cur = next
    }
    return cur
  }
}

export function runTests(): void {
  const root = new SceneNode('Canvas')
  const panel = new SceneNode('StartPanel', { x: 100, y: 50 })
  const btn = new SceneNode('PlayBtn', { x: 10, y: 20 })
  root.addChild(panel)
  panel.addChild(btn)

  assert.deepEqual(btn.worldPos(), { x: 110, y: 70 })
  assert.equal(root.find('StartPanel/PlayBtn')?.name, 'PlayBtn')
  assert.equal(root.find('Missing'), null)

  panel.removeChild(btn)
  assert.equal(btn.parent, null)
  assert.deepEqual(btn.worldPos(), { x: 10, y: 20 })

  console.log('✅ NodeTreeModel 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 节点树模型 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
