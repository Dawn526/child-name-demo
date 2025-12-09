# 启动说明

## 方法1：使用Node.js代理（推荐）

### 步骤1：安装依赖
```bash
npm install
```

### 步骤2：启动代理服务器
```bash
npm start
```

### 步骤3：配置前端
1. 打开 `index.html`
2. 取消勾选"使用代理服务器"
3. 输入API密钥
4. 开始使用

## 方法2：使用PHP代理

### 步骤1：准备PHP环境
- XAMPP（Windows）
- MAMP（Mac）
- WAMP（Windows）
- 或任何支持PHP的Web服务器

### 步骤2：启动服务器
1. 将项目文件放在Web服务器目录
2. 启动Web服务器
3. 访问 `http://localhost/names-pictures/`

### 步骤3：配置前端
1. 取消勾选"使用代理服务器"
2. 输入API密钥
3. 开始使用

## 方法3：使用浏览器插件

如果不想启动服务器，可以安装浏览器插件：
- Chrome: CORS Unblock
- Firefox: CORS Everywhere

## 常见问题

### Q: 提示"代理服务器错误"
A: 确保代理服务器正在运行，并且端口没有被占用

### Q: 仍然提示CORS错误
A: 刷新浏览器缓存，确保代理服务器URL正确

### Q: 没有Node.js环境
A: 使用PHP代理或浏览器插件方案

### Q: 如何知道代理是否工作？
A: 打开浏览器控制台，查看是否有"启用本地API代理模式"的日志