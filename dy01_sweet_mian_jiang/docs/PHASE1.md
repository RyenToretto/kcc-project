# 甜面将 · 第一阶段（PHASE1）

## 目标

上线一个「可逛、可预览、可按需下载皮肤」的抖音小游戏；内容全部由 **小小山将将** 创作；本游戏换皮走同一图库。

## 必须有

1. 创作者身份校验：非「小小山将将」不能进入创作台（可隐藏入口）。
2. 皮肤三级结构：`SkinProject` → `SkinPack`（套）→ `SkinAsset`（单件）。
3. 分类体系（见 SKIN_TAXONOMY）：至少覆盖 icon / frame / background / character_part / decor / perler（拼豆）。
4. 广场：按分类、按项目浏览；支持「只下这一件 / 这一套」。
5. 预览：拼豆模式等特殊预览（网格还原）；普通皮 Sprite 预览。
6. 激励视频：完整观看（`isEnded`）后解锁下载额度或解锁某一件/一套。
7. 本游戏默认主题：绑定「小小山将将」某个官方 SkinProject 的已下载/内置子集（首包仅极小占位，其余远程）。

## 广告点（仅激励，无支付）

| 时机 | 行为 | 备注 |
| --- | --- | --- |
| 下载单件 | 看完发「下载权」 | 可配置每日免费 N 次 |
| 下载一套 | 看完或消耗多次额度 | 勿强制连看 |
| 高清/无水印预览导出 | 可选激励 | 拼豆说明书导出可用 |
| 创作台（仅小山） | 本期可不挂广告 | 避免打断生产 |

规范参考：  
https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/ad/incentive-ads  
https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/operation1/norms/norms

## 明确不做（P1）

- 普通用户开放创作
- 支付 / IAP / 分成提现
- 完整 Photoshop 级画板（先做点线面工具）
- 任意用户上传未审图（本期无 UGC 上传）

## 冷启动内容建议（小小山将将先产）

| 优先级 | 内容 |
| --- | --- |
| P0 | 本游戏 UI：按钮、面板底、简单边框 各若干单件 |
| P0 | 常用 icon 一套（开始/设置/返回/广告等） |
| P1 | 一款「边框」热套（3～5 个框） |
| P1 | 一款「背景」套（纯色+简单图案） |
| P2 | 卡通女孩：头、身、2 套服装零件 |
| P2 | 拼豆：1～2 张小图（带网格预览） |
