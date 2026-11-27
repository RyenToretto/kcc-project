# `08_advanced_3d_physics` | 3D / 物理 / 动画进阶

- **目标**: 3D 物理元素、动画剪辑概念、粒子触发时机；超小品可后置深挖
- **前置**: `03_gameplay_systems`；2D 物理已接触
- **状态**: ✅ 已全量生成

## 课表

| 子目录 | 文件 | 内容 |
| --- | --- | --- |
| `00_physics3d/` | `L00_PhysicsBodySpec.ts` | 碰撞体+刚体组合规格 |
| `00_physics3d/` | `CHECKLIST_add_physics_element.md` | 编辑器添加物理元素 |
| `01_animation/` | `L00_AnimStateGraph.ts` | 简易动画状态切换 |
| `01_animation/` | `CHECKLIST_animation.md` | 动画编辑器勾选 |
| `02_vfx/` | `L00_VfxTriggerBus.ts` | 胜负时触发特效事件总线 |

## 资料

1. 3D 物理系统  
   https://docs.cocos.com/creator/3.8/manual/zh/physics/physics.html
2. 2D 物理（对照）  
   https://docs.cocos.com/creator/3.8/manual/zh/physics-2d/physics-2d.html
3. 动画剪辑  
   https://docs.cocos.com/creator/3.8/manual/zh/animation/animation-clip.html
4. 手册总入口  
   https://docs.cocos.com/creator/3.8/manual/zh/
5. 官方 B 站：https://space.bilibili.com/214677808

## 验收

- [ ] 能在编辑器给节点加 Collider + RigidBody 并预览掉落/碰撞
- [ ] 能口述 3D 物理引擎可选项（Bullet/builtin/cannon/PhysX）
- [ ] `npx tsx scripts/verify_modules.ts 08_advanced_3d_physics` 通过
