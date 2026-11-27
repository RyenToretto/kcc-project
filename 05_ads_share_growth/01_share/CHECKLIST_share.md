# CHECKLIST｜分享接入

> https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/social-interaction/social-share-guide

## 被动分享（右上角）

- [ ] `tt.showShareMenu()` 显示转发按钮
- [ ] `tt.onShareAppMessage` 返回 title/desc/templateId（素材需后台审核）
- [ ] 了解 tip：抖音 title/desc 长度建议短于头条（见官方表）

## 主动分享

- [ ] 游戏内按钮调用 `tt.shareAppMessage`（如 channel: 'invite'）
- [ ] success / fail 回调有日志或 UI

## 进阶（选修）

- [ ] 录屏分享 channel: 'video'（另读官方录屏文档）
- [ ] 图文 channel: 'picture'

离线单测：`L00_ShareAdapter.ts`
