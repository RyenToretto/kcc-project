# CHECKLIST｜激励视频真机联调

> 先过 `L00_RewardedAdAdapter.ts` 单测，再换真 `tt.createRewardedVideoAd`。  
> 指南：https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/ad/incentive-ads  
> API：https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/api/javascript-api/ads/tt-create-rewarded-video-ad

## 后台

- [ ] 流量主 / 广告位开通，拿到激励视频 adUnitId（以开放平台当前后台路径为准）

## 代码纪律

- [ ] `onClose` 里仅当 `res.isEnded === true` 发奖
- [ ] `onError` / show fail 有兜底 UI（提示稍后再试），不发奖
- [ ] 避免在强制关卡阻断处强弹广告（见运营规范）

## 真机

- [ ] 开发者工具或真机：完整看完 → 发奖
- [ ] 中途关闭 → 不发奖
