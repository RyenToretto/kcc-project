/**
 * [主题]: 槽位换皮 + 激励视频下载权（假 tt）
 * [难度]: Medium
 * [前置]: UserLibrary；05 激励课
 *
 * https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/ad/incentive-ads
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { UserLibrary } from './L00_UserLibrary.ts'

export type EquipMap = Record<string, string>

export class EquipStore {
  private map: EquipMap = {}

  get(slot: string): string | undefined {
    return this.map[slot]
  }

  /** 仅允许已拥有的 asset */
  equip(slot: string, assetId: string, lib: UserLibrary): boolean {
    if (!lib.has(assetId)) return false
    this.map[slot] = assetId
    return true
  }

  snapshot(): EquipMap {
    return { ...this.map }
  }

  load(data: EquipMap): void {
    this.map = { ...data }
  }
}

export type CloseResult = { isEnded: boolean }

export class FakeRewardedAd {
  private closeHandlers: Array<(r: CloseResult) => void> = []

  constructor(
    private ended: boolean,
    private fail = false,
  ) {}

  onClose(cb: (r: CloseResult) => void): void {
    this.closeHandlers.push(cb)
  }

  async show(): Promise<void> {
    if (this.fail) throw new Error('ad show fail')
    for (const h of this.closeHandlers) h({ isEnded: this.ended })
  }
}

export class DownloadGate {
  private tickets = 0

  constructor(
    private readonly lib: UserLibrary,
    private readonly freeIds: ReadonlySet<string>,
  ) {}

  get ticketCount(): number {
    return this.tickets
  }

  /** 完整观看后发 1 张下载权 */
  grantTicketIfEnded(isEnded: boolean): void {
    if (isEnded) this.tickets += 1
  }

  canTake(assetId: string): boolean {
    if (this.lib.has(assetId)) return true
    if (this.freeIds.has(assetId)) return true
    return this.tickets > 0
  }

  /** 领取进库；付费件消耗 ticket */
  take(assetId: string): 'ok' | 'need_ad' | 'owned' {
    if (this.lib.has(assetId)) return 'owned'
    if (this.freeIds.has(assetId)) {
      this.lib.add(assetId)
      return 'ok'
    }
    if (this.tickets <= 0) return 'need_ad'
    this.tickets -= 1
    this.lib.add(assetId)
    return 'ok'
  }
}

export async function runTests(): Promise<void> {
  const lib = new UserLibrary(['frame_cream'])
  const equip = new EquipStore()
  assert.equal(equip.equip('frame_avatar', 'frame_gold', lib), false)
  assert.equal(equip.equip('frame_avatar', 'frame_cream', lib), true)
  assert.equal(equip.get('frame_avatar'), 'frame_cream')

  const free = new Set(['ico_home', 'bg_hall', 'frame_cream'])
  const gate = new DownloadGate(lib, free)
  assert.equal(gate.take('ico_home'), 'ok')
  assert.equal(gate.take('frame_gold'), 'need_ad')

  const ad = new FakeRewardedAd(true)
  ad.onClose((r) => gate.grantTicketIfEnded(r.isEnded))
  await ad.show()
  assert.equal(gate.ticketCount, 1)
  assert.equal(gate.take('frame_gold'), 'ok')
  assert.equal(gate.ticketCount, 0)
  assert.equal(equip.equip('frame_avatar', 'frame_gold', lib), true)

  const skip = new FakeRewardedAd(false)
  const gate2 = new DownloadGate(new UserLibrary(), free)
  skip.onClose((r) => gate2.grantTicketIfEnded(r.isEnded))
  await skip.show()
  assert.equal(gate2.ticketCount, 0)

  console.log('✅ EquipAndRewarded 所有测试用例通过！')
}

export async function bootstrap(): Promise<void> {
  console.log('\n************ 换皮与激励下载 ************\n')
  await runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) await bootstrap()
