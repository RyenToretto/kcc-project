/**
 * [主题]: 游戏循环 dt 与固定步累加器
 * [难度]: Medium
 * [前置]: update(dt) 概念
 *
 * https://docs.cocos.com/creator/3.8/manual/zh/scripting/life-cycle-callbacks.html
 *
 * 直观版：每帧直接用 dt 移动。
 * 进阶版：累加 dt，按固定步长步进，避免高刷新率/卡顿导致手感漂移。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export class FixedStepAccumulator {
  private acc = 0
  private steps = 0

  constructor(public readonly step: number = 1 / 60) {}

  get totalSteps(): number {
    return this.steps
  }

  /** 返回本帧应执行的固定步次数 */
  push(dt: number): number {
    if (dt < 0) throw new Error('dt 不能为负')
    // 防止螺旋死亡：单帧最多追 5 步
    const capped = Math.min(dt, this.step * 5)
    this.acc += capped
    let n = 0
    while (this.acc >= this.step) {
      this.acc -= this.step
      this.steps += 1
      n += 1
    }
    return n
  }
}

export function runTests(): void {
  const a = new FixedStepAccumulator(0.1)
  assert.equal(a.push(0.25), 2)
  assert.equal(a.totalSteps, 2)
  assert.equal(a.push(0.05), 0)
  assert.equal(a.push(0.05), 1)
  assert.equal(a.totalSteps, 3)

  let neg = false
  try {
    a.push(-1)
  } catch {
    neg = true
  }
  assert.equal(neg, true)

  const b = new FixedStepAccumulator(1 / 60)
  assert.equal(b.push(1), 5, '单帧最多 5 步')

  console.log('✅ FixedStepAccumulator 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 固定步累加器 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
