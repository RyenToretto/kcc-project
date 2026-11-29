---
name: playwright-mcp-debug
description: >-
  Run Playwright against chrome-debug CDP (port 9222), write scripts/screenshots/report
  under .playwright-mcp/, keep console clean. Use when verifying UI flows, local web
  prototypes, or debugging with Playwright + fixed Chrome-Debug profile.
---

# Playwright MCP 调试 Skill

## 何时启用

- 要用浏览器把本地页 / 小游戏预览页跑通场景
- 需要截图留证、检查 console / pageerror
- 用户已或将启动 `~/bin/chrome-debug`
- **提交前**：刚改过 `dy01_*/client/**` 等用户可见页（见 rule「开发与提交门禁」）

## 前置

```bash
curl -s http://127.0.0.1:9222/json/version
# 失败则请用户：~/bin/chrome-debug
```

被测服务需已监听（例如本地静态站）。依赖：`playwright`（devDependency）。

## 标准流程

1. 确认 CDP + 被测 URL 可访问。
2. 在 `.playwright-mcp/scripts/` 写/更新场景脚本（可复制本 skill 的 `templates/`）。
3. 产物目录：`.playwright-mcp/logs/<topic>/`。
4. 脚本内：`connectOverCDP` → 独立 context → 挂 console/pageerror → 逐步操作并 `shot` → 写 `report.json`。
5. `report.ok === true` 且无异常 console/pageerror 才收工；**未通过不得 commit / 不得把 UI 任务标 ✅**。
6. 确认临时 png/har 未误提交（目录已 gitignore）。

## 甜面将快捷

```bash
# 终端 A：~/bin/chrome-debug
# 终端 B：
npm run smj:serve
npm run pw:smj   # → .playwright-mcp/logs/smj-p0-gallery/
```

## 连接样板

```js
import { chromium } from 'playwright'
const browser = await chromium.connectOverCDP('http://127.0.0.1:9222')
const storageState = await browser.contexts()[0]?.storageState().catch(() => undefined)
const context = await browser.newContext({
  storageState,
  viewport: { width: 1280, height: 900 },
})
const page = await context.newPage()
```

截图优先 `Page.captureScreenshot`（fromSurface），避免 headless 差异。

## 控制台洁净

- 收集 `console` type===`error` 与 `pageerror`。
- 仅过滤明确无害项；其余导致 `ok=false`。
- 业务代码避免无意义 404（如缺失 favicon）。

## 禁止

- 默认 Chrome Profile 开远程调试
- 产物落仓库根目录
- 无 report 或 `ok:false` 仍宣称通过
- 把一次性探测脚本提交进业务 `scripts/`（永久门禁脚本除外）

## 模板

见同目录 `templates/_helpers.mjs` 与 `templates/scenario-smoke.mjs`。
