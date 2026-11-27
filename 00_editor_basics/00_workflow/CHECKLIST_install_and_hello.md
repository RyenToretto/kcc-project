# CHECKLIST｜安装 Creator 并跑通 Hello World

> 游戏引擎零基础请逐步勾选；每步附明文官方 URL。  
> 本清单在 **Cocos Creator 编辑器**里完成；同目录 `L00_LearningPathGuard.ts` 只验证学习顺序，不替代安装。

## A. 账号与下载

- [ ] 注册 / 登录 Cocos 开发者账号  
  https://auth.cocos.com/#/sign_up/register
- [ ] 打开官方下载页，安装 **Cocos Dashboard**，再在 Dashboard 内安装 **Creator 3.8.x**（勿装 2.x）  
  https://www.cocos.com/creator-download
- [ ] 对照安装说明确认版本  
  https://docs.cocos.com/creator/3.8/manual/zh/getting-started/install/

## B. Dashboard 与新建项目

- [ ] 阅读「使用 Dashboard」：首页 / 项目 / 安装编辑器  
  https://docs.cocos.com/creator/3.8/manual/zh/getting-started/dashboard/
- [ ] 在 Dashboard → 项目 → 新建：选 **empty** 或 Hello World 模板；编辑器版本选 **3.8.x**
- [ ] 项目名只用 `a-z A-Z 0-9 _ -`，路径选本地空目录，点「创建并打开」

## C. 工程结构扫一眼

- [ ] 对照官方项目结构，在 Finder/资源管理器中确认存在 `assets`、`package.json`、`settings`  
  https://docs.cocos.com/creator/3.8/manual/zh/getting-started/project-structure/
- [ ] 记住：只有 `assets` 里的内容会出现在「资源管理器」；`build` 是构建后才有

## D. Hello World

- [ ] 按官方步骤：新建 Scene → 创建物体 → 新建 TypeScript → 挂组件 → **保存场景** → 浏览器预览  
  https://docs.cocos.com/creator/3.8/manual/zh/getting-started/helloworld/
- [ ] 在浏览器开发者工具 Console 看到 `Hello world`（或你写的日志）
- [ ] 尝试调整 Main Camera，使物体在预览中更明显（同页后半段）

## E. 面板认路（可与 `CHECKLIST_editor_panels.md` 交叉）

- [ ] 能指认：层级管理器、资源管理器、场景编辑器、属性检查器、控制台、预览按钮  
  https://docs.cocos.com/creator/3.8/manual/zh/editor/

## 完成标准

全部勾选后，运行：

```bash
npx tsx scripts/verify_modules.ts 00_editor_basics
```

然后进入 `03_first_preview/CHECKLIST_first_game.md` 跟做官方第一款游戏。
