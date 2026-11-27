/**
 * [主题]: 抖音开发者工具打开计划（离线校验）
 * [难度]: Easy
 * [前置]: 已有构建产物路径概念
 *
 * 工具下载：
 * https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/dev-tools/developer-instrument-update-and-download
 * 工具概览：
 * https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/dev-tools/mini-app-developer-instrument
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type OpenPlan = {
  toolInstalled: boolean
  artifactPath: string
  appId: string
  mode: 'preview' | 'real-device' | 'upload'
}

export function canOpenInDevtools(plan: OpenPlan): { ok: boolean; reason: string } {
  if (!plan.toolInstalled) return { ok: false, reason: '未安装抖音开发者工具' }
  if (!plan.artifactPath.trim()) return { ok: false, reason: '缺少构建产物路径' }
  if (!plan.appId.trim()) return { ok: false, reason: '缺少 AppID' }
  return { ok: true, reason: `可用工具以 ${plan.mode} 打开 ${plan.artifactPath}` }
}

export function runTests(): void {
  assert.equal(
    canOpenInDevtools({
      toolInstalled: false,
      artifactPath: '/x',
      appId: 'tt1',
      mode: 'preview',
    }).ok,
    false,
  )
  const ok = canOpenInDevtools({
    toolInstalled: true,
    artifactPath: '/proj/build/bytedance-mini-game',
    appId: 'tt123',
    mode: 'real-device',
  })
  assert.equal(ok.ok, true)
  assert.ok(ok.reason.includes('real-device'))

  console.log('✅ DevtoolsOpenPlan 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 开发者工具打开计划 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
