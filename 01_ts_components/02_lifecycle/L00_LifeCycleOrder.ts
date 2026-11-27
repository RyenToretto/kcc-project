/**
 * [主题]: 组件生命周期触发顺序模拟
 * [难度]: Medium
 * [前置]: 01_property；官方回调列表
 *
 * 官方：
 * https://docs.cocos.com/creator/3.8/manual/zh/scripting/life-cycle-callbacks.html
 *
 * 顺序（首次激活典型路径）：
 * onLoad → onEnable → start → update/lateUpdate 循环 → onDisable → onDestroy
 *
 * 用途：搞清「初始化放 onLoad、每帧放 update、销毁清理放 onDestroy」。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type LifeHook =
  | 'onLoad'
  | 'onEnable'
  | 'start'
  | 'update'
  | 'lateUpdate'
  | 'onDisable'
  | 'onDestroy'

export class FakeComponent {
  enabled = true
  private loaded = false
  private started = false
  private destroyed = false
  readonly log: LifeHook[] = []

  private emit(h: LifeHook): void {
    this.log.push(h)
  }

  /** 节点首次激活 */
  activate(): void {
    if (this.destroyed) throw new Error('已销毁')
    if (!this.loaded) {
      this.emit('onLoad')
      this.loaded = true
    }
    if (this.enabled) {
      this.emit('onEnable')
      if (!this.started) {
        this.emit('start')
        this.started = true
      }
    }
  }

  tick(dt: number): void {
    void dt
    if (this.destroyed || !this.enabled || !this.started) return
    this.emit('update')
    this.emit('lateUpdate')
  }

  setEnabled(v: boolean): void {
    if (this.destroyed) return
    if (this.enabled === v) return
    this.enabled = v
    if (v) {
      this.emit('onEnable')
      if (this.loaded && !this.started) {
        this.emit('start')
        this.started = true
      }
    } else {
      this.emit('onDisable')
    }
  }

  destroy(): void {
    if (this.destroyed) return
    if (this.enabled) {
      this.enabled = false
      this.emit('onDisable')
    }
    this.emit('onDestroy')
    this.destroyed = true
  }
}

/** 官方文档列出的「首次激活前」静态顺序（不含 update 循环） */
export const BOOT_ORDER: readonly LifeHook[] = [
  'onLoad',
  'onEnable',
  'start',
] as const

export function runTests(): void {
  const c = new FakeComponent()
  c.activate()
  assert.deepEqual(c.log.slice(0, 3), [...BOOT_ORDER])
  c.tick(0.016)
  assert.ok(c.log.includes('update') && c.log.includes('lateUpdate'))

  const idxUpdate = c.log.indexOf('update')
  const idxLate = c.log.indexOf('lateUpdate')
  assert.ok(idxUpdate < idxLate)

  c.setEnabled(false)
  assert.equal(c.log.at(-1), 'onDisable')
  const before = c.log.length
  c.tick(0.016)
  assert.equal(c.log.length, before)

  c.setEnabled(true)
  assert.equal(c.log.at(-1), 'onEnable')
  c.destroy()
  assert.equal(c.log.at(-2), 'onDisable')
  assert.equal(c.log.at(-1), 'onDestroy')

  console.log('✅ LifeCycleOrder 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 生命周期顺序 ************\n')
  console.log('启动顺序:', BOOT_ORDER.join(' → '))
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
