/**
 * [主题]: 毕业项目规格验收器
 * [难度]: Easy
 * [前置]: 全路线
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type CapstoneSpec = {
  singleLevelPlayable: boolean
  shareIntegrated: boolean
  rewardedWithIsEnded: boolean
  opensInDouyinDevtools: boolean
  readmeHasBuildSteps: boolean
}

export function grade(spec: CapstoneSpec): { passed: boolean; missing: string[] } {
  const labels: Record<keyof CapstoneSpec, string> = {
    singleLevelPlayable: '单关可玩',
    shareIntegrated: '分享已接入',
    rewardedWithIsEnded: '激励视频 isEnded 发奖',
    opensInDouyinDevtools: '开发者工具可打开',
    readmeHasBuildSteps: 'README 含构建步骤',
  }
  const missing = (Object.keys(labels) as (keyof CapstoneSpec)[])
    .filter((k) => !spec[k])
    .map((k) => labels[k])
  return { passed: missing.length === 0, missing }
}

export function runTests(): void {
  assert.equal(
    grade({
      singleLevelPlayable: true,
      shareIntegrated: true,
      rewardedWithIsEnded: true,
      opensInDouyinDevtools: true,
      readmeHasBuildSteps: true,
    }).passed,
    true,
  )
  const bad = grade({
    singleLevelPlayable: true,
    shareIntegrated: false,
    rewardedWithIsEnded: true,
    opensInDouyinDevtools: false,
    readmeHasBuildSteps: true,
  })
  assert.equal(bad.passed, false)
  assert.ok(bad.missing.includes('分享已接入'))
  console.log('✅ CapstoneSpec 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 毕业规格 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
