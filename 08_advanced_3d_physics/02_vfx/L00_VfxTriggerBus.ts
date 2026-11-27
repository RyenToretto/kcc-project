/**
 * [主题]: 胜负特效事件总线（解耦玩法与 VFX）
 * [难度]: Medium
 * [前置]: 状态机；动画
 *
 * 专家习惯：玩法只发事件，粒子/音效订阅，避免 GameManager 里堆 playEffect。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type VfxEvent = 'win_confetti' | 'lose_shake' | 'hit_spark'

export class VfxTriggerBus {
  private readonly listeners = new Map<VfxEvent, Array<() => void>>()
  readonly log: VfxEvent[] = []

  on(event: VfxEvent, cb: () => void): void {
    const list = this.listeners.get(event) ?? []
    list.push(cb)
    this.listeners.set(event, list)
  }

  emit(event: VfxEvent): void {
    this.log.push(event)
    for (const cb of this.listeners.get(event) ?? []) cb()
  }
}

export function runTests(): void {
  const bus = new VfxTriggerBus()
  let n = 0
  bus.on('win_confetti', () => {
    n += 1
  })
  bus.emit('win_confetti')
  bus.emit('lose_shake')
  assert.equal(n, 1)
  assert.deepEqual(bus.log, ['win_confetti', 'lose_shake'])
  console.log('✅ VfxTriggerBus 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ VFX 事件总线 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
