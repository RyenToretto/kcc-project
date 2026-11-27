# CHECKLIST｜2D 碰撞 / 触发（编辑器）

> 先理解 `L00_AabbTrigger2D.ts`，再上引擎组件。  
> https://docs.cocos.com/creator/3.8/manual/zh/physics-2d/physics-2d.html

## 最小可玩碰撞

- [ ] 项目设置确认启用 2D 物理（按官方文档勾选）
- [ ] 玩家节点：Collider2D（或 BoxCollider2D）+ 需要刚体时加 RigidBody2D
- [ ] 收集物 / 障碍：Collider2D，按需勾选 Sensor（仅触发不产生物理响应）
- [ ] 脚本监听 `CONTACT_BEGIN` / `TRIGGER_ENTER` 等事件（以 3.8 文档事件名为准）
- [ ] 碰撞后改分数或切状态机到 win/lose（衔接 `L00_GameStateMachine.ts`）

## 注意

- 图层与分组矩阵要配对，否则「看起来叠在一起却不回调」
- 小品若不用真实物理，也可用本课 AABB 每帧检测（更轻）
