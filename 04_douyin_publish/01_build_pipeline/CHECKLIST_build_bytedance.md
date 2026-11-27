# CHECKLIST｜Creator 构建抖音小游戏

> https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/publish-bytedance-mini-game.html  
> 接入：https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/guide/minigame/minigame-access

## 账号与 AppID

- [ ] 抖音开放平台注册并申请小游戏  
  https://developer.open-douyin.com/
- [ ] 在 开发管理 → 开发设置 找到 AppID

## 构建面板

- [ ] 菜单：项目 → 构建发布
- [ ] 发布平台选择 **抖音小游戏**
- [ ] 填写 AppID；设备方向 Portrait/Landscape 按玩法选择
- [ ] （可选）资源服务器地址：主包超限时填远程 URL
- [ ] （可选）生成开放数据域工程模板：做排行榜时再勾
- [ ] 点击构建；打开构建任务目录，确认 `bytedance-mini-game`（或任务名）下有：
  - [ ] `game.json`
  - [ ] `project.config.json`

## 分包（需要时）

- [ ] 文件夹配置为 Bundle，压缩类型「小游戏分包」  
  https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/subpackage.html
- [ ] 主包压缩类型亦设为小游戏分包（见官方说明）

## 完成后

进入 `CHECKLIST_devtools_preview.md` 用开发者工具打开产物。
