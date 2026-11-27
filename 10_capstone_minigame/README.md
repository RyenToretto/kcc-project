# `10_capstone_minigame` | 超小品毕业项目

- **目标**: 单关完整玩法 + 分享 + 激励视频 + 可在抖音开发者工具运行
- **前置**: `00`～`09` 全部学完（可边做边回查）
- **状态**: ✅ 已全量生成

## 交付物（必须）

1. 单关完整玩法（开始→进行→胜/负）
2. 分享能力（菜单或主动分享）
3. 激励视频（完整观看发奖）
4. 发布到抖音开发者工具可玩
5. 本目录 README / CHECKLIST 写清构建步骤与合规点

## 课表（可离线单测的骨架）

| 子目录 | 文件 | 内容 |
| --- | --- | --- |
| `00_design/` | `L00_CapstoneSpec.ts` | 毕业规格验收器 |
| `01_gameplay/` | `L00_SingleLevelLoop.ts` | 单关循环（状态机+得分） |
| `02_growth/` | `L00_CapstoneGrowthKit.ts` | 分享+激励组合门面 |
| `03_ship/` | `L00_ShipGate.ts` | 上架门禁聚合 |
| `03_ship/` | `CHECKLIST_capstone_ship.md` | 毕业验收勾选 |

## 推荐玩法（任选其一，保持超小品）

- 「限时点消」：点掉 N 个目标，超时失败；结算可选激励翻倍
- 「一击闪避」：左右躲障碍，撞到失败；分享复活一次

## 资料（构建与合规）

- https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/publish-bytedance-mini-game.html
- https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/ad/incentive-ads
- https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/social-interaction/social-share-guide
- https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/operation1/norms/norms
- https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/dev-tools/developer-instrument-update-and-download

## 验收

- [ ] 离线：`npx tsx scripts/verify_modules.ts 10_capstone_minigame` 通过
- [ ] 真机/开发者工具：可玩 + 分享 + 激励 isEnded 发奖
- [ ] 根 README 状态表本阶段为 ✅
