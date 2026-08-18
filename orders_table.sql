-- ============================================================
-- 数据库初始化（根据本地 MySQL 实际配置核对）
-- 库名: xiang_mu  字符集: utf8mb4  排序规则: utf8mb4_0900_as_cs
-- ============================================================
CREATE DATABASE IF NOT EXISTS `xiang_mu` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_as_cs;
USE `xiang_mu`;

-- 创建订单表（字段与 public/main.py 中的 INSERT 保持一致）
CREATE TABLE `orders` (
  `id` varchar(20) NOT NULL COMMENT '订单编号',
  `customer_name` varchar(100) NOT NULL COMMENT '客户姓名',
  `product_name` varchar(200) NOT NULL COMMENT '产品名称',
  `order_time` datetime NOT NULL COMMENT '订单时间',
  `delivery_address` varchar(255) NOT NULL DEFAULT '' COMMENT '收货地址',
  `production_quantity` int NOT NULL DEFAULT 1 COMMENT '制作数量',
  `product` json NOT NULL COMMENT '产品详情',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_order_time` (`order_time`),
  KEY `idx_customer_name` (`customer_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='球星U盘订单表';
