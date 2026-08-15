# 世界杯球星定制U盘下单平台（zhineng）

基于 Vue 3 + Flask + MySQL 的线下球星定制 U 盘下单系统。用户通过**离线语音识别**说出球星姓名，即可进入定制流程：选择照片封面、确认激光线稿、填写收货地址与授权码并提交订单，订单数据写入 MySQL，门店端可在订单管理页查询与删除。

## 功能特色

- **离线语音识别**：基于 Vosk 中文模型，浏览器本地识别，无需联网
- **多种选星方式**：语音、文本搜索（支持按国家筛选）、热门球星快捷按钮
- **定制流程完整**：照片选择 → 封面确认 → 线稿生成 → 授权码提交
- **订单管理**：查询、关键字搜索、分页、删除
- **响应式界面**：适配桌面与移动端，含开场动画

## 技术栈

- 前端：Vue 3（Composition API）、Vue Router 4、Vite 8、vosk-browser 0.0.8
- 后端：Flask 2.x、PyMySQL、Flask-CORS
- 数据库：MySQL（库名 `xiang_mu`，表 `orders`）

## 快速开始

### 1. 环境要求

- Node.js：`^20.19.0 || >=22.12.0`
- Python：3.6+
- MySQL：本机 3306 端口（账号 root，密码按 `public/main.py` 配置）

### 2. 初始化数据库

```sql
CREATE DATABASE xiang_mu CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

执行 `orders_table.sql` 创建 `orders` 表。

### 3. 启动后端

```bash
pip install flask flask-cors pymysql
python public/main.py
```

服务地址：http://127.0.0.1:5002

### 4. 启动前端

```bash
npm install
npm run dev
```

访问地址：http://localhost:5173

## 使用流程

1. **首页**：查看项目介绍与球星推荐，点击“开始语音识别”
2. **语音识别**：说出球星姓名（或输入姓名/国家搜索、点快捷按钮），确认球星
3. **素材展示**：从 4 张照片中选择一张作为封面
4. **封面确认**：点击“生成线稿”，确认定制方案
5. **提交制作**：填写收货地址与授权码，提交并记录订单编号
6. **订单管理**：搜索、分页浏览、删除订单

## 项目结构

```
src/                 # 前端源码
  components/        # 6 个页面组件（Home/语音识别/素材/封面/提交/订单）
  router/            # 路由配置
  data/stars.json    # 球星数据
  assets/style.css   # 全局样式
public/              # 静态资源
  main.py            # Flask 后端
  vosk.js + 模型     # 离线语音识别
  img3/              # 球星图片素材
orders_table.sql     # 数据库建表脚本
开发环境/            # 项目开发文档
```

## 文档

- `开发环境/项目介绍与使用说明.md` —— 完整版介绍与使用说明
- `开发环境/技术文档.md`、`API文档.md`、`问题解决手册.md`、`项目制作过程.md`
- `开发环境/Git提交日志.md`

## 注意事项

- 语音识别需要麦克风权限，建议通过 localhost 或 HTTPS 访问；
- 授权码内置在前端（对应制作数量 1/2/3），仅用于线下防误操作；
- 订单提交依赖后端与数据库在线，提交成功页不代表后端已入库，请确认后端已启动。
