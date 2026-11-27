/**
 * [主题]: 抖音构建产物完整性守卫
 * [难度]: Easy
 * [前置]: 包体预算
 *
 * https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/publish-bytedance-mini-game.html
 *
 * 构建后默认在 build 下生成 bytedance-mini-game（以任务名为准），
 * 内含 game.json、project.config.json。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export const REQUIRED_FILES = ['game.json', 'project.config.json'] as const

export type ArtifactListing = {
  folderName: string
  files: string[]
  appIdInProjectConfig?: string
}

export function isLikelyBytedanceFolder(name: string): boolean {
  return name.toLowerCase().includes('bytedance') || name.toLowerCase().includes('douyin')
}

export function validateArtifact(listing: ArtifactListing): { ok: boolean; missing: string[] } {
  const missing = REQUIRED_FILES.filter((f) => !listing.files.includes(f))
  if (!listing.appIdInProjectConfig) missing.push('project.config.json.appid')
  return { ok: missing.length === 0, missing }
}

export function runTests(): void {
  assert.equal(isLikelyBytedanceFolder('bytedance-mini-game'), true)
  const bad = validateArtifact({
    folderName: 'bytedance-mini-game',
    files: ['game.json'],
  })
  assert.equal(bad.ok, false)
  assert.ok(bad.missing.includes('project.config.json'))
  assert.ok(bad.missing.includes('project.config.json.appid'))

  const good = validateArtifact({
    folderName: 'bytedance-mini-game',
    files: ['game.json', 'project.config.json', 'game.js'],
    appIdInProjectConfig: 'ttxxxxxxxx',
  })
  assert.equal(good.ok, true)

  console.log('✅ BuildArtifactGuard 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 构建产物守卫 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
