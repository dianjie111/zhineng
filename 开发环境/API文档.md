# API文档

## 项目概述

本项目是一个基于Vue3和Flask的球星个性化U盘定制系统，提供球星数据查询和图片资源访问API。

## API服务信息

- **服务地址**: http://127.0.0.1:5002
- **服务类型**: Flask Web应用
- **支持跨域**: 是 (CORS已启用)

## 接口列表

### 1. 获取球星数据

**接口地址**: `/api`

**请求方法**: `GET`

**功能描述**: 获取数据库中所有球星信息

**请求示例**:
```bash
GET http://127.0.0.1:5002/api
```

**响应示例**:
```json
{
    "value": [
        {
            "id": 1,
            "name": "球星姓名",
            "number": "球衣号码",
            "signature": "签名文本",
            "photos": ["照片URL1", "照片URL2"],
            "lineArt": "线稿URL",
            "signatureImage": "签名图片URL"
        }
    ]
}
```

### 2. 访问img2目录图片

**接口地址**: `/{filename}`

**请求方法**: `GET`

**功能描述**: 访问img2目录下的图片资源

**参数说明**:
- `filename`: 图片文件名

**请求示例**:
```bash
GET http://127.0.0.1:5002/image.jpg
```

**响应**: 图片文件

### 3. 访问img3目录图片

**接口地址**: `/img3/{filename}`

**请求方法**: `GET`

**功能描述**: 访问img3目录下的球星图片资源

**参数说明**:
- `filename`: 图片文件路径（支持URL编码和路径）

**请求示例**:
```bash
GET http://127.0.0.1:5002/img3/埃米利亚诺・马丁内斯：23 号/OIP-C%20(1)(9).webp
```

**响应**: 图片文件

## 技术实现

### 后端技术栈

- **框架**: Flask 2.x
- **数据库**: MySQL
- **跨域**: flask-cors
- **编码**: UTF-8

### 数据库配置

- **主机**: localhost
- **端口**: 3306
- **数据库名**: xiang_mu
- **用户名**: root
- **密码**: asdfghjkl0
- **字符集**: utf8mb4

### 数据结构

**jixie表字段**:
- `id`: 主键
- `name`: 球星姓名
- `number`: 球衣号码
- `signature`: 签名文本
- `photos`: 照片URL数组（JSON格式）
- `lineArt`: 线稿图片URL
- `signatureImage`: 签名图片URL

## 资源目录结构

```
public/
├── img3/
│   ├── 埃米利亚诺・马丁内斯：23 号/
│   │   ├── OIP-C (1)(9).webp
│   │   ├── 图片转线稿 (1).png
│   │   └── 法雷斯・沙伊比17号个性签名设计 (2).png
│   ├── 大卫・阿拉巴（奥地利）：8 号/
│   ├── 杰里米・多库：22 号/
│   ├── 法雷斯・沙伊比（Farès Chaïbi）：17 号/
│   ├── 卡勒姆・哈德森 - 奥多伊（英格兰）：20 号/
│   ├── 杰斐逊・莱尔马（Jefferson Lerma）：16 号/
│   ├── 法拉林・巴洛贡（Folarin Balogun，摩纳哥 9 号）/
│   ├── 穆罕默德・库杜斯（Mohammed Kudus）：20 号/
│   ├── 莫埃兹・阿里（Almoez Ali）：19 号/
│   └── 阿卜德卡里姆・哈桑（Abdelkarim Hassan）：3 号/
└── img2/
```

## 前端集成

### Vue组件使用

在Vue组件中访问API:

```javascript
// 获取球星数据
fetch('http://127.0.0.1:5002/api')
  .then(response => response.json())
  .then(data => {
    console.log(data.value)
  })

// 访问图片资源
const imageUrl = 'http://127.0.0.1:5002/img3/埃米利亚诺・马丁内斯：23 号/OIP-C (1)(9).webp'
```

### 语音识别集成

项目使用Vosk-browser进行离线语音识别:

- **模型**: vosk-model-small-cn-0.22
- **识别方式**: 本地模型加载，无需网络连接
- **匹配算法**: 支持精确匹配、拼音相似度匹配、字符匹配

## 错误处理

### 常见错误码

- `404 Not Found`: 资源不存在
- `500 Internal Server Error`: 服务器内部错误
- `400 Bad Request`: 请求参数错误

### 故障排除

1. **数据库连接失败**:
   - 检查MySQL服务是否启动
   - 验证数据库配置信息

2. **图片访问失败**:
   - 检查文件路径是否正确
   - 确认文件存在且权限正确

3. **跨域问题**:
   - CORS已配置，支持跨域访问

## 部署说明

### 启动服务

```bash
# 安装依赖
pip install flask flask-cors pymysql

# 启动服务
python main.py
```

### 配置文件

`main.py`中的数据库配置可根据实际情况修改:

```python
conn = pymysql.connect(
    host='localhost',
    user='root',
    password='asdfghjkl0',
    charset='utf8mb4',
    database='xiang_mu',
    port=3306
)
```

## 版本信息

- **Flask版本**: 2.x
- **Python版本**: 3.6+
- **Vue版本**: 3.x
- **Vosk模型**: vosk-model-small-cn-0.22
