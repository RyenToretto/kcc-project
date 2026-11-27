# `06_assets_perf` | 分包、远程资源与性能

- **目标**: Asset Bundle / 小游戏分包、远程包、缓存与 DrawCall 意识
- **前置**: `04_douyin_publish`（已理解主包 4MB）
- **状态**: ✅ 已全量生成

## 课表

| 子目录 | 文件 | 内容 |
| --- | --- | --- |
| `00_bundle/` | `L00_BundlePlan.ts` | 主包/分包/远程划分策略 |
| `00_bundle/` | `CHECKLIST_asset_bundle.md` | 编辑器配置 Bundle |
| `01_cache/` | `L00_CachePolicy.ts` | 缓存命中与清理策略模型 |
| `02_drawcall/` | `L00_DrawCallHints.ts` | 合图与打断合批直觉 |
| `02_drawcall/` | `CHECKLIST_perf_pass.md` | 性能自查清单 |

## 资料

1. Asset Bundle  
   https://docs.cocos.com/creator/3.8/manual/zh/asset/bundle.html
2. 小游戏分包  
   https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/subpackage.html
3. 缓存管理器  
   https://docs.cocos.com/creator/3.8/manual/zh/asset/cache-manager.html
4. 发布抖音（远程资源地址）  
   https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/publish-bytedance-mini-game.html
5. 动态合图相关（Sprite Packable 等，见 Sprite/SpriteFrame 文档）  
   https://docs.cocos.com/creator/3.8/manual/zh/ui-system/components/editor/sprite.html  
   https://docs.cocos.com/creator/3.8/manual/zh/asset/sprite-frame.html

## 验收

- [ ] 能画出「首包必留 / 进分包 / 进远程」三类资源
- [ ] 知道 `assetManager.cacheManager` 何时 clearLRU
- [ ] `npx tsx scripts/verify_modules.ts 06_assets_perf` 通过
