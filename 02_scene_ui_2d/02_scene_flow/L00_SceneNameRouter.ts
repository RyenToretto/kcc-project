/**
 * [主题]: 多场景切换模型（对应 director.loadScene）
 * [难度]: Medium
 * [前置]: UI 三屏；需要独立场景时用本模型
 *
 * 官方：
 * https://docs.cocos.com/creator/3.8/manual/zh/scripting/scene-managing.html
 *
 * 规则：用场景文件名（无扩展名）索引；切换时默认销毁旧场景节点。
 * 常驻节点：director.addPersistRootNode（根节点）——本课用 persist 集合模拟。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export class SceneNameRouter {
  private current: string | null = null
  private readonly known: Set<string>
  private readonly persist = new Set<string>()
  private readonly history: string[] = []

  constructor(sceneNames: readonly string[]) {
    this.known = new Set(sceneNames)
  }

  get active(): string | null {
    return this.current
  }

  get stack(): readonly string[] {
    return this.history
  }

  markPersist(nodeId: string): void {
    this.persist.add(nodeId)
  }

  isPersist(nodeId: string): boolean {
    return this.persist.has(nodeId)
  }

  /** 模拟 loadScene：立即切换 */
  loadScene(name: string): void {
    if (!this.known.has(name)) throw new Error(`场景不存在: ${name}`)
    this.current = name
    this.history.push(name)
  }

  /** 模拟 preload 完成标记 */
  private preloaded = new Set<string>()

  preloadScene(name: string): void {
    if (!this.known.has(name)) throw new Error(`场景不存在: ${name}`)
    this.preloaded.add(name)
  }

  isPreloaded(name: string): boolean {
    return this.preloaded.has(name)
  }
}

export function runTests(): void {
  const r = new SceneNameRouter(['Boot', 'Game', 'Result'])
  assert.equal(r.active, null)
  r.loadScene('Boot')
  r.loadScene('Game')
  assert.equal(r.active, 'Game')
  assert.deepEqual([...r.stack], ['Boot', 'Game'])

  r.preloadScene('Result')
  assert.equal(r.isPreloaded('Result'), true)
  r.loadScene('Result')
  assert.equal(r.active, 'Result')

  r.markPersist('AppRoot')
  assert.equal(r.isPersist('AppRoot'), true)

  let miss = false
  try {
    r.loadScene('Nope')
  } catch {
    miss = true
  }
  assert.equal(miss, true)

  console.log('✅ SceneNameRouter 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 场景名路由 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
