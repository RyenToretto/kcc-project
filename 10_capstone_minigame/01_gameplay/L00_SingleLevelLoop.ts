/**
 * [主题]: 单关循环（组合状态机 + 目标分）
 * [难度]: Medium
 * [前置]: 03_gameplay_systems
 *
 * 把本逻辑挂到 Creator：UI 按钮调 start/tap/tick。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type Phase = 'idle' | 'playing' | 'win' | 'lose'

export class SingleLevelLoop {
  phase: Phase = 'idle'
  score = 0
  elapsed = 0

  constructor(
    public readonly targetScore: number,
    public readonly timeLimit: number,
  ) {}

  start(): void {
    if (this.phase !== 'idle' && this.phase !== 'win' && this.phase !== 'lose') {
      throw new Error('仅 idle/结算 可开局')
    }
    this.phase = 'playing'
    this.score = 0
    this.elapsed = 0
  }

  tap(): void {
    if (this.phase !== 'playing') return
    this.score += 1
    if (this.score >= this.targetScore) this.phase = 'win'
  }

  tick(dt: number): void {
    if (this.phase !== 'playing') return
    this.elapsed += dt
    if (this.elapsed >= this.timeLimit) this.phase = 'lose'
  }
}

export function runTests(): void {
  const g = new SingleLevelLoop(3, 5)
  g.start()
  g.tap()
  g.tap()
  assert.equal(g.phase, 'playing')
  g.tap()
  assert.equal(g.phase, 'win')

  const h = new SingleLevelLoop(10, 1)
  h.start()
  h.tick(1.1)
  assert.equal(h.phase, 'lose')

  console.log('✅ SingleLevelLoop 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 单关循环 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
