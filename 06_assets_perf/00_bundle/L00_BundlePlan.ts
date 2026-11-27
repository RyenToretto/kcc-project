/**
 * [主题]: 主包 / 分包 / 远程 划分策略
 * [难度]: Medium
 * [前置]: 04 包体预算
 *
 * https://docs.cocos.com/creator/3.8/manual/zh/asset/bundle.html
 * https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/subpackage.html
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type Placement = 'main' | 'subpackage' | 'remote'

export type AssetHint = {
  id: string
  neededOnBoot: boolean
  sizeMb: number
  rarelyUsed: boolean
}

export function placeAsset(a: AssetHint): Placement {
  if (a.neededOnBoot) return 'main'
  if (a.rarelyUsed || a.sizeMb >= 2) return 'remote'
  return 'subpackage'
}

export function summarize(assets: readonly AssetHint[]): Record<Placement, number> {
  const out: Record<Placement, number> = { main: 0, subpackage: 0, remote: 0 }
  for (const a of assets) out[placeAsset(a)] += a.sizeMb
  return out
}

export function runTests(): void {
  assert.equal(
    placeAsset({ id: 'boot-ui', neededOnBoot: true, sizeMb: 0.5, rarelyUsed: false }),
    'main',
  )
  assert.equal(
    placeAsset({ id: 'level-pack', neededOnBoot: false, sizeMb: 1, rarelyUsed: false }),
    'subpackage',
  )
  assert.equal(
    placeAsset({ id: 'skin-hq', neededOnBoot: false, sizeMb: 3, rarelyUsed: true }),
    'remote',
  )
  const sum = summarize([
    { id: 'a', neededOnBoot: true, sizeMb: 2, rarelyUsed: false },
    { id: 'b', neededOnBoot: false, sizeMb: 1, rarelyUsed: false },
    { id: 'c', neededOnBoot: false, sizeMb: 4, rarelyUsed: true },
  ])
  assert.deepEqual(sum, { main: 2, subpackage: 1, remote: 4 })
  console.log('✅ BundlePlan 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ Bundle 划分 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
