# t1-smj-p0-close · 甜面将 P0 收口

> 对照：`dy01_sweet_mian_jiang/docs/PHASE1.md`、`MASTER_PLAN.md` §P0  
> 已有：模型课 + 官方 SVG/manifest + Web 广场（分类浏览 / 激励单件 / 装备背景·边框）+ `pw:smj` 门禁

## 状态总览

| 子任务 | 状态 | 说明 |
| --- | --- | --- |
| t1-smj-p0-close-01 | ✅ | 广场：按 Project / Pack 浏览；支持「下载这一套」（Web client + pw） |
| t1-smj-p0-close-02 | ✅ | 激励：中途关闭不发奖；每日免费 N=1 |
| t1-smj-p0-close-03 | ✅ | 拼豆说明书：格内色号 + 材料清单；`PERLER_SHEET.md` |
| t1-smj-p0-close-03b | ✅ | 小山创作台入口（多类型）；拼豆格编辑+实时清单；其它类型占位 |
| t1-smj-p0-close-03c | ✅ | 拼豆：无限画布（缩放/平移）+ 上传图最近色号填格 |
| t1-smj-p0-close-04 | ⭕️ | 本游戏槽位：icon / panel 等可装备并在舞台可见 |
| t1-smj-p0-close-05 | ⭕️ | 远程图策略说明 + client 支持换 baseURL（占位本地、余下可指 CDN） |
| t1-smj-p0-close-06 | ⭕️ | Cocos 3.8 抖音工程骨架：读同一 manifest、假广告单测对齐 |
| t1-smj-p0-close-07 | ⚠️ | Playwright：拼豆说明书+创作台已覆盖；后续随新 UI 补 |

## 本阶段明确不做（标 ❎，勿开做）

| 项 | 原因 |
| --- | --- |
| 非小山开放 UGC | PHASE1 白名单仅小山 |
| 支付 / IAP | 仅激励 |
| 完整点线面画布（非拼豆）深度编辑 | 入口已有；画布深化属 P1 |
| 真后端 API | P0 静态 manifest 即可 |

## 完成定义（P0 Web+门禁）

- `npm run verify:smj` 全绿  
- 涉及 client 的子任务：`npm run pw:smj` → `report.ok === true`，console 洁净，截图在 `.playwright-mcp/logs/`  
- PHASE1「必须有」中除 Cocos 真机包外的玩家路径，在本地 Web 可演示  

## 笔记

- 流程：UI 改动 → chrome-debug + serve + `pw:smj` → 再 commit（见 playwright rule 门禁）。  
- `-06` Cocos 骨架可与 Web 收口并行，但勿阻塞 `-01`～`-05`。
