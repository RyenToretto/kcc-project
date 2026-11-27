/**
 * [主题]: 模块边界图——玩法不直接调 tt.*
 * [难度]: Medium
 * [前置]: 05 适配器模式
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type ModuleId = 'gameplay' | 'ui' | 'platform' | 'monetization' | 'backend'

/** 允许的依赖：from 可以依赖 to */
export const ALLOWED: ReadonlyArray<readonly [ModuleId, ModuleId]> = [
  ['ui', 'gameplay'],
  ['gameplay', 'backend'],
  ['monetization', 'platform'],
  ['ui', 'monetization'],
  ['gameplay', 'ui'],
] as const

export function canDepend(from: ModuleId, to: ModuleId): boolean {
  if (from === to) return true
  return ALLOWED.some(([a, b]) => a === from && b === to)
}

/** 违规示例：gameplay 直接依赖 platform（应通过 monetization/platform 适配器） */
export function isLayeringViolation(from: ModuleId, to: ModuleId): boolean {
  if (from === 'gameplay' && to === 'platform') return true
  if (from === 'gameplay' && to === 'monetization') return true
  return !canDepend(from, to) && from !== to
}

export function runTests(): void {
  assert.equal(canDepend('ui', 'gameplay'), true)
  assert.equal(isLayeringViolation('gameplay', 'platform'), true)
  assert.equal(isLayeringViolation('ui', 'monetization'), false)
  assert.equal(canDepend('monetization', 'platform'), true)
  console.log('✅ ModuleBoundaryMap 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 模块边界 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
