# CHECKLIST｜添加 3D 物理元素

> https://docs.cocos.com/creator/3.8/manual/zh/physics/physics.html

- [ ] 项目设置 → 功能裁剪 / 物理：选择 Bullet 或 builtin 等（按需求）
- [ ] 新建 Cube 节点
- [ ] 添加组件 → Physics → BoxCollider
- [ ] 添加 RigidBody；Type 选 Dynamic 观察重力
- [ ] 需要调试时设置 `PhysicsSystem.instance.debugDrawFlags`（见官方）
- [ ] 对照 2D：https://docs.cocos.com/creator/3.8/manual/zh/physics-2d/physics-2d.html
