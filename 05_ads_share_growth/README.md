# `05_ads_share_growth` | 广告与分享增长

- **目标**: 激励视频 isEnded 发奖纪律、分享接入、运营红线意识
- **前置**: `04_douyin_publish`
- **状态**: ✅ 已全量生成

## 本阶段课表

| 子目录 | 课 / 清单 | 学什么 |
| --- | --- | --- |
| `00_rewarded_ad/` | `L00_RewardedAdAdapter.ts` | 假 tt 激励视频 + isEnded |
| `00_rewarded_ad/` | `CHECKLIST_rewarded_ad_real.md` | 真机广告位联调勾选 |
| `01_share/` | `L00_ShareAdapter.ts` | showShareMenu / shareAppMessage 假适配 |
| `01_share/` | `CHECKLIST_share.md` | 分享菜单与主动分享 |
| `02_compliance/` | `L00_AdPlacementGuard.ts` | 广告出现时机守卫（防违规） |
| `02_compliance/` | `CHECKLIST_ops_norms.md` | 运营规范阅读勾选 |

## 知识点与明文资料

1. 激励视频指南  
   https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/ad/incentive-ads
2. tt.createRewardedVideoAd  
   https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/api/javascript-api/ads/tt-create-rewarded-video-ad
3. 社交分享接入指南  
   https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/social-interaction/social-share-guide
4. 广告小游戏运营规范  
   https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/operation1/norms/norms

## 验收

- [ ] 假适配器：看完发奖、中途关闭不发奖、show 失败走 error
- [ ] 真机完成一次完整观看发奖（在 CHECKLIST 勾选）
- [ ] 分享菜单可显示；主动分享有假适配单测
- [ ] `npx tsx scripts/verify_modules.ts 05_ads_share_growth` 通过

## 下一阶段

`06_assets_perf`：分包、远程资源、性能。
