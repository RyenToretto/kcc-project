/**
 * [主题]: 毕业项目增长套件（激励翻倍 + 分享复活）
 * [难度]: Medium
 * [前置]: 05_ads_share_growth
 *
 * https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/ad/incentive-ads
 * https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/social-interaction/social-share-guide
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export class CapstoneGrowthKit {
  rewardMultiplier = 1
  reviveTokens = 0

  /** 仅完整观看后调用 */
  onRewardedEnded(isEnded: boolean): void {
    if (isEnded) this.rewardMultiplier = 2
  }

  onShareSuccess(): void {
    this.reviveTokens += 1
  }

  consumeRevive(): boolean {
    if (this.reviveTokens <= 0) return false
    this.reviveTokens -= 1
    return true
  }

  applyReward(base: number): number {
    return base * this.rewardMultiplier
  }
}

export function runTests(): void {
  const kit = new CapstoneGrowthKit()
  kit.onRewardedEnded(false)
  assert.equal(kit.applyReward(10), 10)
  kit.onRewardedEnded(true)
  assert.equal(kit.applyReward(10), 20)

  assert.equal(kit.consumeRevive(), false)
  kit.onShareSuccess()
  assert.equal(kit.consumeRevive(), true)
  assert.equal(kit.consumeRevive(), false)

  console.log('✅ CapstoneGrowthKit 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 增长套件 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
