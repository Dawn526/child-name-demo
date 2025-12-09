// API代理脚本 - 使用Node.js
// 运行方法: node api-proxy.js

const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 3001;

// 启用CORS
app.use(cors({
    origin: '*', // 允许所有来源
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// 解析JSON请求体
app.use(express.json());

// API基础URL
const API_BASE_URL = 'https://api.kie.ai/api/v1/jobs';

// 代理所有API请求
app.all('/api/*', async (req, res) => {
    try {
        // 构建目标URL
        const targetPath = req.path.replace('/api', '');
        const targetUrl = API_BASE_URL + targetPath;

        console.log(`代理请求: ${req.method} ${targetUrl}`);

        // 设置请求头
        const headers = {
            'Content-Type': 'application/json',
            ...req.headers
        };

        // 移除可能冲突的头
        delete headers.host;
        delete headers.origin;
        delete headers.referer;

        // 发送请求
        const response = await axios({
            method: req.method,
            url: targetUrl,
            headers: headers,
            data: req.body,
            params: req.query,
            timeout: 30000
        });

        // 返回响应
        res.status(response.status).json(response.data);

    } catch (error) {
        console.error('代理请求失败:', error.message);

        // 返回错误响应
        if (error.response) {
            res.status(error.response.status).json(error.response.data);
        } else {
            res.status(500).json({
                error: '代理服务器错误',
                message: error.message
            });
        }
    }
});

// 根路径
app.get('/', (req, res) => {
    res.send(`
        <h1>API代理服务</h1>
        <p>代理服务正在运行在端口 ${PORT}</p>
        <p>API端点: <code>/api/*</code></p>
        <h2>使用方法</h2>
        <ol>
            <li>确保此服务正在运行</li>
            <li>在浏览器中打开 <code>index.html</code></li>
            <li>取消勾选"使用代理服务器"选项</li>
            <li>系统将自动使用本地代理</li>
        </ol>
    `);
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`API代理服务已启动`);
    console.log(`本地访问: http://localhost:${PORT}`);
    console.log(`API端点: http://localhost:${PORT}/api/`);
});