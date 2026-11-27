/**
 * [主题]: 激励视频适配器（离线假 tt + isEnded 发奖纪律）
 * [难度]: Medium
 * [前置]: 04_douyin_publish 概念；真机对接前先过本课单测
 *
 * 官方指南：
 * https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/ad/incentive-ads
 * API：
 * https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/api/javascript-api/ads/tt-create-rewarded-video-ad
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type CloseResult = { isEnded: boolean }

export interface RewardedVideoLike {
  show: () => Promise<void>
  onClose: (cb: (res: CloseResult) => void) => void
  onError: (cb: (err: { errMsg: string }) => void) => void
}

/** 假广告：可配置是否完整观看、是否展示失败 */
export class FakeRewardedVideo implements RewardedVideoLike {
  private closeHandlers: Array<(res: CloseResult) => void> = []
  private errorHandlers: Array<(err: { errMsg: string }) => void> = []

  constructor(
    private readonly ended: boolean,
    private readonly failShow = false,
  ) {}

  onClose(cb: (res: CloseResult) => void): void {
    this.closeHandlers.push(cb)
  }

  onError(cb: (err: { errMsg: string }) => void): void {
    this.errorHandlers.push(cb)
  }

  async show(): Promise<void> {
    if (this.failShow) {
      const err = { errMsg: '1004 mock no fill' }
      for (const h of this.errorHandlers) h(err)
      throw new Error(err.errMsg)
    }
    for (const h of this.closeHandlers) h({ isEnded: this.ended })
  }
}

export class RewardedAdController {
  private rewardCount = 0

  constructor(private readonly ad: RewardedVideoLike) {
    this.ad.onClose((res) => {
      if (res.isEnded) this.rewardCount += 1
    })
  }

  get rewards(): number {
    return this.rewardCount
  }

  async play(): Promise<'rewarded' | 'skipped' | 'error'> {
    const before = this.rewardCount
    try {
      await this.ad.show()
      return this.rewardCount > before ? 'rewarded' : 'skipped'
    } catch {
      return 'error'
    }
  }
}

export function runTests(): void {
  const ok = new RewardedAdController(new FakeRewardedVideo(true))
  // show 同步触发 onClose
  void ok.play().then((r) => assert.equal(r, 'rewarded'))
  assert.equal(ok.rewards, 1)

  const skip = new RewardedAdController(new FakeRewardedVideo(false))
  void skip.play()
  assert.equal(skip.rewards, 0)

  const bad = new RewardedAdController(new FakeRewardedVideo(true, true))
  void bad.play().then((r) => assert.equal(r, 'error'))
  assert.equal(bad.rewards, 0)

  console.log('✅ RewardedAdAdapter 所有测试用例通过！')
}

export async function bootstrap(): Promise<void> {
  console.log('\n************ 激励视频适配器 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) await bootstrap()
