#!/usr/bin/env python3
# 简单的图片代理脚本 - Python版本
# 需要安装: pip install flask requests

from flask import Flask, request, Response, jsonify
import requests
import re
from urllib.parse import urlparse

app = Flask(__name__)

# 允许的域名列表
ALLOWED_DOMAINS = [
    'tempfile.aiquickdraw.com',
    'static.aiquickdraw.com',
    'aiquickdraw.com'
]

def is_allowed_domain(url):
    """检查URL是否为允许的域名"""
    try:
        parsed = urlparse(url)
        domain = parsed.netloc
        for allowed in ALLOWED_DOMAINS:
            if allowed in domain:
                return True
        return False
    except:
        return False

@app.route('/proxy')
def proxy_image():
    """代理图片请求"""
    image_url = request.args.get('url')

    if not image_url:
        return jsonify({'error': 'Missing URL parameter'}), 400

    # 验证域名
    if not is_allowed_domain(image_url):
        return jsonify({'error': 'Domain not allowed'}), 403

    try:
        # 设置请求头
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }

        # 获取图片
        response = requests.get(image_url, headers=headers, stream=True, timeout=30)

        # 检查响应
        if response.status_code != 200:
            return jsonify({'error': f'Failed to fetch image: {response.status_code}'}), response.status_code

        # 获取Content-Type
        content_type = response.headers.get('content-type', 'image/png')

        # 返回图片
        return Response(
            response.iter_content(chunk_size=8192),
            content_type=content_type,
            headers={
                'Access-Control-Allow-Origin': '*',
                'Cache-Control': 'public, max-age=3600'
            }
        )

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/')
def index():
    """主页"""
    return '''
    <h1>图片代理服务</h1>
    <p>使用方法: /proxy?url=图片URL</p>
    '''

if __name__ == '__main__':
    app.run(debug=True, port=5000)