/**
 * [主题]: 功能开关表（远程配置可替换）
 * [难度]: Medium
 * [前置]: 关卡配置
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type Flags = {
  enableRewardedDouble: boolean
  enableShareRevive: boolean
  enableOpenDataRank: boolean
}

export class FeatureFlagTable {
  constructor(private flags: Flags) {}

  isOn(key: keyof Flags): boolean {
    return this.flags[key]
  }

  override(partial: Partial<Flags>): void {
    this.flags = { ...this.flags, ...partial }
  }
}

export function runTests(): void {
  const t = new FeatureFlagTable({
    enableRewardedDouble: true,
    enableShareRevive: false,
    enableOpenDataRank: false,
  })
  assert.equal(t.isOn('enableRewardedDouble'), true)
  assert.equal(t.isOn('enableShareRevive'), false)
  t.override({ enableShareRevive: true })
  assert.equal(t.isOn('enableShareRevive'), true)
  console.log('✅ FeatureFlagTable 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 功能开关 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
