# CHECKLIST｜在编辑器挂载移动 / 计时组件

> 先跑通离线课 `L00_MoverAndTimer.ts`，再把逻辑抄进 Creator 组件。  
> 生命周期：https://docs.cocos.com/creator/3.8/manual/zh/scripting/life-cycle-callbacks.html  
> 创建与挂载：https://docs.cocos.com/creator/3.8/manual/zh/scripting/setup.html  
> 装饰器：https://docs.cocos.com/creator/3.8/manual/zh/scripting/decorator.html

## Mover

- [ ] 新建 `PlayerMover.ts`，`@ccclass('PlayerMover')`
- [ ] `@property` 暴露 `speedX` / `speedY`（或一个 Vec3）
- [ ] `update(dt)` 里：`const p = this.node.position; this.node.setPosition(p.x + speedX*dt, ...)`
- [ ] 挂到可见节点，预览中看到移动；改属性检查器数值立刻影响（需保存场景）

## Timer

- [ ] 新建 `CountdownTimer.ts`，`@property duration = 3`
- [ ] `update` 累加 dt，到时 `console.info('done')` 且 `this.enabled = false`
- [ ] 确认 disable 后不再每帧打印（对应 onDisable）

## 验收口头题

1. 为什么初始化找子节点放 `onLoad` 而不是 `update`？  
2. `start` 和 `onLoad` 谁先？  
3. `_speed` 为何默认不出现在属性检查器？
