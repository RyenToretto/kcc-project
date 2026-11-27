# CHECKLIST｜配置 Asset Bundle / 小游戏分包

> https://docs.cocos.com/creator/3.8/manual/zh/asset/bundle.html  
> https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/subpackage.html

- [ ] 资源管理器选中文件夹 → 勾选「配置为 Bundle」
- [ ] 目标平台含抖音；压缩类型选「小游戏分包」（本地分包不可勾远程）
- [ ] 大图/皮肤等：另建 Bundle 并「配置为远程包」
- [ ] 构建面板填资源服务器地址；构建后上传 `remote` 目录  
  https://docs.cocos.com/creator/3.8/manual/zh/asset/cache-manager.html  
  https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/publish-bytedance-mini-game.html
- [ ] 运行时用 `assetManager.loadBundle` 按需加载（API 见 Bundle 文档）
