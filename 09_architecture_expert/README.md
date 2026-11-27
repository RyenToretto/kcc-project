# `09_architecture_expert` | 架构与专家工程化

- **目标**: 模块边界、配置驱动、埋点、审核清单、多端构建差异意识
- **前置**: 00～08；准备带人/长线项目
- **状态**: ✅ 已全量生成

## 课表

| 子目录 | 文件 | 内容 |
| --- | --- | --- |
| `00_boundaries/` | `L00_ModuleBoundaryMap.ts` | 玩法/UI/平台/商业化边界 |
| `01_config_driven/` | `L00_FeatureFlagTable.ts` | 功能开关与关卡配置门面 |
| `02_telemetry/` | `L00_AnalyticsFacade.ts` | 埋点门面（假上报） |
| `03_release/` | `L00_LaunchChecklist.ts` | 上架前检查项机器可读 |
| `03_release/` | `CHECKLIST_expert_release.md` | 人工审核清单 |

## 资料

1. 手册总入口（按需回查各章）  
   https://docs.cocos.com/creator/3.8/manual/zh/
2. 抖音发布  
   https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/publish-bytedance-mini-game.html
3. 运营规范  
   https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/operation1/norms/norms
4. 分包与远程  
   https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/subpackage.html  
   https://docs.cocos.com/creator/3.8/manual/zh/asset/cache-manager.html

## 验收

- [ ] 能画出模块依赖图（平台适配不侵入玩法）
- [ ] 上架清单可逐项勾选
- [ ] `npx tsx scripts/verify_modules.ts 09_architecture_expert` 通过
