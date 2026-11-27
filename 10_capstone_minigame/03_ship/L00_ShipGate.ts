/**
 * [主题]: 毕业上架门禁（聚合 04/05/09 检查）
 * [难度]: Easy
 * [前置]: CapstoneSpec
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type ShipFlags = {
  packageOk: boolean
  artifactOk: boolean
  rewardedDiscipline: boolean
  shareOk: boolean
  normsRead: boolean
}

export function canShip(f: ShipFlags): { ok: boolean; blockers: string[] } {
  const blockers: string[] = []
  if (!f.packageOk) blockers.push('包体超限')
  if (!f.artifactOk) blockers.push('产物缺 game.json/project.config.json')
  if (!f.rewardedDiscipline) blockers.push('激励未按 isEnded 发奖')
  if (!f.shareOk) blockers.push('分享未接入')
  if (!f.normsRead) blockers.push('未读运营规范')
  return { ok: blockers.length === 0, blockers }
}

export function runTests(): void {
  assert.equal(
    canShip({
      packageOk: true,
      artifactOk: true,
      rewardedDiscipline: true,
      shareOk: true,
      normsRead: true,
    }).ok,
    true,
  )
  assert.ok(
    canShip({
      packageOk: false,
      artifactOk: true,
      rewardedDiscipline: true,
      shareOk: true,
      normsRead: true,
    }).blockers.includes('包体超限'),
  )
  console.log('✅ ShipGate 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 上架门禁 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
