---
name: cocos-study-generator
description: >-
  Generate Cocos Creator 3.8 + Douyin mini-game learning modules for kcc-project
  (00_editor_basics … 10_capstone_minigame). Produces L00_*.ts lessons with
  Chinese comments, runTests()+bootstrap(), offline tt.* mocks, and npm verify.
  Use when initializing or expanding any NN_xxx stage under kcc-project.
---

# Cocos Study Generator (`kcc-project`)

为 `kcc-project` 生成可验证的学习课：引擎概念 / 玩法系统 / 抖音发布与商业化适配器（假 `tt`），对齐规则文件。

## 何时启用

- 「按 cocos-study-generator / kcc 规范初始化某阶段」
- 「全自动生成下一阶段 / 把路线图全部做完」
- 审计课是否合格、补抖音广告/分享/排行榜相关课

## Workflow

1. 读根 README 与 references/roadmap.md，按编号生成，一次一个 `NN_xxx`。
2. 读 references/templates.md 与 .cursor/rules/kcc-learning-standards.mdc。
3. 引擎默认 Cocos Creator **3.8.x**；发布默认 **抖音小游戏**。
4. `L*.ts` 必须离线可测；编辑器步骤写成 `CHECKLIST_*.md`（逐步勾选）。
5. 资料 URL 必须明文且已核实；优先官方文档。
6. verify 通过后单独 commit；用户要求再 push。

## 验证

```bash
npm install
npm run verify
npx tsx scripts/verify_modules.ts 03_gameplay_systems
```

## 触发示例

```text
按 cocos-study-generator 初始化 00_editor_basics
```

```text
全自动把 README 阶段路线里还没生成的目录都做完，分批次提交并 push
```
