/**
 * [主题]: 关卡有限状态机（Idle → Playing → Win/Lose）
 * [难度]: Medium
 * [前置]: 01_ts_components 概念；可先读本课再回编辑器挂组件
 *
 * 抖音小品必须能清晰切换「进行中 / 结算」，否则广告按钮时机极易违规。
 * 运营规范：https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/operation1/norms/norms
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type GameState = 'idle' | 'playing' | 'win' | 'lose'

const ALLOWED: Record<GameState, readonly GameState[]> = {
  idle: ['playing'],
  playing: ['win', 'lose'],
  win: ['idle'],
  lose: ['idle'],
}

export class GameStateMachine {
  private state: GameState = 'idle'

  get current(): GameState {
    return this.state
  }

  can(to: GameState): boolean {
    return ALLOWED[this.state].includes(to)
  }

  transition(to: GameState): void {
    if (!this.can(to)) {
      throw new Error(`非法切换: ${this.state} -> ${to}`)
    }
    this.state = to
  }
}

export function runTests(): void {
  const fsm = new GameStateMachine()
  assert.equal(fsm.current, 'idle')
  fsm.transition('playing')
  fsm.transition('win')
  fsm.transition('idle')
  fsm.transition('playing')
  fsm.transition('lose')
  let failed = false
  try {
    fsm.transition('win')
  } catch {
    failed = true
  }
  assert.equal(failed, true)
  console.log('✅ GameStateMachine 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 关卡状态机 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
