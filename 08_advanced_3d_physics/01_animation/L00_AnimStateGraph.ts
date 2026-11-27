/**
 * [主题]: 简易动画状态图（Idle/Run/Hit）
 * [难度]: Medium
 * [前置]: 组件；动画剪辑概念
 *
 * https://docs.cocos.com/creator/3.8/manual/zh/animation/animation-clip.html
 *
 * 迁到引擎：Animation 组件 play(clipName)；进阶用 Marionette 状态机。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type AnimState = 'idle' | 'run' | 'hit'

const EDGES: Record<AnimState, readonly AnimState[]> = {
  idle: ['run', 'hit'],
  run: ['idle', 'hit'],
  hit: ['idle'],
}

export class AnimStateGraph {
  private state: AnimState = 'idle'

  get current(): AnimState {
    return this.state
  }

  can(to: AnimState): boolean {
    return EDGES[this.state].includes(to)
  }

  crossFade(to: AnimState): void {
    if (!this.can(to)) throw new Error(`${this.state} -> ${to} 非法`)
    this.state = to
  }
}

export function runTests(): void {
  const g = new AnimStateGraph()
  g.crossFade('run')
  g.crossFade('hit')
  g.crossFade('idle')
  let bad = false
  try {
    g.crossFade('hit')
    g.crossFade('run')
  } catch {
    bad = true
  }
  assert.equal(bad, true)
  console.log('✅ AnimStateGraph 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 动画状态图 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
