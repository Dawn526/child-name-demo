<?php
// 简单的图片代理脚本
// 用于解决跨域下载问题

// 设置CORS头
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// 处理OPTIONS请求（CORS预检）
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// 获取图片URL
$imageUrl = $_GET['url'] ?? '';

// 验证URL
if (empty($imageUrl)) {
    header('HTTP/1.1 400 Bad Request');
    echo 'Error: Missing URL parameter';
    exit;
}

// 安全检查：只允许特定的域名
$allowedDomains = [
    'tempfile.aiquickdraw.com',
    'static.aiquickdraw.com',
    'aiquickdraw.com'
];

$urlParts = parse_url($imageUrl);
$host = $urlParts['host'] ?? '';

// 检查是否为允许的域名
$allowed = false;
foreach ($allowedDomains as $domain) {
    if (strpos($host, $domain) !== false) {
        $allowed = true;
        break;
    }
}

if (!$allowed) {
    header('HTTP/1.1 403 Forbidden');
    echo 'Error: Domain not allowed';
    exit;
}

// 尝试获取图片
$context = stream_context_create([
    'http' => [
        'header' => "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36\r\n"
    ]
]);

$imageData = @file_get_contents($imageUrl, false, $context);

if ($imageData === false) {
    header('HTTP/1.1 500 Internal Server Error');
    echo 'Error: Failed to fetch image';
    exit;
}

// 获取图片类型
$imageInfo = @getimagesizefromstring($imageData);
if ($imageInfo === false) {
    header('HTTP/1.1 400 Bad Request');
    echo 'Error: Invalid image format';
    exit;
}

// 设置适当的Content-Type
header('Content-Type: ' . $imageInfo['mime']);
header('Content-Length: ' . strlen($imageData));
header('Cache-Control: public, max-age=3600'); // 缓存1小时

// 输出图片数据
echo $imageData;
?>