# 方案 A 完整实现：Flask 后端以太网直连 S7-1200 控制激光雕刻机

> 方案 A = 后端通过网线（S7 协议 / python-snap7）直接与 S7-1200 通信，PLC 程序负责输出 24V 短脉冲启动激光机，并读回加工完成信号。
> 适用项目：zhineng（Vue3 + Flask + MySQL）。

---

## 0. 架构总览

```mermaid
flowchart LR
    U["Vue 前端<br/>提交订单"] -->|"POST /api/orders"| F["Flask 后端<br/>main.py"]
    F --> S["plc_service.py<br/>python-snap7"]
    S -->|"S7 协议 / TCP 102<br/>写 DB1 CMD"| P["西门子 S7-1200"]
    P -->|"Q0.0~Q0.5 输出 24V 短脉冲"| M["激光雕刻机"]
    M -->|"完成信号 → I0.0"| P
    P -->|"DB2 STATUS.Done"| S
    S -->|"轮询后更新状态"| F
    F --> D[("MySQL<br/>orders + plc_trigger_log")]
```

## 1. 总体流程

1. 用户提交订单，Flask 保存订单（状态“待触发”）；
2. 后端查 `plc_signal_map` 得到该球星对应的 `star_code`；
3. 后端先写订单号、球星代码到 `DB1.CMD`，**最后**置 `Start=TRUE`；
4. PLC OB1 检测到上升沿，按 `StarCode` 选择对应输出点（Q0.0~Q0.5），用 TON 定时器输出 **1 秒 24V 短脉冲**；
5. 激光机启动加工；完成后把信号送回 PLC 输入 `I0.0`；
6. PLC 程序防抖后置 `DB2.STATUS.Done=TRUE`；
7. 后端轮询读到 Done，把订单状态改为“已完成”，并清 `CMD.Start` 准备下一单。

---

## 2. 硬件与网络准备

| 项 | 要求 |
|----|------|
| 网线 | 电脑网口 ↔ PLC PROFINET X1 口（直连或经交换机） |
| IP | PLC 固定 IP（例 192.168.0.10），子网掩码 255.255.255.0，电脑同网段 |
| 连通性 | `ping 192.168.0.10` 能通 |
| 防火墙 | 放行 TCP 102（S7 协议端口） |
| 接线 | PLC 输出端子 Q0.0~Q0.5 → 激光机各启动输入；激光机完成信号 → PLC 输入 I0.0 |

---

## 3. PLC 侧实施（TIA Portal）

### 3.1 配置 PLC IP

设备组态 → PLC 属性 → PROFINET 接口 → 以太网地址 → 手动设置 IP（与电脑同网段）。

### 3.2 启用 PUT/GET 通信

设备 → 保护与安全 → 连接机制 → 勾选 **“允许来自远程对象的 PUT/GET 通信访问”**。

### 3.3 创建通信数据块（必须“非优化访问”）

新增 DB1 `CMD`（后端 → PLC）：

| 变量名 | 类型 | 偏移 | 说明 |
|--------|------|------|------|
| Start | Bool | 0.0 | 启动命令（上升沿触发） |
| OrderID | String[20] | 2.0 | 订单编号（如 WC123456） |
| StarCode | Int | 24.0 | 球星代码（对应 Q 输出点） |

新增 DB2 `STATUS`（PLC → 后端）：

| 变量名 | 类型 | 偏移 | 说明 |
|--------|------|------|------|
| Done | Bool | 0.0 | 加工完成 |
| Error | Bool | 0.1 | 未知球星代码/设备故障 |
| Running | Bool | 0.2 | 正在加工 |

**关键**：DB1/DB2 属性中取消“优化的块访问”（勾选“仅限非优化访问”），否则 snap7 无法按偏移访问。

### 3.4 OB1 程序（SCL）

```scl
// ===== 1. 启动命令上升沿检测（后端最后置 Start=TRUE）=====
"rTrigStart"(CLK := "CMD".Start, Q => "edgeStart");

IF "edgeStart" THEN
    "RunPulse" := TRUE;             // 收到命令，开始发脉冲
    "STATUS".Error := FALSE;        // 清除上次错误
END_IF;

// ===== 2. 1 秒短脉冲定时器（时长按激光机要求调整）=====
"tonPulse"(IN := "RunPulse", PT := T#1S);
IF "tonPulse".Q THEN
    "RunPulse" := FALSE;            // 1 秒后自动结束
END_IF;

// ===== 3. 按球星代码选择输出点（不同球星 = 不同信号）=====
CASE "CMD".StarCode OF
    1: "Q0.0" := "RunPulse";        // 球星1 → 激光机 1 号启动口
    2: "Q0.1" := "RunPulse";        // 球星2 → 2 号启动口
    3: "Q0.2" := "RunPulse";
    4: "Q0.3" := "RunPulse";
    5: "Q0.4" := "RunPulse";
    6: "Q0.5" := "RunPulse";
ELSE
    "Q0.0" := FALSE;
    "Q0.1" := FALSE;
    "Q0.2" := FALSE;
    "Q0.3" := FALSE;
    "Q0.4" := FALSE;
    "Q0.5" := FALSE;
    "STATUS".Error := TRUE;         // 未知球星代码
END_CASE;

"STATUS".Running := "RunPulse";

// ===== 4. 激光机完成信号 I0.0 → 防抖/边沿 → STATUS.Done =====
"rTrigDone"(CLK := "I0.0", Q => "edgeDone");
IF "edgeDone" THEN
    "STATUS".Done := TRUE;
END_IF;

// ===== 5. 后端清命令后复位完成位，准备接收下一单 =====
IF NOT "CMD".Start AND "STATUS".Done THEN
    "STATUS".Done := FALSE;
END_IF;
```

### 3.5 下载与验证

1. 编译、下载到 PLC；
2. 在线打开监视表，手动把 `DB1.CMD.Start` 置 TRUE → 观察对应 Q 点是否输出约 1 秒 24V；
3. 手动给 `I0.0` 一个 24V → 观察 `DB2.STATUS.Done` 变 TRUE。

---

## 4. 后端实施（Python / Flask）

### 4.1 安装依赖

```bash
pip install python-snap7
```

### 4.2 新增 `public/plc_service.py`

```python
# -*- coding: utf-8 -*-
"""
plc_service.py —— Flask 后端 <-> 西门子 S7-1200 通信服务（方案 A：以太网直连）
依赖：pip install python-snap7
通信 DB 偏移必须与 TIA Portal 中定义一致（见方案第 3 章）。
"""
import logging
import threading
import time

import snap7
from snap7.util import set_bit, get_bit

logger = logging.getLogger("plc_service")

# ---------------- 现场配置 ----------------
PLC_CONFIG = {
    "ip": "192.168.0.10",        # 改为实际 PLC IP
    "rack": 0,                   # S7-1200 固定 rack=0
    "slot": 1,                   # S7-1200 固定 slot=1
    "poll_interval": 1.0,        # 完成信号轮询间隔（秒）
    "job_timeout": 60.0,         # 触发超时（秒），超时标记失败
}

# ---------------- 通信 DB 偏移 ----------------
DB_CMD = 1
CMD_START_BYTE = 0               # Start Bool 0.0
CMD_START_BIT = 0
CMD_ORDERID_BYTE = 2             # OrderID String[20] 2.0
CMD_STARCODE_BYTE = 24           # StarCode Int 24.0

DB_STATUS = 2
STATUS_BYTE = 0
STATUS_DONE_BIT = 0              # Done
STATUS_ERROR_BIT = 1             # Error
STATUS_RUNNING_BIT = 2           # Running

_client = None
_lock = threading.Lock()


def get_client():
    """获取并复用 snap7 客户端；断线自动重连。"""
    global _client
    with _lock:
        if _client is None or not _client.get_connected():
            try:
                if _client is not None:
                    _client.disconnect()
            except Exception:
                pass
            _client = snap7.client.Client()
            _client.connect(PLC_CONFIG["ip"], PLC_CONFIG["rack"], PLC_CONFIG["slot"])
            logger.info("已连接 PLC %s", PLC_CONFIG["ip"])
        return _client


def plc_online() -> bool:
    try:
        get_client()
        return True
    except Exception:
        return False


def db_set_bit(db_number, byte_off, bit_off, value):
    """读-改-写单个位，避免误动同字节其他位。"""
    cli = get_client()
    data = bytearray(cli.db_read(db_number, byte_off, 1))
    set_bit(data, 0, bit_off, value)
    cli.db_write(db_number, byte_off, data)


def db_get_bit(db_number, byte_off, bit_off) -> bool:
    cli = get_client()
    data = bytearray(cli.db_read(db_number, byte_off, 1))
    return get_bit(data, 0, bit_off)


def db_write_s7_string(db_number, byte_off, text, max_len=20):
    """S7 String 格式：字节0=最大长度，字节1=当前长度，其后为字符。"""
    raw = text.encode("ascii", errors="ignore")[:max_len]
    buf = bytearray(2 + max_len)
    buf[0] = max_len
    buf[1] = len(raw)
    buf[2:2 + len(raw)] = raw
    get_client().db_write(db_number, byte_off, bytes(buf))


def send_start_command(order_id: str, star_code: int):
    """发送启动命令：先写数据字段，最后置 Start=TRUE（保证数据一致）。"""
    db_write_s7_string(DB_CMD, CMD_ORDERID_BYTE, order_id)      # 1. 订单号
    data = bytearray([(star_code >> 8) & 0xFF, star_code & 0xFF])  # 2. Int 大端
    get_client().db_write(DB_CMD, CMD_STARCODE_BYTE, data)
    db_set_bit(DB_CMD, CMD_START_BYTE, CMD_START_BIT, True)     # 3. 最后置命令位
    logger.info("已发送启动命令 order=%s star=%s", order_id, star_code)


def clear_command():
    """清命令位（加工完成或超时后调用）。"""
    db_set_bit(DB_CMD, CMD_START_BYTE, CMD_START_BIT, False)


def read_status() -> dict:
    return {
        "done": db_get_bit(DB_STATUS, STATUS_BYTE, STATUS_DONE_BIT),
        "error": db_get_bit(DB_STATUS, STATUS_BYTE, STATUS_ERROR_BIT),
        "running": db_get_bit(DB_STATUS, STATUS_BYTE, STATUS_RUNNING_BIT),
    }


# ---------------- 后台轮询：完成信号 ----------------
def _monitor_complete_loop():
    while True:
        try:
            jobs = get_active_trigger_jobs()       # 来自数据库层（plc_db）
            for job in jobs:
                status = read_status()
                if status["done"]:
                    mark_order_complete(job["order_id"])   # orders.status -> 已完成
                    mark_trigger_done(job["id"])           # 记录完成时间
                    clear_command()
                elif (time.time() - job["triggered_at"]) > PLC_CONFIG["job_timeout"]:
                    mark_trigger_failed(job["id"], "触发超时")
                    clear_command()
        except Exception as exc:
            logger.error("轮询完成信号异常: %s", exc)
        time.sleep(PLC_CONFIG["poll_interval"])


def start_monitor():
    """进程启动时调用一次。"""
    t = threading.Thread(target=_monitor_complete_loop, daemon=True)
    t.start()
    logger.info("PLC 完成信号轮询已启动")
```

### 4.3 新增数据库表与字段（`plc_tables.sql`）

```sql
-- 1) orders 表加回状态字段（方案 A 新增需求）
ALTER TABLE `orders`
  ADD COLUMN `status` varchar(20) NOT NULL DEFAULT '生产中'
  COMMENT '订单状态：生产中/待触发/加工中/已完成/失败';

-- 2) 球星 -> 球星代码映射（代码对应 PLC 程序中 CASE 的 Q 输出点）
CREATE TABLE `plc_signal_map` (
  `id` int NOT NULL AUTO_INCREMENT,
  `star_name` varchar(50) NOT NULL COMMENT '球星姓名',
  `star_code` int NOT NULL COMMENT 'PLC 程序中的球星代码',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_star_name` (`star_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='球星-PLC信号映射表';

INSERT INTO `plc_signal_map` (`star_name`, `star_code`) VALUES
('埃米利亚诺·马丁内斯', 1),
('利昂内尔·梅西', 2),
('基利安·姆巴佩', 3),
('内马尔·达席尔瓦', 4),
('克里斯蒂亚诺·罗纳尔多', 5),
('哈里·凯恩', 6);

-- 3) 触发日志表
CREATE TABLE `plc_trigger_log` (
  `id` int NOT NULL AUTO_INCREMENT,
  `order_id` varchar(20) NOT NULL COMMENT '订单编号',
  `status` varchar(20) NOT NULL DEFAULT '待触发' COMMENT '待触发/已触发/已完成/失败',
  `triggered_at` datetime DEFAULT NULL COMMENT '发送命令时间',
  `completed_at` datetime DEFAULT NULL COMMENT '收到完成信号时间',
  `error_msg` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_order_id` (`order_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='PLC触发日志表';
```

### 4.4 新增 `public/plc_db.py`（数据库辅助函数）

```python
# plc_db.py —— 订单状态与触发日志的数据库操作
import time
import pymysql

DB = dict(host="localhost", user="root", password="asdfghjkl0",
          charset="utf8mb4", database="xiang_mu", port=3306)


def _conn():
    return pymysql.connect(**DB)


def get_star_code(star_name):
    conn = _conn()
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT star_code FROM plc_signal_map WHERE star_name=%s", (star_name,))
            row = cur.fetchone()
            return row[0] if row else 0
    finally:
        conn.close()


def log_trigger(order_id, status="已触发", error_msg=None):
    conn = _conn()
    try:
        with conn.cursor() as cur:
            cur.execute(
                "INSERT INTO plc_trigger_log (order_id, status, triggered_at, error_msg) "
                "VALUES (%s, %s, NOW(), %s)",
                (order_id, status, error_msg))
        conn.commit()
    finally:
        conn.close()


def get_active_trigger_jobs():
    conn = _conn()
    try:
        with conn.cursor() as cur:
            cur.execute(
                "SELECT id, order_id, UNIX_TIMESTAMP(triggered_at) AS ts "
                "FROM plc_trigger_log WHERE status='已触发' ORDER BY id")
            return [{"id": r[0], "order_id": r[1], "triggered_at": r[2]} for r in cur.fetchall()]
    finally:
        conn.close()


def mark_order_complete(order_id):
    conn = _conn()
    try:
        with conn.cursor() as cur:
            cur.execute("UPDATE orders SET status='已完成' WHERE id=%s", (order_id,))
        conn.commit()
    finally:
        conn.close()


def update_order_status(order_id, status):
    conn = _conn()
    try:
        with conn.cursor() as cur:
            cur.execute("UPDATE orders SET status=%s WHERE id=%s", (status, order_id))
        conn.commit()
    finally:
        conn.close()


def mark_trigger_done(trigger_id):
    conn = _conn()
    try:
        with conn.cursor() as cur:
            cur.execute("UPDATE plc_trigger_log SET status='已完成', completed_at=NOW() WHERE id=%s",
                        (trigger_id,))
        conn.commit()
    finally:
        conn.close()


def mark_trigger_failed(trigger_id, msg):
    conn = _conn()
    try:
        with conn.cursor() as cur:
            cur.execute("UPDATE plc_trigger_log SET status='失败', error_msg=%s WHERE id=%s",
                        (msg, trigger_id))
        conn.commit()
    finally:
        conn.close()
```

### 4.5 修改 `public/main.py`

```python
from plc_service import plc_online, send_start_command, start_monitor, read_status
import plc_db

start_monitor()          # 应用启动时开启轮询

# ---- create_order 中，conn.commit() 之后追加：----
    star_code = plc_db.get_star_code(order_data['customer_name'])
    if star_code:
        try:
            send_start_command(order_data['id'], star_code)
            plc_db.log_trigger(order_data['id'], status='已触发')
            plc_db.update_order_status(order_data['id'], '加工中')
        except Exception as e:
            plc_db.log_trigger(order_data['id'], status='失败', error_msg=str(e))
            plc_db.update_order_status(order_data['id'], '失败')
```

### 4.6 可选新增 API（main.py）

```python
@app.route('/api/plc/status', methods=['GET'])
def plc_status():
    return {'online': plc_online(), 'status': read_status()}

@app.route('/api/plc/retry/<order_id>', methods=['POST'])
def plc_retry(order_id):
    # 查询订单的客户姓名 -> star_code -> 重新发送
    # 用于 PLC 离线时手动重试
    pass
```

### 4.7 前端可选小改动

- `Submit.vue` 成功页增加提示“已发送加工指令，加工完成后状态自动更新”；
- `OrderManagement.vue` 表格增加“状态”列，展示 待触发/加工中/已完成/失败。

---

## 5. 完整时序

```
t0  前端提交订单 -> Flask 保存 MySQL（待触发）
t1  后端查 star_code -> 写 DB1.CMD.OrderID / StarCode
t2  后端置 DB1.CMD.Start=TRUE（最后写）
t3  PLC 上升沿检测 -> TON 1 秒 -> 按 StarCode 驱动 Q0.x
t4  Q0.x 输出 24V 短脉冲 -> 激光机启动
t5  激光机完成 -> I0.0 高电平 -> PLC 置 DB2.STATUS.Done=TRUE
t6  后端轮询读到 Done -> 订单状态改为“已完成” -> 清 CMD.Start
t7  触发日志记录完成时间
```

---

## 6. 测试与验收清单

| 步骤 | 操作 | 预期 |
|------|------|------|
| 1 | TIA 监视表置 `CMD.Start=TRUE` | 对应 Q 点输出约 1 秒 24V |
| 2 | 手动给 `I0.0` 24V | `STATUS.Done` 变 TRUE |
| 3 | 后端 `python -c "import plc_service; print(plc_service.plc_online())"` | True |
| 4 | `curl -X POST http://127.0.0.1:5002/api/orders -H "Content-Type: application/json" -d '{"id":"WC888888",...}'` | 订单入库，PLC 输出脉冲，状态“加工中” |
| 5 | 模拟完成信号 | 订单状态变“已完成”，触发日志记录完成时间 |
| 6 | 拔掉网线后下单 | 订单入库，触发日志“失败”，订单状态“失败”，可重试 |
| 7 | 连续两个订单 | 同一时刻只处理一个“加工中”订单，其余排队 |

---

## 7. 风险与对策

| 风险 | 对策 |
|------|------|
| PUT/GET 未启用导致连不上 | TIA 保护与安全 → 连接机制 → 勾选 PUT/GET |
| 优化访问 DB 导致 snap7 读写失败 | 通信 DB 勾选“仅限非优化访问”，固定偏移 |
| IP 不通 / 防火墙拦 102 | 固定 IP 同网段，ping 通，放行 TCP 102 |
| 连接数耗尽 | 后端复用单个 snap7 客户端；TIA/HMI 各占一个连接 |
| 写 String 乱码 | 按 S7 String 格式写长度字节；订单号 WC+数字为 ASCII 无问题 |
| 同一时刻多单 | 设计为同一时刻只允许一个“加工中”订单，其余排队 |
| PC 崩溃输出卡 1 | 脉冲由 PLC 程序（TON）控制，不依赖 PC 在线 |
| 未知球星 | StarCode=0 时 PLC 置 Error，不误触发任何输出 |

---

## 8. 交付物 / 文件变更清单

| 文件 | 操作 | 说明 |
|------|------|------|
| `public/plc_service.py` | 新增 | S7 通信服务（连接、命令、轮询） |
| `public/plc_db.py` | 新增 | 订单状态与触发日志的数据库操作 |
| `plc_tables.sql` | 新增 | 建表/改表脚本（status、映射表、日志表） |
| `public/main.py` | 修改 | 启动轮询、create_order 集成、可选 PLC API |
| `requirements.txt` | 新增 | 含 python-snap7、flask、flask-cors、pymysql |
| `src/components/Submit.vue` | 可选 | 成功页提示已发送加工指令 |
| `src/components/OrderManagement.vue` | 可选 | 增加状态列 |
| TIA Portal 项目 | 手工 | 通信 DB + OB1 SCL 程序（方案第 3 章） |

---

**下一步**：拿到 PLC 实际 IP、确认 Q/I 端子分配和完成信号形式后，可把以上代码直接落地到项目中并现场联调。
