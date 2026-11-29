---
name: task-ledger
description: >-
  轻量任务台账：登记 docs/task/t{seq}-{slug}.md 与 TASK.md 活跃看板。
  Use when 开新台账、登记任务、实现/开发/优化/修复前需要台账，或收口 ✅/清理旧台账。
---

# 任务台账（轻量）

先读 [`.cursor/rules/task-ledger.mdc`](../../rules/task-ledger.mdc)。

## 开新台账

1. 扫 `docs/task/t*-*.md`，取最大 `seq` + 1，生成 `t{seq}-{slug}.md`。
2. 同主题未说「开新台账」→ 只在现有文件追加 `-NN`。
3. 活跃项写入 `docs/task/TASK.md` 对应状态表。
4. **再**写代码。

## 登记与编码

1. 用户说实现 / 开发 / 优化 / 修复 → 先台账再编码。
2. 阻塞原因写进台账；产品未拍板走 skill `wait-confirm`。
3. `✅` 后从 `TASK.md` 删行，细节留在 `{id}.md`。
4. UI 相关 `✅`：先按 skill `playwright-mcp-debug` 跑通留证，再改状态。

## 清理（可选）

全 ✅、且最近一次相关提交已较久、用户同意时，可删对应 `t*-*.md` 并去掉 `TASK.md` 链接。永不删 `TASK.md` 本身。
