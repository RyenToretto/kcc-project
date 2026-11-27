# CHECKLIST｜性能自查（小品）

- [ ] 首场景资源是否都塞进主包？能砍则砍
- [ ] 大图是否进远程 + MD5 Cache  
  https://docs.cocos.com/creator/3.8/manual/zh/asset/cache-manager.html
- [ ] UI 尽量同图集；少切换不同大图
- [ ] Label 频繁变字考虑 CacheMode（见 Label 文档）  
  https://docs.cocos.com/creator/3.8/manual/zh/ui-system/components/editor/label.html
- [ ] 对象池复用子弹/特效（回看 03）
- [ ] 真机看帧率与加载时长，不只看编辑器预览
