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

-- 插入示例数据
INSERT INTO `orders` (`id`, `customer_name`, `product_name`, `order_time`, `delivery_address`, `production_quantity`, `product`) VALUES
('WC123456', '埃米利亚诺·马丁内斯', '球星U盘 - 埃米利亚诺·马丁内斯', '2024-01-15 10:30:00', '示例收货地址', 1, '{\"star\":{\"name\":\"埃米利亚诺·马丁内斯\",\"number\":\"23\",\"signature\":\"Emiliano Martinez\",\"photos\":[\"http://127.0.0.1:5002/img3/埃米利亚诺・马丁内斯：23 号/OIP-C (1)(9).webp\"],\"lineArt\":\"http://127.0.0.1:5002/img3/埃米利亚诺・马丁内斯：23 号/图片转线稿 (1).png\",\"signatureImage\":\"http://127.0.0.1:5002/img3/埃米利亚诺・马丁内斯：23 号/法雷斯・沙伊比17号个性签名设计 (2).png\"},\"photo\":{\"index\":0,\"url\":\"http://127.0.0.1:5002/img3/埃米利亚诺・马丁内斯：23 号/OIP-C (1)(9).webp\"},\"lineArt\":{\"url\":\"http://127.0.0.1:5002/img3/埃米利亚诺・马丁内斯：23 号/图片转线稿 (1).png\"}}'),
('WC123457', '大卫·阿拉巴', '球星U盘 - 大卫·阿拉巴', '2024-01-15 11:45:00', '示例收货地址', 2, '{\"star\":{\"name\":\"大卫·阿拉巴\",\"number\":\"8\",\"signature\":\"David Alaba\",\"photos\":[\"http://127.0.0.1:5002/img3/大卫・阿拉巴（奥地利）：8 号/OIP-C (2).jpg\"],\"lineArt\":\"http://127.0.0.1:5002/img3/大卫・阿拉巴（奥地利）：8 号/图片转线稿 (2).png\",\"signatureImage\":\"http://127.0.0.1:5002/img3/大卫・阿拉巴（奥地利）：8 号/法雷斯・沙伊比17号个性签名设计 (6).png\"},\"photo\":{\"index\":0,\"url\":\"http://127.0.0.1:5002/img3/大卫・阿拉巴（奥地利）：8 号/OIP-C (2).jpg\"},\"lineArt\":{\"url\":\"http://127.0.0.1:5002/img3/大卫・阿拉巴（奥地利）：8 号/图片转线稿 (2).png\"}}'),
('WC123458', '杰里米·多库', '球星U盘 - 杰里米·多库', '2024-01-15 14:20:00', '示例收货地址', 3, '{\"star\":{\"name\":\"杰里米·多库\",\"number\":\"22\",\"signature\":\"Jeremy Doku\",\"photos\":[\"http://127.0.0.1:5002/img3/杰里米・多库：22 号/OIP-C(4).webp\"],\"lineArt\":\"http://127.0.0.1:5002/img3/杰里米・多库：22 号/图片转线稿 (6).png\",\"signatureImage\":\"http://127.0.0.1:5002/img3/杰里米・多库：22 号/法雷斯・沙伊比17号个性签名设计 (16).png\"},\"photo\":{\"index\":0,\"url\":\"http://127.0.0.1:5002/img3/杰里米・多库：22 号/OIP-C(4).webp\"},\"lineArt\":{\"url\":\"http://127.0.0.1:5002/img3/杰里米・多库：22 号/图片转线稿 (6).png\"}}');

-- 查询订单列表
SELECT * FROM `orders` ORDER BY `order_time` DESC;

-- 查询特定订单详情
SELECT * FROM `orders` WHERE `id` = 'WC123456';

-- 按客户姓名搜索订单
SELECT * FROM `orders` WHERE `customer_name` LIKE '%马丁内斯%';

-- 更新订单收货地址
UPDATE `orders` SET `delivery_address` = '更新后的收货地址' WHERE `id` = 'WC123456';

-- 删除订单
DELETE FROM `orders` WHERE `id` = 'WC123456';

-- 统计订单数量
SELECT COUNT(*) AS total_orders FROM `orders`;
