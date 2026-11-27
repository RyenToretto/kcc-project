# CHECKLIST｜Canvas / Sprite / Label / Button / Widget

## Canvas

- [ ] 场景中有 Canvas；2D UI 作为其子节点  
  https://docs.cocos.com/creator/3.8/manual/zh/ui-system/components/editor/canvas.html

## Sprite

- [ ] 子节点添加 2D/Sprite，拖入 SpriteFrame  
  https://docs.cocos.com/creator/3.8/manual/zh/ui-system/components/editor/sprite.html
- [ ] 知道 Simple / Sliced（九宫格做按钮底）差异

## Label

- [ ] 添加 Label，改 String / FontSize  
  https://docs.cocos.com/creator/3.8/manual/zh/ui-system/components/editor/label.html

## Button

- [ ] 添加 Button；配置 Click Event（Target / Component / Handler）  
  https://docs.cocos.com/creator/3.8/manual/zh/ui-system/components/editor/button.html
- [ ] 或代码：`button.node.on(Button.EventType.CLICK, ...)`

## Widget

- [ ] 给顶栏/底栏加 Widget，勾选 Top/Bottom/Left/Right 做安全区适配  
  https://docs.cocos.com/creator/3.8/manual/zh/ui-system/components/editor/widget.html
- [ ] 若要运行时改 position：AlignMode 用 ONCE，避免 ALWAYS 每帧覆盖

## 建议练习

在 Canvas 下建 `StartPanel`（Label 标题 + Button「开始」），点击后 `StartPanel.active = false` 并显示 `GamePanel`。
