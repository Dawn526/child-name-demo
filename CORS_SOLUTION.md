# 解决图片下载CORS问题的方案

## 问题描述
当点击"下载图片"按钮时，遇到以下错误：
- "Access to fetch at '...' from origin 'null' has been blocked by CORS policy"
- 代理服务器返回403 Forbidden

## 解决方案

### 方案1：使用本地代理（推荐）

#### 1.1 PHP代理
如果你有PHP环境（如XAMPP、WAMP、MAMP）：

1. 将 `proxy.php` 文件放在与 `index.html` 相同的目录
2. 通过PHP服务器访问页面：
   ```
   http://localhost/names-pictures/
   ```

#### 1.2 Python代理
如果你有Python环境：

1. 安装Flask：
   ```bash
   pip install flask requests
   ```

2. 运行代理服务器：
   ```bash
   python proxy.py
   ```

3. 修改 `index.html` 中的代理URL为：
   ```
   http://localhost:5000/proxy?url=
   ```

### 方案2：使用浏览器插件

#### Chrome
1. 安装 "CORS Unblock" 插件
2. 启用插件
3. 刷新页面

#### Firefox
1. 安装 "CORS Everywhere" 插件
2. 启用插件
3. 刷新页面

### 方案3：使用开发者模式

#### Chrome
1. 右键Chrome快捷方式 → 属性
2. 在目标末尾添加：
   ```
   --disable-web-security --user-data-dir="C:/MyChromeDevUserData"
   ```
3. 重启Chrome（仅用于开发）

### 方案4：部署到网络服务器

将项目部署到支持HTTPS的服务器：
- GitHub Pages
- Netlify
- Vercel
- 任何静态网站托管

## 推荐方法

对于大多数用户，最简单的方法是：

1. **安装浏览器插件**（最快）
   - Chrome: CORS Unblock
   - Firefox: CORS Everywhere

2. **使用新窗口打开**（最可靠）
   - 点击"新窗口打开"按钮
   - 右键图片选择"图片另存为"

## 技术说明

CORS（跨源资源共享）是浏览器的安全机制，用于防止恶意网站访问其他网站的资源。图片服务器没有设置正确的CORS头，导致浏览器阻止了下载请求。

系统已经实现了多种下载方法：
1. 直接下载（如果CORS允许）
2. 本地代理下载
3. Canvas转换
4. Base64转换
5. 新窗口打开（兜底方案）

## 常见问题

Q: 为什么新窗口打开可以下载，但直接下载不行？
A: 新窗口打开是由用户主动发起的，不受CORS限制。

Q: 代理服务器为什么会返回403？
A: 免费的代理服务器有使用限制，可能被滥用而限制了访问。

Q: 图片下载后提示"不支持此文件格式"？
A: 这是因为下载的数据不是有效的图片文件，可能是错误信息HTML。请使用"新窗口打开"方法。