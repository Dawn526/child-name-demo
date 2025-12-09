<?php
// API代理脚本 - PHP版本
// 将此文件放在与index.html相同的目录

// 设置CORS头
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// 处理OPTIONS请求（CORS预检）
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// API基础URL
define('API_BASE_URL', 'https://api.kie.ai/api/v1/jobs');

// 获取请求路径
$path = $_SERVER['PATH_INFO'] ?? '';
$path = ltrim($path, '/');

// 构建目标URL
$targetUrl = API_BASE_URL . '/' . $path;

// 解析查询参数
$queryString = $_SERVER['QUERY_STRING'];
if ($queryString) {
    $targetUrl .= '?' . $queryString;
}

// 获取请求方法
$method = $_SERVER['REQUEST_METHOD'];

// 获取请求头
$headers = getallheaders();
unset($headers['Host']);
unset($headers['Content-Length']);

// 准备请求头
$requestHeaders = [];
foreach ($headers as $key => $value) {
    $requestHeaders[] = "$key: $value";
}

// 获取请求体
$requestBody = file_get_contents('php://input');

// 初始化cURL
$ch = curl_init();

// 设置cURL选项
curl_setopt($ch, CURLOPT_URL, $targetUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $method);
curl_setopt($ch, CURLOPT_HTTPHEADER, $requestHeaders);
curl_setopt($ch, CURLOPT_POSTFIELDS, $requestBody);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);
curl_setopt($ch, CURLOPT_TIMEOUT, 30);

// 执行请求
$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$error = curl_error($ch);

curl_close($ch);

// 处理错误
if ($error) {
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode([
        'error' => '代理请求失败',
        'message' => $error
    ]);
    exit;
}

// 设置响应头
http_response_code($httpCode);

// 复制响应头（部分）
$allowedHeaders = ['Content-Type', 'Cache-Control'];
foreach ($headers as $key => $value) {
    if (in_array($key, $allowedHeaders)) {
        header("$key: $value");
    }
}

// 输出响应
echo $response;
?>