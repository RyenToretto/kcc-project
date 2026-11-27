/**
 * [主题]: 主域 ↔ 开放数据域消息桥（假适配）
 * [难度]: Hard
 * [前置]: 04 构建开放数据域模板
 *
 * https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/build-open-data-context.html
 *
 * 关系链只能在开放域读；主域 postMessage，开放域 onMessage。
 * 过滤 type==='engine' 的引擎内部消息。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type DomainMessage = { type: string; action?: string; payload?: unknown }

export class FakeOpenDataContext {
  private handlers: Array<(msg: DomainMessage) => void> = []
  readonly inbox: DomainMessage[] = []

  onMessage(cb: (msg: DomainMessage) => void): void {
    this.handlers.push(cb)
  }

  /** 主域发送 */
  postMessage(msg: DomainMessage): void {
    this.inbox.push(msg)
    for (const h of this.handlers) h(msg)
  }
}

export function shouldHandleAsGameLogic(msg: DomainMessage): boolean {
  return !(msg && msg.type === 'engine')
}

export class RankBridge {
  private ranks: Array<{ name: string; score: number }> = []

  constructor(private readonly ctx: FakeOpenDataContext) {
    this.ctx.onMessage((msg) => {
      if (!shouldHandleAsGameLogic(msg)) return
      if (msg.action === 'setScore' && msg.payload && typeof msg.payload === 'object') {
        const p = msg.payload as { name: string; score: number }
        this.ranks.push({ name: p.name, score: p.score })
        this.ranks.sort((a, b) => b.score - a.score)
      }
    })
  }

  get top(): typeof this.ranks {
    return [...this.ranks]
  }
}

export function runTests(): void {
  assert.equal(shouldHandleAsGameLogic({ type: 'engine' }), false)
  assert.equal(shouldHandleAsGameLogic({ type: 'game', action: 'setScore' }), true)

  const ctx = new FakeOpenDataContext()
  const bridge = new RankBridge(ctx)
  ctx.postMessage({ type: 'engine' })
  ctx.postMessage({ type: 'game', action: 'setScore', payload: { name: 'A', score: 3 } })
  ctx.postMessage({ type: 'game', action: 'setScore', payload: { name: 'B', score: 10 } })
  assert.equal(bridge.top[0]?.name, 'B')
  assert.equal(bridge.top.length, 2)

  console.log('✅ OpenDataBridge 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 开放数据域桥 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
