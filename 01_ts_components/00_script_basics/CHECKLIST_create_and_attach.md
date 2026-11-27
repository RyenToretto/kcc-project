# CHECKLIST｜创建 TypeScript 组件并挂载

> 官方步骤真源：  
> https://docs.cocos.com/creator/3.8/manual/zh/scripting/setup.html  
> 装饰器：  
> https://docs.cocos.com/creator/3.8/manual/zh/scripting/decorator.html

## 创建脚本

- [ ] 资源管理器空白处右键 → 创建 → TypeScript → NewComponent（或自定义名）
- [ ] 确认生成文件含 `@ccclass('...')` 且 `extends Component`
- [ ] 记住：**项目内 @ccclass 名全局唯一**（不同目录也不能撞名）
- [ ] 偏好设置 → 外部程序 → 指定 VS Code / 其他编辑器，双击脚本可打开

## 挂到节点

- [ ] 层级管理器选中一个节点
- [ ] 方式 A：把脚本拖到属性检查器  
  方式 B：添加组件 → 自定义脚本 → 选你的类
- [ ] 保存场景后再预览（未保存易丢挂载）

## 自检

- [ ] 在 `start()` 里写 `console.info('component alive')`，浏览器预览能在控制台看到
- [ ] 故意再建一个同 `@ccclass` 名的脚本，观察编辑器报错（理解唯一性后删掉）

离线单测：`L00_CcclassRegistry.ts`
