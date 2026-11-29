# 确认队列（waitConfirm）

规范：`.cursor/rules/wait-confirm.mdc`  
动手：`.cursor/skills/wait-confirm/SKILL.md`

未拍板事项放本目录 `*.md`，并登记 `manifest.json`。已回复并落地后删除对应 QA。

## QA 模板（精确决策）

```markdown
# 待确认：<主题>

任务：tN-xxx  
真源：<docs 路径>  
为何仍缺：<一句话>

## QA-1：标题

- A：…
- B：…（推荐）
- C：…

### QA-1 回复

- 结论：
- 范围：
- 不做项：
- 验收：
- 风险：
- 回复状态：待回复
- 备注：

---
```

## QA 模板（精确合同）

回复栏九项：path 或行为 / 字段 / 错误码 / 时间与幂等 / 权限 / 兼容 / 验收 / 回复状态 / 备注。
