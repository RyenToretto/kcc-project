/**
 * [主题]: 广告出现时机守卫（降低拒审风险）
 * [难度]: Medium
 * [前置]: 激励视频；游戏状态机
 *
 * 运营规范（必读）：
 * https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/operation1/norms/norms
 *
 * 本课用规则引擎模拟「何时允许展示激励入口」，不替代完整合规审查。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type GameMoment =
  | 'boot_splash'
  | 'playing'
  | 'settlement'
  | 'optional_double_reward'
  | 'forced_block_gate'

export function canShowRewardedEntry(moment: GameMoment): { allowed: boolean; why: string } {
  switch (moment) {
    case 'optional_double_reward':
    case 'settlement':
      return { allowed: true, why: '结算/可选翻倍：用户主动点看' }
    case 'playing':
      return { allowed: true, why: '进行中可选复活等：需用户点击，勿自动强弹' }
    case 'boot_splash':
      return { allowed: false, why: '启动闪屏强塞广告极易违规/差评' }
    case 'forced_block_gate':
      return { allowed: false, why: '强制阻断关卡不看广告不能玩：高风险' }
    default:
      return { allowed: false, why: '未知时机，默认禁止' }
  }
}

export function runTests(): void {
  assert.equal(canShowRewardedEntry('optional_double_reward').allowed, true)
  assert.equal(canShowRewardedEntry('settlement').allowed, true)
  assert.equal(canShowRewardedEntry('boot_splash').allowed, false)
  assert.equal(canShowRewardedEntry('forced_block_gate').allowed, false)
  assert.equal(canShowRewardedEntry('playing').allowed, true)

  console.log('✅ AdPlacementGuard 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 广告时机守卫 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
