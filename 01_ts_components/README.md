# `01_ts_components` | TypeScript 组件与生命周期

- **目标**: 理解组件脚本、`@ccclass` / `@property`、生命周期顺序，能手写移动/计时逻辑
- **前置**: `00_editor_basics`（会建工程、挂脚本、预览）
- **引擎**: Cocos Creator 3.8.x
- **状态**: ✅ 已全量生成

## 本阶段课表

| 子目录 | 课 / 清单 | 学什么 |
| --- | --- | --- |
| `00_script_basics/` | `L00_CcclassRegistry.ts` | cc 类名唯一、挂载概念（离线注册表） |
| `00_script_basics/` | `CHECKLIST_create_and_attach.md` | 创建 TS 组件并挂到节点 |
| `01_property/` | `L00_PropertyVisibility.ts` | `@property` 序列化 / 可见性规则模型 |
| `02_lifecycle/` | `L00_LifeCycleOrder.ts` | onLoad→…→onDestroy 触发顺序模拟 |
| `03_practice/` | `L00_MoverAndTimer.ts` | 移动 + 计时（纯逻辑，可挂到组件） |
| `03_practice/` | `CHECKLIST_mover_timer.md` | 编辑器里挂 Mover/Timer 自测 |

## 知识点（必须掌握）

1. 创建组件脚本、类名全局唯一、挂到节点  
   https://docs.cocos.com/creator/3.8/manual/zh/scripting/setup.html
2. `@ccclass` / `@property` / `executionOrder` 等装饰器  
   https://docs.cocos.com/creator/3.8/manual/zh/scripting/decorator.html
3. 生命周期：onLoad / onEnable / start / update / lateUpdate / onDisable / onDestroy  
   https://docs.cocos.com/creator/3.8/manual/zh/scripting/life-cycle-callbacks.html
4. Component API（查阅用）  
   https://docs.cocos.com/creator/3.8/api/zh/class/Component
5. 脚本基础总入口  
   https://docs.cocos.com/creator/3.8/manual/zh/scripting/

## 视频 / 社区

- Cocos 官方 B 站：https://space.bilibili.com/214677808
- 论坛脚本版块常见问答：https://forum.cocos.org/
- 第三方系统课参考（注意版本是否 3.8）：https://space.bilibili.com/360797404

## 验收

- [ ] 能口头默写生命周期先后顺序
- [ ] 属性检查器能看到你的 `@property` 数字/节点引用
- [ ] 不靠抄模板写出「按速度移动」与「倒计时结束 disable」
- [ ] `npx tsx scripts/verify_modules.ts 01_ts_components` 通过

## 下一阶段

`02_scene_ui_2d`：节点树、Sprite/Label/Button、场景流。  
https://docs.cocos.com/creator/3.8/manual/zh/
