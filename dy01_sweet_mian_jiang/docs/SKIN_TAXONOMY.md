# 皮肤分类与下载粒度

## 三级对象

```
SkinProject（皮肤项目）     例：甜面将·官方壳 / 春日女孩 / 拼豆·小恐龙
  └── SkinPack（套）       例：常用 ICO 套 / 爆款边框套 / 女孩·夏装零件套
        └── SkinAsset（单件）例：ico_home.png / frame_gold_01 / girl_head / bead_cell_row
```

- **不一定整套才上架**：可以先只上几个 `SkinAsset`，再补成 Pack。
- 用户可：**下单件 / 下整 Pack / 收藏整个 Project（仍按件拉取）**。

## 分类（Category）——覆盖多场景

| categoryId | 中文 | 典型槽位 slot | 场景 |
| --- | --- | --- | --- |
| `icon` | 图标 | `ico_*` | 按钮、Tab、状态标 |
| `frame` | 边框 | `frame_avatar` `frame_panel` | 头像框、弹窗框、卡片框 |
| `background` | 背景 | `bg_main` `bg_settle` | 大厅、结算、加载 |
| `ui_panel` | 面板底 | `panel_*` | 列表底、商店底 |
| `character_part` | 角色部件 | `part_head` `part_body` `part_arm` | 换装、立绘拼装 |
| `clothing` | 服装/装饰 | `cloth_*` `acc_*` | 裙子、帽子、挂件 |
| `emoji` | 表情 | `emoji_*` | 结算表情、聊天气泡（若有） |
| `perler` | 拼豆图 | `perler_pattern` | 现场拼豆说明书 |
| `pattern` | 纹理/花纹 | `tex_*` | 布料、地面、重复贴图 |
| `fx_stamp` | 印章/贴纸 | `stamp_*` | 点缀、角标 |
| `theme_bundle` | 主题占位 | （逻辑分类） | 仅用于运营聚合，实物仍落上面各类 |

一个 `SkinAsset` **必须有且仅有一个主 category**；可用 `tags[]` 做检索（如 `summer` `cute` `official`）。

## 与「本游戏皮肤」的关系

本游戏（甜面将）自身也是一个 `SkinProject`，例如：

- Project：`smj_app_shell`（小小山将将）
  - Pack：`smj_ico_basic`
  - Pack：`smj_frame_v1`
  - Pack：`smj_bg_v1`

运行时 UI 只引用 `assetId` / 远程 URL；首包可内置 1～2 个占位图，其余远程（主包纪律）：  
https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/publish-bytedance-mini-game.html

## 选择性下载状态机（用户侧）

```
浏览 → 预览 → （免费次数用尽则激励视频）→ 写入本地已下载清单 → 可应用到槽位
```

未下载的 Pack 内单件：列表可见缩略图，点用时再触发下载。
