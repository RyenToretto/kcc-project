# 甜面将（SweetMianJiang）总体规划与分阶段详细方案

> 状态：总体规划 v1（与 PHASE1 / TAXONOMY / DOT_LINE_SURFACE 配套）  
> 引擎首发：Cocos Creator 3.8.x → 抖音小游戏  
> 创作者 P1：**仅小小山将将**  
> 变现 P1：**仅激励视频**（`isEnded` 发奖）

---

## 0. 总览

### 0.1 愿景（18～24 个月）

建成「皮肤进游戏」的默认小路：创作者用点线面产出资产 → 广场分发 → 任意项目按槽位引用；**甜面将自己的 UI/角色皮也吃同一套库**。

### 0.2 端战略（推荐顺序，禁止五端并行）

| 顺序 | 端 | 职责 | 何时启动 |
| --- | --- | --- | --- |
| 1 | **抖音小游戏** | 逛、预览、激励下载、本游戏换皮、拼豆预览 | **立即（P0～P1）** |
| 2 | **Web** | 小山创作台（生产力）+ 运营后台 + 同账号资产云端 | P1 中后期并行开工 |
| 3 | Android / iOS App | WebView/同 API 壳，推送与桌面入口 | 有稳定周活后再做 |
| 4 | Windows / Mac | **不做独立设计软件**；最多导出/同步插件 | 最后；可永不做 |

依据见 `POSITIONING.md`：桌面设计红海归 Figma；我们吃「进游戏的皮」。

### 0.3 系统架构（逻辑）

```
┌─────────────┐     ┌──────────────┐     ┌─────────────────┐
│ 抖音小游戏   │────▶│  API / 鉴权   │◀────│ Web 创作台/后台  │
│ 玩家端 Cocos │     │  (自建后端)   │     │ 小山专用        │
└──────┬──────┘     └──────┬───────┘     └────────┬────────┘
       │                   │                      │
       │            ┌──────▼───────┐              │
       └───────────▶│ 对象存储 CDN │◀─────────────┘
                    │ png/webp+json│
                    └──────────────┘
```

- **客户端**：Cocos（dy）负责消费与轻预览；Web（Canvas/WebGL 或 2D Canvas）负责重创作。  
- **后端**：用户、项目/包/资产 meta、下载权限、广告发奖票据、审核状态。  
- **存储**：图与 `source.json` 走对象存储；库表只存 meta 与 URL。

后端语言可与兄弟仓库对齐（`kgo` / `kjv` / `kpy` 任选其一）；P0 甚至可用「静态 JSON + 手工上传 CDN」先跑通玩家端，但 **Web 创作台上线前必须有可写 API**。

---

## 1. 领域模型（跨阶段稳定）

```
User
  - id, displayName
  - role: player | creator   （P1 creator 白名单 = 小小山将将）

SkinProject      // 皮肤项目
SkinPack         // 套
SkinAsset        // 单件
  - category, slot, urls{preview,full,source}, size, tags
  - authorId, packId, projectId, visibility, auditStatus

UserLibrary      // 用户已下载 assetId[]
EquipBinding     // 本游戏：slot → assetId（仅已下载或官方免费）
AdTicket         // 激励发奖后的一次性下载权
```

下载粒度：`asset | pack | project` → 解析为 assetId 列表（已有 `L00_SkinCatalog.ts`）。

分类与点线面：见 `SKIN_TAXONOMY.md`、`DOT_LINE_SURFACE.md`。

---

## 2. 阶段划分（详细）

总原则：**先闭环「官方皮被玩到」→ 再「小山在 Web 高效产皮」→ 再「多游戏协议 / 多创作者」→ 最后多端壳。**

---

### 阶段 P0｜可玩闭环（约 3～5 周）

**目标**：抖音里能逛到皮、能预览、能激励下载、能换到本游戏至少 2 个槽；内容全是小山预置。

#### 范围

| 做 | 不做 |
| --- | --- |
| 玩家首页 / 分类 Tab / 项目·套·件列表 | 创作台 |
| 预览页（静图 + 简单叠在示意槽上） | 支付 |
| 激励视频换下载权；本地已下载清单 | 开放注册成创作者 |
| 本游戏设置页：边框、背景（或 ico）换皮 | 完整拼豆说明书导出 |
| 远程加载皮肤图（主包仅占位） | Win/Mac/App |

#### 实现流程

```
1. 定官方 Project：smj_app_shell
2. 小山用任意工具先产出 8～15 张 PNG（可暂不点线面）
3. 写死或 CMS 静态 manifest.json 上传 CDN
4. Cocos：广场读 manifest → 预览 → tt.createRewardedVideoAd
5. 发奖后写入 localStorage 已下载 → EquipBinding 生效
6. 构建抖音包 → 开发者工具验收
```

#### 技术方案

| 模块 | 方案 |
| --- | --- |
| 列表数据 | P0：`manifest.json`（project/pack/asset）；P0 末可换 HTTP GET |
| 图片 | CDN；最长边限制（ico128 / frame≤512 / bg 按设计稿） |
| 换皮 | `Sprite.spriteFrame` 动态创建或 `assetManager.loadRemote` |
| 广告 | 假适配器单测 + 真机 `isEnded`（对齐 `05_ads_share_growth`） |
| 包体 | 主包占位 1～2 张；余下 remote（对齐 `04`/`06` 课） |

#### 验收

- [ ] 未登录/游客可逛（若平台要求登录再补）  
- [ ] 看完广告能下单件；杀进程重进仍在  
- [ ] 换边框/背景立即可见  
- [ ] 主包体积策略说得清  

#### P0 技术难点

| 难点 | 方案 |
| --- | --- |
| 远程图与合批/透明 | 统一预乘/格式；换皮后注意动态合图 Packable |
| 激励与发奖伪造 | 服务端校验更好；P0 可先客户端 + 日后补票据校验 |
| 列表空 | 上线前强制小山内容 checklist（PHASE1 冷启动表） |

---

### 阶段 P1｜创作台 + 真后端（约 6～10 周，可与 P0 尾重叠）

**目标**：小小山将将在 **Web** 用点线面生产并发布；抖音端改为读 API；拼豆预览可用。

#### 范围

| 做 | 不做 |
| --- | --- |
| Web 创作台：面/线/点三工具、色板、网格、导出 | 普通用户创作 |
| 发布到 Project/Pack；分类必填 | 支付 / 分成 |
| 后端：CRUD 资产、鉴权（小山白名单） | 复杂协作（多人同时编同一画布） |
| 抖音：拼豆网格预览；按 pack 下载 | App 商店上架 |
| 审核状态字段（小山可「直接过审」） |  |

#### 实现流程

```
1. 后端：User / Project / Pack / Asset API + 上传签名（OSS）
2. Web：Canvas 编辑器实现三层图元 → 栅格化 PNG + source.json
3. 发布 API → CDN
4. 抖音改请求 API；保留 manifest 兜底
5. 拼豆：dotsToPerlerGrid → 预览 UI；下载带色号说明
6. 本游戏槽位配置改为后台可改默认皮
```

#### 技术方案

| 模块 | 方案 |
| --- | --- |
| Web 编辑器 | 优先 **2D Canvas** 自研点线面（与文档模型一致）；勿一上来嵌完整 fabric 当 Figma |
| 导出 | 离屏 canvas `toBlob` → POST 直传 OSS；meta POST API |
| 鉴权 | 登录（抖音开放能力 / Web 账号绑定）；`creator` 角色白名单 |
| 抖音登录 | `tt.login` + 后端 session；游客仅浏览 |
| 数据一致性 | asset 不可变版本号；换皮引用 `assetId@ver` 或永远最新 URL+缓存 bust |

#### 验收

- [ ] 非小山账号 Web 创作接口 403  
- [ ] 小山发布后抖音广场数分钟内可见  
- [ ] 拼豆预览格数/颜色正确  
- [ ] 激励下载与库表 `UserLibrary` 一致（开始做服务端）  

#### P1 技术难点

| 难点 | 方案 |
| --- | --- |
| 矢量再编辑 | 必存 `source.json`；PNG 仅分发 |
| 描边锯齿 / 导出脏边 | 有限色板；导出后可选 1px 透明裁边 |
| 角色锚点对齐 | meta 强制 `anchor:{x,y}`；预览用挂点十字 |
| 跨端账号 | 统一 `userId`；Web 与 dy 绑定同一 openId/union 方案需按抖音文档 |
| 创作台范围膨胀 | 锁死三工具+模板尺寸；拒绝自动布局需求 |

官方参考：  
https://docs.cocos.com/creator/3.8/manual/zh/asset/cache-manager.html  
https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/ad/incentive-ads  

---

### 阶段 P2｜协议开放与增长（约 2～4 月）

**目标**：第二款自研小游戏也吃同一皮肤网；内容与留存起来；广告点优化。

#### 范围

- 公布 **Slot Protocol**（JSON schema）：第三方/未来 `dy02_*` 只声明 slots  
- 本仓库或新游戏接入 3+ 槽  
- 运营：主题周、官方 Pack 上新节奏  
- 激励策略：每日免费次数、看广告下整包  
- 轻分享：分享某 Pack 卡片（对齐分享文档，合规）  
  https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/develop/guide/open-ability/social-interaction/social-share-guide  

#### 不做

- 大规模开放创作者（可灰度量）  
- 真钱分成  
- 原生 App  

#### 技术难点与方案

| 难点 | 方案 |
| --- | --- |
| 多游戏槽位冲突 | `gameId + slot` 全局唯一；资产可被多游戏引用 |
| 缓存污染 | `cacheManager` + URL 带 hash；换皮清旧 |
| 审核积压 | 仍仅小山则跳过；若灰度量创作者则机器+人工队列 |

---

### 阶段 P3｜多创作者与商业化升级（视数据）

**目标**：开放创作申请；探索支付/分成；考虑 App 壳。

#### 可能做

- 创作者入驻、审核流水线、举报  
- 支付解锁「高级色板/更大画布」（若政策允许）或 **广告 + 可选 IAP**  
- 创作者曝光激励 → 再评估广告分成  
- Android/iOS 壳  

#### 难点

| 难点 | 方案 |
| --- | --- |
| UGC 违规 | 先审后发；敏感图模型；青少年模式 |
| 分成与提现 | 合规主体、税务；未就绪前只做流量激励 |
| 侵权 | 上传协议 + 投诉下架 |

---

### 阶段 P4｜多端与生态（可选）

- App 商店包  
- 浏览器插件 / Figma **导出到甜面将**（单向：Figma → 我们的资产，不反向竞争）  
- Win/Mac 仅同步盘，不设完整编辑器  

---

## 3. 实现总流程（跨阶段流水线）

### 3.1 内容生产流（小山）

```
选模板(category/尺寸)
  → 面铺大关系 → 线勾轮廓 → 点加细节
  → 预览（游戏槽 / 拼豆格）
  → 导出 PNG + source.json
  → 填 meta（slot/pack/project）
  → 发布（过审）
  → CDN 可用
```

### 3.2 玩家消费流

```
进抖音甜面将
  → 分类/项目浏览 → 预览
  → 选择粒度（件/套）
  → 免费次数 or 激励视频
  → 写入已下载 → 应用到本游戏槽
  → （可选）分享 Pack
```

### 3.3 游戏换皮运行时

```
启动 → 拉 EquipBinding
  → 对每个 slot：若本地缓存命中用缓存，否则 loadRemote
  → 赋给对应 Sprite / 九宫格框
  → 失败回退官方默认占位
```

---

## 4. 技术难点总表（优先攻关顺序）

| 优先级 | 难点 | 阶段 | 推荐方案 |
| --- | --- | --- | --- |
| 1 | 远程皮肤与主包 4MB | P0 | 占位+remote；合图策略谨慎 |
| 2 | 激励发奖可信 | P0→P1 | P0 客户端；P1 服务端票据 |
| 3 | 点线面导出质量 | P1 | 有限色板、固定 DPI、source 可回编 |
| 4 | 换装锚点 | P1 | meta.anchor 强制 |
| 5 | 账号统一 dy↔Web | P1 | 开放平台登录绑定 |
| 6 | UGC 审核 | P3 | 先审后发 |
| 7 | 多游戏协议 | P2 | slot schema + gameId |
| 8 | 多端重复建设 | 全程 | 单后端；Web 创作；dy 消费；App 后置 |

---

## 5. 仓库与工程落位建议

```
kcc-project/
  dy01_sweet_mian_jiang/     # 本产品策划 + 离线模型课
    docs/                    # 本规划与子文档
    00_models/ 01_create/    # 可 verify 的 TS 模型
  （另建）smj-server/        # 后端，可放兄弟仓库 kgo/kjv/kpy 下
  （另建）smj-web-editor/    # Web 创作台
  （Creator 工程）smj-client/# 抖音客户端，可 monorepo 或独立
```

课程 `00_`～`10_` 继续当能力训练；**产品代码不要塞进 L 课文件里硬耦合**。

---

## 6. 里程碑与人力假设（单人偏产品+程序）

| 里程碑 | 时间粗估 | 交付 |
| --- | --- | --- |
| M1 | 第 3～5 周 | P0 抖音可玩 + 官方皮 |
| M2 | 第 8～12 周 | P1 Web 创作 + API + 拼豆预览 |
| M3 | 第 4～6 月 | P2 第二游戏吃皮 + 运营节奏 |
| M4 | 数据说话后 | P3 开放创作 / 商业化 |

若只有业余时间：M1 可拉到 7～8 周，但 **不要跳过 P0 直接做编辑器**。

---

## 7. 风险与合规

| 风险 | 缓解 |
| --- | --- |
| 做成山寨 Figma | 每月用 POSITIONING 自检；拒自动布局需求 |
| 广告违规 | 用户主动点下载再看；`isEnded`；读运营规范 |
| 内容空广场 | 上线 checklist 强制小山产能 |
| 抖音政策/登录变更 | 适配层隔离 `tt.*` |
| 版权 | P1 仅小山；P3 协议+下架 |

规范：  
https://developer.open-douyin.com/docs/resource/zh-CN/mini-game/operation1/norms/norms  
发布：  
https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/publish-bytedance-mini-game.html  

---

## 8. 近期行动清单（从现在开始）

1. 冻结定位：签认 `POSITIONING.md`  
2. 列出 **smj_app_shell** 首批 Pack 清单（ico/frame/bg 各 N 件）并开工画图（可暂用外部工具）  
3. 建 Creator 空工程 + 广场三页线框  
4. 接激励假适配 → 真机  
5. 并行：后端选型 + Web 编辑器技术 Spike（一周内出点线面导出样张）  

---

## 9. 文档地图

| 文档 | 用途 |
| --- | --- |
| `POSITIONING.md` | 边界、对标 Figma |
| `MASTER_PLAN.md` | 本文：总规与阶段 |
| `PHASE1.md` | 与 P0/P1 对齐的冻结范围 |
| `SKIN_TAXONOMY.md` | 分类与下载粒度 |
| `DOT_LINE_SURFACE.md` | 创作法 |
| `USE_CASES.md` | 故事与场景 |

修订记录：v1 — 初版总规（端路线、P0～P4、难点、流程、落位）。
