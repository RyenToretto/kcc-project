/**
 * [主题]: 单场景三屏 UI 路由（开始 / 游戏 / 结算）
 * [难度]: Medium
 * [前置]: 节点树；编辑器侧配合 Canvas+Button
 *
 * Button：https://docs.cocos.com/creator/3.8/manual/zh/ui-system/components/editor/button.html
 * Label：https://docs.cocos.com/creator/3.8/manual/zh/ui-system/components/editor/label.html
 * Canvas：https://docs.cocos.com/creator/3.8/manual/zh/ui-system/components/editor/canvas.html
 *
 * 抖音小品常见：同一场景下用节点 active 切屏，避免频繁 loadScene。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type UiScreen = 'start' | 'game' | 'result'

export class UiScreenRouter {
  private screen: UiScreen = 'start'
  private readonly visibility = new Map<UiScreen, boolean>()

  constructor(screens: readonly UiScreen[] = ['start', 'game', 'result']) {
    for (const s of screens) this.visibility.set(s, s === 'start')
  }

  get current(): UiScreen {
    return this.screen
  }

  isVisible(s: UiScreen): boolean {
    return this.visibility.get(s) === true
  }

  show(next: UiScreen): void {
    if (!this.visibility.has(next)) throw new Error(`未知屏: ${next}`)
    for (const key of this.visibility.keys()) {
      this.visibility.set(key, key === next)
    }
    this.screen = next
  }

  /** 业务捷径 */
  startGame(): void {
    this.show('game')
  }

  settle(win: boolean): void {
    void win
    this.show('result')
  }

  backToStart(): void {
    this.show('start')
  }
}

export function runTests(): void {
  const ui = new UiScreenRouter()
  assert.equal(ui.current, 'start')
  assert.equal(ui.isVisible('start'), true)
  assert.equal(ui.isVisible('game'), false)

  ui.startGame()
  assert.equal(ui.current, 'game')
  assert.equal(ui.isVisible('game'), true)
  assert.equal(ui.isVisible('start'), false)

  ui.settle(true)
  assert.equal(ui.current, 'result')
  ui.backToStart()
  assert.equal(ui.current, 'start')

  let bad = false
  try {
    ui.show('pause' as UiScreen)
  } catch {
    bad = true
  }
  assert.equal(bad, true)

  console.log('✅ UiScreenRouter 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ UI 三屏路由 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
