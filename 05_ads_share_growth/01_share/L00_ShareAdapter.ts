/**
 * [主题]: 分享适配器（假 tt.showShareMenu / shareAppMessage）
 * [难度]: Medium
 * [前置]: 04 发布；激励视频课
 *
 * 官方分享指南：
 * https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/social-interaction/social-share-guide
 *
 * 被动分享：onShareAppMessage 返回分享参数
 * 主动分享：shareAppMessage(options)
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type SharePayload = {
  title?: string
  desc?: string
  channel?: string
  templateId?: string
  query?: string
}

export type ShareResult = { ok: boolean; errMsg?: string }

export interface ShareHost {
  showShareMenu: () => void
  hideShareMenu: () => void
  onShareAppMessage: (cb: () => SharePayload) => void
  shareAppMessage: (payload: SharePayload) => Promise<ShareResult>
}

export class FakeShareHost implements ShareHost {
  menuVisible = false
  private passive: (() => SharePayload) | null = null
  failNext = false
  lastActive: SharePayload | null = null
  lastPassive: SharePayload | null = null

  showShareMenu(): void {
    this.menuVisible = true
  }

  hideShareMenu(): void {
    this.menuVisible = false
  }

  onShareAppMessage(cb: () => SharePayload): void {
    this.passive = cb
  }

  /** 模拟用户点右上角分享 */
  triggerPassiveShare(): SharePayload {
    if (!this.passive) throw new Error('未注册 onShareAppMessage')
    const p = this.passive()
    this.lastPassive = p
    return p
  }

  async shareAppMessage(payload: SharePayload): Promise<ShareResult> {
    if (this.failNext) {
      this.failNext = false
      return { ok: false, errMsg: 'mock share fail' }
    }
    this.lastActive = payload
    return { ok: true }
  }
}

export class ShareController {
  constructor(private readonly host: ShareHost) {}

  enableMenuWith(payload: SharePayload): void {
    this.host.showShareMenu()
    this.host.onShareAppMessage(() => payload)
  }

  async invite(payload: SharePayload): Promise<ShareResult> {
    return this.host.shareAppMessage({ channel: 'invite', ...payload })
  }
}

export async function runTests(): Promise<void> {
  const host = new FakeShareHost()
  const ctrl = new ShareController(host)
  ctrl.enableMenuWith({ title: '来玩', desc: '超好玩小品', templateId: 'tpl1' })
  assert.equal(host.menuVisible, true)
  const passive = host.triggerPassiveShare()
  assert.equal(passive.title, '来玩')

  const ok = await ctrl.invite({ title: '邀请', templateId: 'tpl1' })
  assert.equal(ok.ok, true)
  assert.equal(host.lastActive?.channel, 'invite')

  host.failNext = true
  const bad = await ctrl.invite({ title: 'x' })
  assert.equal(bad.ok, false)

  console.log('✅ ShareAdapter 所有测试用例通过！')
}

export async function bootstrap(): Promise<void> {
  console.log('\n************ 分享适配器 ************\n')
  await runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) await bootstrap()
