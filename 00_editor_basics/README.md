# `00_editor_basics` | 编辑器与工程入门

- **目标**: 从零安装 Cocos Creator 3.8.x，认清工程目录与编辑器面板，跑通 Hello World / 官方第一款小游戏
- **前置**: 会 JS/ES6；建议同步 `kts-project` 学 TS（本阶段可不写复杂类型）
- **引擎**: Cocos Creator **3.8.x**（勿混 2.x 文档）
- **状态**: ✅ 已全量生成

## 本阶段课表

| 子目录 | 课 / 清单 | 学什么 |
| --- | --- | --- |
| `00_workflow/` | `L00_LearningPathGuard.ts` | 11 阶段学习顺序守卫（离线单测） |
| `00_workflow/` | `CHECKLIST_install_and_hello.md` | 安装 Dashboard → 建工程 → Hello World 勾选清单 |
| `01_project_structure/` | `L00_ProjectStructureMap.ts` | 工程目录职责模型（assets/build/library…） |
| `02_editor_panels/` | `L00_EditorPanelGlossary.ts` | 层级 / 资源 / 场景 / 属性 / 控制台 词汇 |
| `02_editor_panels/` | `CHECKLIST_editor_panels.md` | 在编辑器里逐一面板对照勾选 |
| `03_first_preview/` | `L00_PreviewReadiness.ts` | 「能预览」验收条件检查器 |
| `03_first_preview/` | `CHECKLIST_first_game.md` | 官方第一款游戏教程勾选清单 |

## 知识点（必须掌握）

1. 安装 Dashboard 与 Creator 3.8.x  
   https://www.cocos.com/creator-download  
   https://docs.cocos.com/creator/3.8/manual/zh/getting-started/install/
2. 使用 Dashboard 新建 / 打开项目  
   https://docs.cocos.com/creator/3.8/manual/zh/getting-started/dashboard/
3. 项目结构：`assets` / `build` / `library` / `settings` / `package.json` 等  
   https://docs.cocos.com/creator/3.8/manual/zh/getting-started/project-structure/
4. 编辑器界面：层级、资源、场景、属性检查器、控制台、预览  
   https://docs.cocos.com/creator/3.8/manual/zh/editor/
5. Hello World：建场景、挂脚本、浏览器预览  
   https://docs.cocos.com/creator/3.8/manual/zh/getting-started/helloworld/
6. 官方第一个游戏（快速上手）  
   https://docs.cocos.com/creator/3.8/manual/zh/getting-started/first-game/
7. 新手入门总索引  
   https://docs.cocos.com/creator/3.8/manual/zh/getting-started/

## 视频 / 社区（第三方已标注；以官方文档为 API 真源）

- Cocos 官方 B 站空间（按 3.8 筛选）：  
  https://space.bilibili.com/214677808
- 入门向视频示例（第三方 UP，对照安装用）：  
  https://www.bilibili.com/video/BV1iwECz1Evp/  
  https://www.bilibili.com/video/BV1sSUZYvEwH/
- Cocos 论坛：  
  https://forum.cocos.org/

## 验收

- [ ] 本机已装 Creator 3.8.x，能新建 2D/空项目并打开
- [ ] 能说出 `assets` 与 `build` 的区别；知道 `.meta` 要进版本控制
- [ ] 跑通 Hello World 浏览器预览，控制台看到日志
- [ ] `npx tsx scripts/verify_modules.ts 00_editor_basics` 全部通过

## 下一阶段

`01_ts_components`：`@ccclass` / `@property` / 生命周期回调。  
https://docs.cocos.com/creator/3.8/manual/zh/scripting/life-cycle-callbacks.html
