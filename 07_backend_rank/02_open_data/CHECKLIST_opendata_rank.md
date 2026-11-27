# CHECKLIST｜开放数据域排行榜

> https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/build-open-data-context.html

- [ ] 场景节点添加 **SubContextView**，设置设计分辨率与 FPS
- [ ] 构建抖音小游戏时勾选「生成开放数据域工程模板」  
  https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/publish-bytedance-mini-game.html
- [ ] 在发布包 `openDataContext` 中按模板改 `render/dataDemo.js` 等
- [ ] 主域发消息时带自定义 type，开放域忽略 `type === 'engine'`
- [ ] 定制后的 openDataContext 可用 `build-templates` 纳入版本控制（见官方推荐做法）
- [ ] 真机验证好友榜（模拟器可能数据不全）
