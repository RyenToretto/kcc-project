/**
 * [主题]: 上架前检查项（机器可读）
 * [难度]: Easy
 * [前置]: 04～07
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type LaunchItem = {
  id: string
  done: boolean
  critical: boolean
}

export function launchReady(items: readonly LaunchItem[]): {
  ok: boolean
  missingCritical: string[]
} {
  const missingCritical = items.filter((i) => i.critical && !i.done).map((i) => i.id)
  return { ok: missingCritical.length === 0, missingCritical }
}

export const DEFAULT_LAUNCH_ITEMS: LaunchItem[] = [
  { id: 'build_bytedance', done: false, critical: true },
  { id: 'devtools_playable', done: false, critical: true },
  { id: 'rewarded_isEnded', done: false, critical: true },
  { id: 'share_menu', done: false, critical: false },
  { id: 'package_budget', done: false, critical: true },
  { id: 'ops_norms_read', done: false, critical: true },
]

export function runTests(): void {
  const items = DEFAULT_LAUNCH_ITEMS.map((i) => ({ ...i }))
  assert.equal(launchReady(items).ok, false)
  for (const i of items) if (i.critical) i.done = true
  assert.equal(launchReady(items).ok, true)
  console.log('✅ LaunchChecklist 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 上架检查 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
