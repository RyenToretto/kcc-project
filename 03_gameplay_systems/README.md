# `03_gameplay_systems` | 玩法系统

- **目标**: 游戏循环 dt、有限状态机、对象池、关卡配置、简单碰撞触发
- **前置**: `02_scene_ui_2d`
- **状态**: ✅ 已全量生成

## 本阶段课表

| 子目录 | 课 / 清单 | 学什么 |
| --- | --- | --- |
| `00_state_machine/` | `L00_GameStateMachine.ts` | Idle→Playing→Win/Lose |
| `01_game_loop/` | `L00_FixedStepAccumulator.ts` | dt 累加与固定步直觉 |
| `02_object_pool/` | `L00_ObjectPool.ts` | 获取/回收，避免频繁 new |
| `03_level_config/` | `L00_LevelConfig.ts` | 数据与表现分离的关卡表 |
| `04_collision/` | `L00_AabbTrigger2D.ts` | AABB 重叠触发（2D 简化） |
| `04_collision/` | `CHECKLIST_physics2d_or_trigger.md` | 编辑器 2D 碰撞/触发勾选 |

## 知识点与资料

1. 组件 update(dt) 与生命周期  
   https://docs.cocos.com/creator/3.8/manual/zh/scripting/life-cycle-callbacks.html
2. 2D 物理总览（碰撞体 / 刚体按需）  
   https://docs.cocos.com/creator/3.8/manual/zh/physics-2d/physics-2d.html
3. 运营规范（结算时机与广告按钮相关，玩法状态要清晰）  
   https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/operation1/norms/norms
4. 手册总入口  
   https://docs.cocos.com/creator/3.8/manual/zh/

## 验收

- [ ] 单关「开始-进行-胜利/失败」可单测 + 能挂到 UI 路由
- [ ] 对象池 get/release 行为正确
- [ ] 关卡用 JSON/TS 配置驱动，不写死在组件里
- [ ] `npx tsx scripts/verify_modules.ts 03_gameplay_systems` 通过

## 下一阶段

`04_douyin_publish`：构建抖音小游戏。  
https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/publish-bytedance-mini-game.html
