# 甜面将 · 本地测试流程

## 1. 单元 / 模型课（无需浏览器）

在仓库根目录：

```bash
npm run verify:smj
# 等价于
npx tsx scripts/verify_modules.ts dy01_sweet_mian_jiang
```

应看到 SkinCatalog / DotLineSurface / UserLibrary / EquipAndRewarded / ManifestPlayer 全部通过。

单课：

```bash
npx tsx dy01_sweet_mian_jiang/02_runtime/L02_ManifestPlayer.ts
```

## 2. 重生官方皮肤（改过生成脚本后）

```bash
npm run smj:skins
```

## 3. 本地 Web 原型（P0 可玩）

```bash
npm run smj:serve
```

浏览器打开 **带尾斜杠** 的地址（默认 http://127.0.0.1:5177/client/ ；根路径会跳到此处）。  
勿用 `/client`（无斜杠）——相对 CSS 会解析错，页面会「裸奔」成白底纯文字。本地 P0 **默认小山创作身份**，顶栏即有「创作台」。

- 广场按分类浏览 SVG 皮
- 「看激励视频」增加下载权（完整观看模拟）
- 付费件需下载权；免费件直接拥有
- 「装备到槽位」更新舞台背景 / 头像框
- 进度在 `localStorage`（`smj_p0_state_v1`）

**不要**用 `file://` 直接打开 `index.html`（fetch manifest 会失败）。

## 4. Playwright 提交前门禁（强制 · UI）

改 `client/**` 或用户可见交互后、**commit 前**：

1. 已启动 `~/bin/chrome-debug`（`curl -s http://127.0.0.1:9222/json/version`）。
2. `npm run smj:serve` 保持监听。
3. `npm run pw:smj` → 要求终端 `REPORT_OK`，且 ` .playwright-mcp/logs/smj-p0-gallery/report.json` 中 `ok: true`。
4. 浏览器 console / pageerror 无业务异常；截图留在 `logs/`（已 gitignore，勿提交）。

规范：`.cursor/rules/playwright-mcp-debug.mdc`。

## 5. 建议手工验收清单

- [ ] `verify:smj` 全绿
- [ ] `pw:smj` 全绿（含截图留证）
- [ ] 默认已装备奶油边框 + 大厅背景
- [ ] 看广告后下载权 +1，可下载金印边框并装备
- [ ] 中途关闭不发奖：可在控制台调用逻辑或改 `watchAd(false)` 自测
- [ ] 「清空本地进度」回到免费默认皮
- [ ] 女孩零件 / 拼豆可预览图
- [ ] 拼豆预览：格内色号 + 底部材料清单
- [ ] 切换小山身份后出现「创作台」；内含拼豆及其它类型入口
- [ ] 拼豆无限画布：缩放/平移/点涂；上传图片可自动量化填格
- [ ] 「模拟中途关闭」不增加下载权；「今日免费」可扣一次付费件

## 6. 与抖音真机的关系

本 client 是 **P0 本地闭环**；Cocos 工程接同一 `manifest` + 远程 URL 后，把 `FakeRewardedAd` 换成 `tt.createRewardedVideoAd` 即可（对齐 `05_ads_share_growth`）。
