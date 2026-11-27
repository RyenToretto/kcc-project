# CHECKLIST｜开始 → 游戏 → 结算

可选方案 A（推荐小品）：**单场景三 Panel 显隐**（配合 `L00_UiScreenRouter.ts`）  
可选方案 B：**三场景** + `director.loadScene`  
官方场景管理：https://docs.cocos.com/creator/3.8/manual/zh/scripting/scene-managing.html

## 方案 A

- [ ] Canvas 下：`StartPanel` / `GamePanel` / `ResultPanel`
- [ ] 仅 Start 默认 active=true
- [ ] Start 的「开始」Button → 显示 Game，隐藏 Start
- [ ] Game 内模拟胜利/失败 → 显示 Result（Label 显示文案）
- [ ] Result「再来」→ 回 Start

## 方案 B

- [ ] 建 `Boot.scene` / `Game.scene` / `Result.scene`，加入构建设置场景列表
- [ ] 按钮回调里 `director.loadScene('Game')` 等（名不含扩展名）
- [ ] 需要跨场景数据时：根节点 `director.addPersistRootNode`

## 共通

- [ ] Widget 适配刘海/底部（顶栏 Bottom/Top）  
  https://docs.cocos.com/creator/3.8/manual/zh/ui-system/components/editor/widget.html
- [ ] 保存场景后预览走通一局
