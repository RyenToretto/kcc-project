# `02_scene_ui_2d` | 场景、2D 渲染与 UI

- **目标**: 掌握节点树 / Canvas / Sprite / Label / Button / Widget，做出开始→游戏→结算界面流
- **前置**: `01_ts_components`
- **状态**: ✅ 已全量生成

## 本阶段课表

| 子目录 | 课 / 清单 | 学什么 |
| --- | --- | --- |
| `00_node_tree/` | `L00_NodeTreeModel.ts` | 节点父子、世界/本地坐标直觉 |
| `01_ui_kit/` | `L00_UiScreenRouter.ts` | 三屏 UI 显隐路由（开始/游戏/结算） |
| `01_ui_kit/` | `CHECKLIST_canvas_sprite_label_button.md` | Canvas/Sprite/Label/Button/Widget 勾选 |
| `02_scene_flow/` | `L00_SceneNameRouter.ts` | 多场景名切换模型（对应 director.loadScene） |
| `02_scene_flow/` | `CHECKLIST_three_screens.md` | 编辑器搭三屏或三场景验收 |

## 知识点与明文资料

1. 场景结构概念  
   https://docs.cocos.com/creator/3.8/manual/zh/concepts/scene/scene.html
2. Canvas  
   https://docs.cocos.com/creator/3.8/manual/zh/ui-system/components/editor/canvas.html
3. Sprite  
   https://docs.cocos.com/creator/3.8/manual/zh/ui-system/components/editor/sprite.html
4. Label  
   https://docs.cocos.com/creator/3.8/manual/zh/ui-system/components/editor/label.html
5. Button  
   https://docs.cocos.com/creator/3.8/manual/zh/ui-system/components/editor/button.html
6. Widget 对齐  
   https://docs.cocos.com/creator/3.8/manual/zh/ui-system/components/editor/widget.html
7. 加载与切换场景  
   https://docs.cocos.com/creator/3.8/manual/zh/scripting/scene-managing.html
8. 手册总入口  
   https://docs.cocos.com/creator/3.8/manual/zh/

## 视频 / 社区

- https://space.bilibili.com/214677808
- https://forum.cocos.org/

## 验收

- [ ] 能说出 Canvas 是 2D 渲染收集入口 + 适配相关
- [ ] Button 能通过编辑器 Click Event 或代码 `Button.EventType.CLICK` 切屏
- [ ] 开始→游戏→结算可走通（单场景显隐或多场景 loadScene 均可）
- [ ] `npx tsx scripts/verify_modules.ts 02_scene_ui_2d` 通过

## 下一阶段

`03_gameplay_systems`：状态机、对象池、关卡流。
