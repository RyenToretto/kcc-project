# `07_backend_rank` | 存档、排行榜与开放数据域

- **目标**: 本地/服务端存档、分数防刷、开放数据域排行榜消息流
- **前置**: `04_douyin_publish`；后端可选 kgo/kjv/kpy
- **状态**: ✅ 已全量生成

## 课表

| 子目录 | 文件 | 内容 |
| --- | --- | --- |
| `00_save/` | `L00_LocalSaveStore.ts` | 本地存档读写模型 |
| `01_anti_cheat/` | `L00_ScoreSubmitGuard.ts` | 客户端侧提交校验（服务端仍需再验） |
| `02_open_data/` | `L00_OpenDataBridge.ts` | 主域↔开放域消息桥（假 tt） |
| `02_open_data/` | `CHECKLIST_opendata_rank.md` | SubContextView 与构建模板 |

## 资料

1. 开放数据域  
   https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/build-open-data-context.html
2. 发布抖音（生成开放数据域模板选项）  
   https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/publish-bytedance-mini-game.html
3. 抖音开放平台  
   https://developer.open-douyin.com/

## 验收

- [ ] 本地存档可单测；提交分数有上下限/时间校验
- [ ] 理解关系链数据只能在开放域读
- [ ] `npx tsx scripts/verify_modules.ts 07_backend_rank` 通过
