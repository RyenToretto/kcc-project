/**
 * [主题]: 读取官方 manifest，串起浏览 / 下载 / 换皮
 * [难度]: Medium
 * [前置]: EquipAndRewarded
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { resolveDownload, type CategoryId } from '../00_models/L00_SkinCatalog.ts'
import { DownloadGate, EquipStore, FakeRewardedAd } from './L01_EquipAndRewarded.ts'
import { UserLibrary } from './L00_UserLibrary.ts'

export type ManifestAsset = {
  id: string
  name: string
  category: CategoryId
  slot: string
  packId: string
  projectId: string
  author: string
  free?: boolean
  file: string
}

export type Manifest = {
  product: string
  creator: string
  projects: Array<{ id: string; name: string; author: string; packIds: string[] }>
  packs: Array<{ id: string; name: string; projectId: string; assetIds: string[] }>
  assets: ManifestAsset[]
}

export function loadManifestFromDisk(): Manifest {
  const here = dirname(fileURLToPath(import.meta.url))
  const path = join(here, '..', 'assets', 'manifest.json')
  return JSON.parse(readFileSync(path, 'utf8')) as Manifest
}

export function freeAssetIds(m: Manifest): Set<string> {
  return new Set(m.assets.filter((a) => a.free).map((a) => a.id))
}

export function assetsByCategory(m: Manifest, category: string): ManifestAsset[] {
  return m.assets.filter((a) => a.category === category)
}

export class SmjPlayerSession {
  readonly lib: UserLibrary
  readonly equip = new EquipStore()
  readonly gate: DownloadGate

  constructor(readonly manifest: Manifest) {
    const free = freeAssetIds(manifest)
    this.lib = new UserLibrary([...free])
    this.gate = new DownloadGate(this.lib, free)
    // 默认装备免费皮
    const bg = manifest.assets.find((a) => a.id === 'bg_hall')
    const frame = manifest.assets.find((a) => a.id === 'frame_cream')
    if (bg) this.equip.equip(bg.slot, bg.id, this.lib)
    if (frame) this.equip.equip(frame.slot, frame.id, this.lib)
  }

  async unlockWithAd(assetId: string, watchEnded: boolean): Promise<'ok' | 'need_ad' | 'owned' | 'skipped'> {
    if (this.lib.has(assetId)) return 'owned'
    if (this.gate.canTake(assetId) && this.gate.take(assetId) === 'ok') return 'ok'
    const ad = new FakeRewardedAd(watchEnded)
    ad.onClose((r) => this.gate.grantTicketIfEnded(r.isEnded))
    await ad.show()
    if (!watchEnded) return 'skipped'
    return this.gate.take(assetId)
  }

  unlockPack(packId: string): string[] {
    const ids = resolveDownload(
      'pack',
      packId,
      this.manifest.projects,
      this.manifest.packs,
      this.manifest.assets,
    )
    return ids
  }
}

export async function runTests(): Promise<void> {
  const m = loadManifestFromDisk()
  assert.equal(m.product, 'SweetMianJiang')
  assert.equal(m.creator, '小小山将将')
  assert.ok(m.assets.length >= 10)
  assert.ok(assetsByCategory(m, 'frame').length >= 3)

  const session = new SmjPlayerSession(m)
  assert.equal(session.equip.get('bg_main'), 'bg_hall')
  assert.equal(session.lib.has('ico_home'), true)

  assert.equal(await session.unlockWithAd('frame_gold', false), 'skipped')
  assert.equal(session.lib.has('frame_gold'), false)
  assert.equal(await session.unlockWithAd('frame_gold', true), 'ok')
  assert.equal(session.equip.equip('frame_avatar', 'frame_gold', session.lib), true)

  const packIds = session.unlockPack('pack_ico_basic')
  assert.ok(packIds.includes('ico_gift'))

  console.log('✅ ManifestPlayer 所有测试用例通过！')
}

export async function bootstrap(): Promise<void> {
  console.log('\n************ Manifest 玩家会话 ************\n')
  await runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) await bootstrap()
