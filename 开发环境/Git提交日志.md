# Git 提交日志（精简版）

| 项 | 值 |
|----|----|
| 项目 | zhineng（世界杯球星定制U盘下单平台） |
| 分支 | master（origin/master） |
| 提交总数 | 8 |
| 生成日期 | 2026-08-14 |

---

## 提交概览

| 日期 | 提交 | 作者 | 说明 |
|------|------|------|------|
| 2026-08-04 16:20 | `ec52c73` | dianjiehuixiayv | vue |
| 2026-08-04 14:25 | `a315fd1` | dianjiehuixiayv | vue |
| 2026-07-31 19:23 | `b915b5c` | dianjiehuixiayv | vue |
| 2026-07-31 19:01 | `bbdd92a` | dianjiehuixiayv | vue |
| 2026-04-28 20:01 | `f92ce9f` | dianjiehuixiayv | vue |
| 2026-04-28 19:29 | `761950c` | dianjiehuixiayv | vue |
| 2026-04-28 06:51 | `a44fabe` | dianjie111 | feat: 重构UI界面 |
| 2026-04-24 21:13 | `0249727` | dianjiehuixiayv | vue |

---

## 2026-08-04（2 个提交）

### 16:20 · `ec52c73` · vue · dianjiehuixiayv

**变更规模**：6 files changed, 1005 insertions(+), 362 deletions(-)

- 球星数据重构：新增 `src/data/stars.js`（+635），CoverSelection / Submit / VoiceRecognition 组件瘦身，Home 微调
- 新增开发文档 `开发环境/PLC联动技术方案.md`（+350）

**改动文件**：src/components/CoverSelection.vue、src/components/Home.vue、src/components/Submit.vue、src/components/VoiceRecognition.vue、src/data/stars.js、开发环境/PLC联动技术方案.md

### 14:25 · `a315fd1` · vue · dianjiehuixiayv

**变更规模**：4 files changed, 666 insertions(+), 12 deletions(-)

- `orders_table.sql`：字段与 main.py 对齐（新增 delivery_address、production_quantity，移除 status）
- 新增开发文档 `开发环境/项目技术文档.md`（+653），`问题解决手册.md` 精简 3 行
- `public/main.py`：补充注释、格式微调

**改动文件**：orders_table.sql、public/main.py、开发环境/问题解决手册.md、开发环境/项目技术文档.md

---

## 2026-07-31（2 个提交）

### 19:23 · `b915b5c` · vue · dianjiehuixiayv

**变更规模**：1 file changed, 346 insertions(+), 4 deletions(-)

- `Home.vue`：新增首页开场动画（Canvas 粒子特效、四阶段过渡、跳过按钮）

**改动文件**：src/components/Home.vue

### 19:01 · `bbdd92a` · vue · dianjiehuixiayv

**变更规模**：2 files changed, 2 insertions(+)

- 新增 `src.zip` 源码备份（约 24KB）
- `Home.vue`：2 行微调

**改动文件**：src.zip、src/components/Home.vue

---

## 2026-04-28（3 个提交）

### 20:01 · `f92ce9f` · vue · dianjiehuixiayv

**变更规模**：1 file changed, 67 insertions(+), 8 deletions(-)

- `VoiceRecognition.vue`：球星数据增加国家字段，新增按国家搜索球员（countrySearchResults）

**改动文件**：src/components/VoiceRecognition.vue

### 19:29 · `761950c` · vue · dianjiehuixiayv

**变更规模**：7 files changed, 55 insertions(+), 29 deletions(-)

- 全组件小优化：`main.py`、`style.css` 及 CoverSelection / Gallery / OrderManagement / Submit / VoiceRecognition 共 7 个文件

**改动文件**：public/main.py、src/assets/style.css、src/components/CoverSelection.vue、src/components/Gallery.vue、src/components/OrderManagement.vue、src/components/Submit.vue、src/components/VoiceRecognition.vue

### 06:51 · `a44fabe` · feat: 重构UI界面 · dianjie111

**变更规模**：8 files changed, 1061 insertions(+), 3323 deletions(-)

- 大规模 UI 重构（feat）：重写全部 6 个页面组件与 `style.css`，大量精简冗余代码（净删 2262 行）

**改动文件**：package-lock.json、src/assets/style.css、src/components/CoverSelection.vue、src/components/Gallery.vue、src/components/Home.vue、src/components/OrderManagement.vue、src/components/Submit.vue、src/components/VoiceRecognition.vue

---

## 2026-04-24（1 个提交）

### 21:13 · `0249727` · vue · dianjiehuixiayv

**变更规模**：357 files changed, 9959 insertions(+)

- 项目初始化：Vue3 + Vite 项目骨架（路由、全局样式、6 个页面组件、配置文件）
- 球星图片素材 `public/img3`：10 个国家 / 40 位球员 / 300+ 张图片
- Vosk 离线语音识别库 `vosk.js` 与中文模型（0.22 / 0.3），`orders_table.sql`、`package-lock.json` 等

---

## 附录：当前未提交的改动

| 状态 | 文件 |
|------|------|
| 已修改 | `src/components/CoverSelection.vue` |
| 已修改 | `src/components/OrderManagement.vue` |
| 已修改 | `src/components/Submit.vue` |
| 已修改 | `src/components/VoiceRecognition.vue` |
| 已删除 | `src/data/stars.js` |
| 未跟踪 | `src/data/stars.json` |
| 未跟踪 | `开发环境/Git提交日志.md` |
| 未跟踪 | `开发环境/PLC方案A完整实现方案.md` |
