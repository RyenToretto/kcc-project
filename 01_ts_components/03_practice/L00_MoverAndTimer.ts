/**
 * [主题]: 移动组件逻辑 + 倒计时组件逻辑（可直接迁到 Creator 组件）
 * [难度]: Medium
 * [前置]: 生命周期；本课纯数值，不依赖 cc 模块以便离线测
 *
 * 迁到引擎时：把 tick 放进 update(dt)，位置写 this.node.setPosition。
 * API 查阅：https://docs.cocos.com/creator/3.8/api/zh/class/Component
 * 生命周期：https://docs.cocos.com/creator/3.8/manual/zh/scripting/life-cycle-callbacks.html
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type Vec2 = { x: number; y: number }

/** 直观版：匀速移动 */
export class MoverLogic {
  constructor(
    public position: Vec2,
    public velocity: Vec2,
  ) {}

  update(dt: number): void {
    this.position = {
      x: this.position.x + this.velocity.x * dt,
      y: this.position.y + this.velocity.y * dt,
    }
  }
}

/** 进阶版：倒计时结束回调；对应组件里 this.enabled = false */
export class TimerLogic {
  private elapsed = 0
  private done = false

  constructor(
    public readonly duration: number,
    private readonly onDone: () => void,
  ) {}

  get remaining(): number {
    return Math.max(0, this.duration - this.elapsed)
  }

  get isDone(): boolean {
    return this.done
  }

  update(dt: number): void {
    if (this.done) return
    this.elapsed += dt
    if (this.elapsed >= this.duration) {
      this.done = true
      this.onDone()
    }
  }
}

export function runTests(): void {
  const mover = new MoverLogic({ x: 0, y: 0 }, { x: 10, y: -5 })
  mover.update(0.5)
  assert.equal(mover.position.x, 5)
  assert.equal(mover.position.y, -2.5)
  mover.update(0.5)
  assert.equal(mover.position.x, 10)
  assert.equal(mover.position.y, -5)

  let fired = 0
  const timer = new TimerLogic(1.0, () => {
    fired += 1
  })
  timer.update(0.4)
  assert.equal(timer.isDone, false)
  assert.ok(Math.abs(timer.remaining - 0.6) < 1e-9)
  timer.update(0.7)
  assert.equal(timer.isDone, true)
  assert.equal(fired, 1)
  timer.update(1)
  assert.equal(fired, 1, '完成后不应重复回调')

  console.log('✅ MoverAndTimer 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 移动与计时逻辑 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
