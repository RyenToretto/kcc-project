/**
 * [主题]: 埋点门面（假上报；真机可换 tt.reportAnalytics 等）
 * [难度]: Medium
 * [前置]: 模块边界
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type AnalyticsEvent =
  | { name: 'level_start'; levelId: string }
  | { name: 'level_end'; levelId: string; result: 'win' | 'lose'; score: number }
  | { name: 'ad_reward'; ok: boolean }
  | { name: 'share'; channel: string }

export class AnalyticsFacade {
  readonly events: AnalyticsEvent[] = []

  track(e: AnalyticsEvent): void {
    this.events.push(e)
  }

  count(name: AnalyticsEvent['name']): number {
    return this.events.filter((e) => e.name === name).length
  }
}

export function runTests(): void {
  const a = new AnalyticsFacade()
  a.track({ name: 'level_start', levelId: 'L1' })
  a.track({ name: 'ad_reward', ok: true })
  a.track({ name: 'level_end', levelId: 'L1', result: 'win', score: 12 })
  assert.equal(a.count('level_start'), 1)
  assert.equal(a.count('ad_reward'), 1)
  assert.equal(a.events.at(-1)?.name, 'level_end')
  console.log('✅ AnalyticsFacade 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 埋点门面 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
