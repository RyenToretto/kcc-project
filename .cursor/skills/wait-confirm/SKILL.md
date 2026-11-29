---
name: wait-confirm
description: >-
  Opens confirmation docs under docs/waitConfirm/ for unfrozen product or contract
  decisions. Use when 待确认、拍板、合同未冻结, or before implementing ambiguous behavior.
---

# 确认队列（waitConfirm）

先读 [`.cursor/rules/wait-confirm.mdc`](../../rules/wait-confirm.mdc)。

## 原则

- QA 放在 `docs/waitConfirm/*.md`（无 owner 子目录）。
- 未拍板结论**不得**写进用户可见文案或当成已实现能力。
- 文档已写死 → 不开 QA。

## 回复栏选型

| 问题类型 | 回复栏 |
| --- | --- |
| 做不做、默认值、验收裁剪、归谁 | 精确决策（七项：结论 / 范围 / 不做项 / 验收 / 风险 / 回复状态 / 备注） |
| path、字段、错误码、激励回调、权限语义 | 精确合同（九项：path 或行为 / 字段 / 错误码 / 时间与幂等 / 权限 / 兼容 / 验收 / 回复状态 / 备注） |

同一文档不要混用两种回复栏。

## 新建

1. 文首写任务号、真源路径、**为何文档仍未覆盖**。
2. 每个 `## QA-{id}：标题` + A/B/C + `### QA-{id} 回复`（待回复）。
3. 更新 `manifest.json`：`{ "file": "xxx.md", "qaIds": ["1", …] }`。
4. 台账只阻塞该 QA 对应能力（`⛔️`）。

## 收回回复之后

「回复状态：已回复」才算数 → 改代码或标 `❎` → 删 QA 文件 → 更新 manifest。
