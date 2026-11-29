# t1-smj-p0-close · 甜面将 P0 收口

> 对照：`dy01_sweet_mian_jiang/docs/PHASE1.md`、`MASTER_PLAN.md` §P0  
> 已有：模型课 + 官方 SVG/manifest + Web 广场（分类浏览 / 激励单件 / 装备背景·边框）+ `pw:smj` 门禁

## 状态总览

| 子任务 | 状态 | 说明 |
| --- | --- | --- |
| t1-smj-p0-close-01 | ✅ | 广场：按 Project / Pack 浏览；支持「下载这一套」（Web client + pw） |
| t1-smj-p0-close-02 | ⭕️ | 激励：UI 可模拟「中途关闭不发奖」；每日免费 N 次可配置 |
| t1-smj-p0-close-03 | ⭕️ | 拼豆：网格预览（非仅静图） |
| t1-smj-p0-close-04 | ⭕️ | 本游戏槽位：icon / panel 等可装备并在舞台可见 |
| t1-smj-p0-close-05 | ⭕️ | 远程图策略说明 + client 支持换 baseURL（占位本地、余下可指 CDN） |
| t1-smj-p0-close-06 | ⭕️ | Cocos 3.8 抖音工程骨架：读同一 manifest、假广告单测对齐 |
| t1-smj-p0-close-07 | ⚠️ | Playwright：套装场景已覆盖；拼豆预览等新场景待补 |

## 本阶段明确不做（标 ❎，勿开做）

| 项 | 原因 |
| --- | --- |
| Web 创作台 / 非小山 UGC | PHASE1 明确 P1 |
| 支付 / IAP | 仅激励 |
| 完整拼豆说明书导出 | MASTER P0 不做 |
| 真后端 API | P0 静态 manifest 即可 |

## 完成定义（P0 Web+门禁）

- `npm run verify:smj` 全绿  
- 涉及 client 的子任务：`npm run pw:smj` → `report.ok === true`，console 洁净，截图在 `.playwright-mcp/logs/`  
- PHASE1「必须有」中除 Cocos 真机包外的玩家路径，在本地 Web 可演示  

## 笔记

- 流程：UI 改动 → chrome-debug + serve + `pw:smj` → 再 commit（见 playwright rule 门禁）。  
- `-06` Cocos 骨架可与 Web 收口并行，但勿阻塞 `-01`～`-05`。
