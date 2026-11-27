# `04_douyin_publish` | 发布抖音小游戏

- **目标**: 走通 Creator 构建 → bytedance-mini-game 产物 → 抖音开发者工具预览/上传
- **前置**: `03_gameplay_systems`（有可玩内容再发）
- **状态**: ✅ 已全量生成

## 本阶段课表

| 子目录 | 课 / 清单 | 学什么 |
| --- | --- | --- |
| `00_platform_facts/` | `L00_PackageBudget.ts` | 主包 4MB / 整包 20MB 纪律模型 |
| `01_build_pipeline/` | `L00_BuildArtifactGuard.ts` | 产物目录与必填文件检查 |
| `01_build_pipeline/` | `CHECKLIST_build_bytedance.md` | 构建面板逐步勾选 |
| `02_devtools/` | `L00_DevtoolsOpenPlan.ts` | 开发者工具打开路径与 AppID 校验 |
| `02_devtools/` | `CHECKLIST_devtools_preview.md` | 工具安装、预览、真机 |

## 知识点与明文资料

1. Creator 发布到抖音小游戏  
   https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/publish-bytedance-mini-game.html
2. 小游戏分包  
   https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/subpackage.html
3. 抖音小游戏接入指南  
   https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/guide/minigame/minigame-access
4. 开发指南（game.js / game.json）  
   https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/dev-guide/bytedance-mini-game
5. 开发者工具下载  
   https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/dev-tools/developer-instrument-update-and-download
6. 开发者工具概览  
   https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/dev-tools/mini-app-developer-instrument
7. 引擎适配（Cocos）  
   https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/game-engine/cocos-laya-egret
8. project.config.json  
   https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/dev-tools/code-edit/project-config/
9. 开放平台首页  
   https://developer.open-douyin.com/

## 验收

- [ ] 构建出 `build/.../bytedance-mini-game`，含 `game.json` 与 `project.config.json`
- [ ] 抖音开发者工具打开该目录可玩
- [ ] 能口述主包≤4MB、整包≤20MB（以平台文档为准）
- [ ] `npx tsx scripts/verify_modules.ts 04_douyin_publish` 通过

## 下一阶段

`05_ads_share_growth`：激励视频与分享。
