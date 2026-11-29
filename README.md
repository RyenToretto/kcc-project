# kcc-project

Cocos Creator（默认 **3.8.x**）+ **抖音小游戏** 从零到精通的个人学习仓库。

前置建议：先用 `kts-project` 打牢 JS/TS；本仓库专注引擎、玩法、发布与商业化增长。

## 目录（阶段）

| 路径 | 阶段焦点 | 状态 |
| --- | --- | --- |
| 00_editor_basics/ | Dashboard、工程结构、编辑器 | ✅ 已全量生成 |
| 01_ts_components/ | 组件 / 生命周期 / 属性 | ✅ 已全量生成 |
| 02_scene_ui_2d/ | 场景、2D 渲染、UI | ✅ 已全量生成 |
| 03_gameplay_systems/ | 状态机、对象池、关卡流 | ✅ 已全量生成 |
| 04_douyin_publish/ | 发布抖音小游戏全流程 | ✅ 已全量生成 |
| 05_ads_share_growth/ | 激励视频、分享、增长 | ✅ 已全量生成 |
| 06_assets_perf/ | 分包、远程资源、性能 | ✅ 已全量生成 |
| 07_backend_rank/ | 存档、排行榜、开放数据域 | ✅ 已全量生成 |
| 08_advanced_3d_physics/ | 3D / 物理 / 动画进阶 | ✅ 已全量生成 |
| 09_architecture_expert/ | 架构与专家工程化 | ✅ 已全量生成 |
| 10_capstone_minigame/ | 超小品毕业项目 | ✅ 已全量生成 |

## 抖音产品（与课程目录分离）

| 路径 | 中文名 | 英文名 | 状态 |
| --- | --- | --- | --- |
| dy01_sweet_mian_jiang/ | 甜面将 | SweetMianJiang | ✅ P0：官方皮 + 运行时 + 本地 Web 原型 |
| dy01_sumscape/ | （废止）原算本向占位 | — | ⛔ 已废止，见上 |

## 环境

```bash
cd kcc-project
npm install
npm run verify
```

另需本机安装（按官方页下载，勿用不明镜像）：

1. Cocos Dashboard / Creator 3.8.x
   https://www.cocos.com/creator-download
2. 抖音开发者工具
   https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/dev-tools/developer-instrument-update-and-download
3. 抖音开放平台账号与小游戏 AppID
   https://developer.open-douyin.com/

---

## 一、官方文档深读结论（Cocos × 抖音）

### 1) Cocos 侧：为什么选 3.8 + 怎么发布

- 手册总入口（请认准 3.8，勿混 2.x API）：
  https://docs.cocos.com/creator/3.8/manual/zh/
- 新手入门索引：
  https://docs.cocos.com/creator/3.8/manual/zh/getting-started/
- 安装与 Dashboard：
  https://docs.cocos.com/creator/3.8/manual/zh/getting-started/install/
  （若打开跳到邻近小版本页，内容同属 Dashboard 安装说明）
- 项目结构（assets/build/library/settings…）：
  https://docs.cocos.com/creator/3.8/manual/zh/getting-started/project-structure/
- Hello World：
  https://docs.cocos.com/creator/3.8/manual/zh/getting-started/helloworld/
- 第一个游戏（官方快速上手）：
  https://docs.cocos.com/creator/3.8/manual/zh/getting-started/first-game/
- 组件生命周期 onLoad/start/update…：
  https://docs.cocos.com/creator/3.8/manual/zh/scripting/life-cycle-callbacks/
- **发布到抖音小游戏**（构建选项、AppID、产物 bytedance-mini-game、远程资源）：
  https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/publish-bytedance-mini-game.html
- 小游戏分包（Asset Bundle → subpackages；主包≤4MB、整体≤20MB 等限制以平台文档为准）：
  https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/subpackage.html
- 开放数据域（排行榜容器 SubContextView）：
  https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/build-open-data-context.html

关键事实：抖音小游戏**没有完整浏览器 DOM**；Cocos 已做适配。开放能力（广告/支付等）仍需你主动调 `tt.*`，引擎不会替你接商业化。

### 2) 抖音侧：接入、工具、引擎适配、广告与分享

- 小游戏概览：
  https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/guide/overview
- 小游戏接入指南（注册/入驻/备案/提审等入口页）：
  https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/guide/minigame/minigame-access
- 开发指南（game.js / game.json / project.config.json）：
  https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/dev-guide/bytedance-mini-game
- 新手教程：
  https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/dev-guide/newbie-tutorial
- 开发者工具概览：
  https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/dev-tools/mini-app-developer-instrument
- 开发者工具下载：
  https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/dev-tools/developer-instrument-update-and-download
- 引擎适配说明（明确给出 Cocos 发布文档链接）：
  https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/game-engine/cocos-laya-egret
- 激励视频广告指南：
  https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/ad/incentive-ads
- tt.createRewardedVideoAd API：
  https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/api/javascript-api/ads/tt-create-rewarded-video-ad
- 社交分享接入指南：
  https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/social-interaction/social-share-guide
- 广告小游戏运营规范（审核红线）：
  https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/operation1/norms/norms
- 项目配置 project.config.json：
  https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/dev-tools/code-edit/project-config/

发布最短闭环：Creator 构建「抖音小游戏」→ 得到 `build/.../bytedance-mini-game`（含 game.json、project.config.json）→ 抖音开发者工具打开该目录 → 预览/真机 → 上传提审。

---

## 二、推荐度从高到低（必须 / 可以且有必要）

推荐度 ≠ 学习顺序。学习顺序见第三节。

| 排名 | 推荐度 | 主题 | 对应目录 | 为什么有必要 | 核心明文资料 |
| --- | --- | --- | --- | --- | --- |
| 1 | ⭐⭐⭐⭐⭐+ | 发布到抖音小游戏 + 包体纪律 | 04_douyin_publish | 做不出来可运行包=没有作品 | https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/publish-bytedance-mini-game.html |
| 2 | ⭐⭐⭐⭐⭐ | TypeScript 组件与生命周期 | 01_ts_components | 一切玩法代码挂在组件上 | https://docs.cocos.com/creator/3.8/manual/zh/scripting/life-cycle-callbacks.html |
| 3 | ⭐⭐⭐⭐⭐ | 激励视频（看完再发奖） | 05_ads_share_growth | 广告小游戏主要收入；`isEnded` 判断是命门 | https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/ad/incentive-ads |
| 4 | ⭐⭐⭐⭐⭐ | 分享与裂变 | 05_ads_share_growth | 获客成本核心 | https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/social-interaction/social-share-guide |
| 5 | ⭐⭐⭐⭐⭐ | 编辑器与工程结构 | 00_editor_basics | 不会编辑器=无法做场景 | https://docs.cocos.com/creator/3.8/manual/zh/getting-started/ |
| 6 | ⭐⭐⭐⭐☆ | 2D 场景 / UI | 02_scene_ui_2d | 小品 90% 是 2D+UI | https://docs.cocos.com/creator/3.8/manual/zh/ |
| 7 | ⭐⭐⭐⭐☆ | 玩法系统（状态机/对象池） | 03_gameplay_systems | 可维护关卡与性能基础 | 本仓库课 + 官方脚本指南 |
| 8 | ⭐⭐⭐⭐☆ | 分包 / 远程资源 / 性能 | 06_assets_perf | 主包 4MB 红线；卡顿直接劝退 | https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/subpackage.html |
| 9 | ⭐⭐⭐⭐ | 运营规范与提审意识 | 04+05 | 违规广告交互会被拒 | https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/operation1/norms/norms |
| 10 | ⭐⭐⭐⭐ | 开放数据域 / 排行榜 | 07_backend_rank | 社交关系链只能在开放域读 | https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/build-open-data-context.html |
| 11 | ⭐⭐⭐☆ | 简单后端存档 | 07_backend_rank | 防刷、跨设备进度 | 可用 kgo/kjv/kpy 任一后端栈 |
| 12 | ⭐⭐⭐☆ | 3D/物理/动画深挖 | 08_advanced_3d_physics | 进阶题材需要；超小品可后置 | https://docs.cocos.com/creator/3.8/manual/zh/ |
| 13 | ⭐⭐⭐ | 架构与专家工程化 | 09_architecture_expert | 多关卡/商业化长线必备 | 本仓库进阶课 |
| 14 | ⭐⭐⭐ | 毕业超小品 | 10_capstone_minigame | 验收：单关+分享+激励视频 | 综合上述官方文档 |
| 15 | ⭐⭐ | 同时学 Laya/Egret/Unity 导出 | 不建目录 | 先精通 Cocos；平台适配页仅作对照 | https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/game-engine/cocos-laya-egret |

### 视频 / 社区（已核实存在；第三方已标注）

- Cocos 产品与下载站：
  https://www.cocos.com/creator
  https://www.cocos.com/creator-download
- Cocos 论坛（教程帖常在此更新）：
  https://forum.cocos.org/
- B 站空间「CocosCreator」（账号存在；内容以官方/生态向为主，具体系列请在空间内按 3.8 筛选）：
  https://space.bilibili.com/214677808
- 第三方系统课参考（非官方，机构认证账号 siki学院，按需选修，注意版本是否 3.8）：
  https://space.bilibili.com/360797404
- 已核实可打开的入门向视频示例（第三方UP，用于对照 Dashboard 安装，仍以官方文档为准）：
  https://www.bilibili.com/video/BV1iwECz1Evp/
  https://www.bilibili.com/video/BV1sSUZYvEwH/
- 官方注册入口：
  https://auth.cocos.com/#/sign_up/register

说明：不在此粘贴无法逐条核验的「某本书某章节假链接」。纸质书可自行在出版社/电商检索书名（例如市场上有 Cocos Creator 实战类图书），**以官方 3.8 手册为唯一 API 真源**。

---

## 三、阶段路线（学习顺序，尽量细化）

### 阶段 0｜00_editor_basics（约 3～7 天）

知识点：

1. 安装 Dashboard 与 Creator 3.8.x  
   资料：https://www.cocos.com/creator-download  
   资料：https://docs.cocos.com/creator/3.8/manual/zh/getting-started/install/
2. 新建项目、认识 assets / settings / package.json  
   资料：https://docs.cocos.com/creator/3.8/manual/zh/getting-started/project-structure/
3. 层级 / 资源 / 场景 / 属性检查器 / 控制台  
   资料：https://docs.cocos.com/creator/3.8/manual/zh/getting-started/
4. 跑通 Hello World 与官方第一款小游戏教程  
   资料：https://docs.cocos.com/creator/3.8/manual/zh/getting-started/helloworld/  
   资料：https://docs.cocos.com/creator/3.8/manual/zh/getting-started/first-game/

验收：能独立新建 2D 项目、保存场景、预览运行。

### 阶段 1｜01_ts_components（约 1～2 周）

知识点：@ccclass、@property、组件挂载、onLoad/onEnable/start/update/lateUpdate/onDisable/onDestroy、执行顺序。  
资料：https://docs.cocos.com/creator/3.8/manual/zh/scripting/life-cycle-callbacks.html  
资料：https://docs.cocos.com/creator/3.8/api/zh/class/Component  
验收：手写移动/计时组件，不靠抄模板。

### 阶段 2｜02_scene_ui_2d（约 1～2 周）

知识点：节点树、坐标系、Sprite、Label、Button、Widget 适配、Canvas/相机基础、场景切换。  
资料：手册总册 UI / 2D 章节入口 https://docs.cocos.com/creator/3.8/manual/zh/  
验收：做一个开始界面 → 游戏界面 → 结算界面的场景流。

### 阶段 3｜03_gameplay_systems（约 1～2 周）

知识点：游戏循环与 dt、有限状态机、对象池、关卡配置（数据与表现分离）、输入与碰撞触发（2D）。  
资料：本仓库 `03_gameplay_systems` 课 + 官方脚本指南。  
验收：单关「开始-进行-胜利/失败」状态切换可单测。

### 阶段 4｜04_douyin_publish（约 3～7 天）

知识点：开放平台注册与 AppID、构建面板选「抖音小游戏」、产物目录、开发者工具打开、主包/整包限制、远程资源地址、真机预览与上传。  
资料：https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/publish-bytedance-mini-game.html  
资料：https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/guide/minigame/minigame-access  
资料：https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/dev-tools/developer-instrument-update-and-download  
验收：开发者工具内可玩；记录一次真机预览。

### 阶段 5｜05_ads_share_growth（约 1～2 周）

知识点：流量主与广告位、createRewardedVideoAd、load/show、onClose.isEnded、错误兜底、分享菜单与 shareAppMessage、录屏分享概念、广告运营红线。  
资料：https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/ad/incentive-ads  
资料：https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/api/javascript-api/ads/tt-create-rewarded-video-ad  
资料：https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/social-interaction/social-share-guide  
资料：https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/operation1/norms/norms  
验收：假适配器单测通过；真机上完成「看完发奖 / 中途关闭不发奖」。

### 阶段 6｜06_assets_perf（约 1～2 周）

知识点：Asset Bundle 小游戏分包、远程包、合图与 DrawCall 意识、首包体积、缓存管理器概念。  
资料：https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/subpackage.html  
资料：发布文档中的远程资源与缓存章节（同上发布页）  
验收：主包策略说得清；能指出哪些进远程/分包。

### 阶段 7｜07_backend_rank（约 1～2 周）

知识点：本地存档 vs 服务端存档、登录态、分数校验防刷、开放数据域排行榜、主域/开放域消息。  
资料：https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/build-open-data-context.html  
后端可用：`kgo-project` / `kjv-project` / `kpy_project` 任一。  
验收：最低「本地存档 + 服务端校验分数」或「开放域排行榜 Demo」之一。

### 阶段 8～9｜进阶与专家（持续）

- 08：物理、动画、粒子、3D 管线按需深挖（手册分册）。  
- 09：模块边界、配置驱动关卡、埋点体系、审核清单、多端构建差异、性能剖析习惯。  
终局标准：能独立负责从立项到过审的抖音小游戏；能优化留存与 eCPM；能带人做工程规范——而不是只会拖节点。

### 阶段 10｜10_capstone_minigame（毕业）

交付物：

1. 单关完整玩法  
2. 分享能力  
3. 激励视频（完整观看发奖）  
4. 发布到抖音开发者工具可玩  
5. README 写清构建步骤与合规点  

---

## 四、rules / skills（用 Cursor 全自动生成）

| 类型 | 路径 |
| --- | --- |
| Rule | .cursor/rules/kcc-learning-standards.mdc |
| Skill | .cursor/skills/cocos-study-generator/SKILL.md |

### 推荐粘贴的「全自动」Prompt（复制整段）

```text
请严格按 cocos-study-generator skill 与 .cursor/rules/kcc-learning-standards.mdc 执行。

我的起点：会 JS/ES6，正在通过 kts-project 学习 TS；游戏引擎零基础。
引擎：Cocos Creator 3.8.x；目标平台：抖音小游戏。
目标：按 README 阶段路线把 00～10 全部生成完，使我按顺序学完后不仅达到可就业/可接外包的 Cocos 小游戏水平，还能向各方向（玩法、商业化、性能、开放数据域、架构）继续钻到精通。

生成顺序：
00_editor_basics → 01_ts_components → 02_scene_ui_2d → 03_gameplay_systems →
04_douyin_publish → 05_ads_share_growth → 06_assets_perf → 07_backend_rank →
08_advanced_3d_physics → 09_architecture_expert → 10_capstone_minigame

硬性要求：
1. 一次只做一个 NN_xxx；更新阶段 README 与根 README 状态表。
2. L*.ts：中文注释、runTests+bootstrap、离线可测（tt.* 用假适配器）；编辑器步骤用 CHECKLIST_*.md。
3. 所有资料链接明文完整 URL，优先官方；禁止假链接。
4. 每阶段 npm run verify 通过后单独 commit；全部完成后 git push。
5. 不要 force push；不要默认我已会 Creator。
6. 已经创建的文件夹可以按需求或者推进调整。
7. 我能按照顺序学习帮我从小白学习"Cocos Creator游戏"到精通，有什么必须学的，可以且有必要的，可以且有必要的话也可以包括但不限于视频、教程、书籍什么的，顺序上可以切有必要的话可以分阶段要掌握的内容知识点，尽量细化，每个知识点有对应的包括但不限于视频、教程、书籍什么的，所有链接都必须明文，不能是超链接（必须验证链接的准确无误，禁止贴无用的假链接或者不对口的链接）；
8. 逐个全自动生成这些，保证我按顺序学完以后就能精通"Cocos Creator游戏",全部自动生成完，使我按顺序学完后成长为顶级专家，系统化掌握的所有核心知识和实战技能，不止是达到可就业的 "Cocos Creator游戏"水平，还要能够让我最终能够精通各个"Cocos Creator游戏"方向以达到顶尖精通水平

现在从下一个未完成的阶段开始全自动执行，直到全部完成。
```

## 五、与兄弟仓库关系

- kts-project：语言与前端工程基础  
- kcc-project：Cocos + 抖音小游戏（本仓库）  
- kgo / kjv / kpy：小游戏后端、存档、排行榜、数据服务  

先 `kts` 语言 → 本仓库引擎与上架 → 需要存档/排行榜再拉后端仓库。
