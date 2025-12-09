// 主程序逻辑
document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const elements = {
        // API设置相关
        apiSettings: document.getElementById('apiSettings'),
        toggleApiSettings: document.getElementById('toggleApiSettings'),
        apiContent: document.getElementById('apiContent'),
        apiKeyInput: document.getElementById('apiKey'),
        saveApiKeyBtn: document.getElementById('saveApiKey'),
        useProxyCheckbox: document.getElementById('useProxy'),

        // 主题选择相关
        themeSelect: document.getElementById('themeSelect'),
        titleDisplay: document.getElementById('titleDisplay'),
        generateBtn: document.getElementById('generateBtn'),

        // 进度显示
        progressSection: document.getElementById('progressSection'),
        progressFill: document.getElementById('progressFill'),
        progressText: document.getElementById('progressText'),

        // 结果显示
        resultSection: document.getElementById('resultSection'),
        resultImage: document.getElementById('resultImage'),
        downloadBtn: document.getElementById('downloadBtn'),
        openBtn: document.getElementById('openBtn'),
        newBtn: document.getElementById('newBtn'),

        // 错误显示
        errorSection: document.getElementById('errorSection'),
        errorMessage: document.getElementById('errorMessage'),
        retryBtn: document.getElementById('retryBtn'),

        // 加载遮罩
        loadingOverlay: document.getElementById('loadingOverlay')
    };

    // 当前选中的主题
    let currentTheme = null;
    let currentTaskId = null;
    let isGenerating = false;

    // 初始化
    function init() {
        // 绑定事件监听器
        bindEventListeners();

        // 检查API密钥
        checkApiKey();

        // 初始化主题选择器
        initThemeSelector();
    }

    // 绑定事件监听器
    function bindEventListeners() {
        // API设置折叠
        elements.toggleApiSettings.addEventListener('click', toggleApiSettings);

        // 保存API密钥
        elements.saveApiKeyBtn.addEventListener('click', saveApiKey);

        // API密钥输入框回车保存
        elements.apiKeyInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                saveApiKey();
            }
        });

        // 主题选择
        elements.themeSelect.addEventListener('change', onThemeSelect);

        // 生成按钮
        elements.generateBtn.addEventListener('click', onGenerateClick);

        // 下载按钮
        elements.downloadBtn.addEventListener('click', onDownloadClick);

        // 新窗口打开按钮
        elements.openBtn.addEventListener('click', onOpenClick);

        // 重新生成按钮
        elements.newBtn.addEventListener('click', onNewClick);

        // 重试按钮
        elements.retryBtn.addEventListener('click', onRetryClick);
    }

    // 切换API设置区域
    function toggleApiSettings() {
        const isHidden = elements.apiContent.classList.contains('hidden');

        if (isHidden) {
            elements.apiContent.classList.remove('hidden');
            elements.toggleApiSettings.textContent = '▼';
            elements.toggleApiSettings.classList.remove('collapsed');
        } else {
            elements.apiContent.classList.add('hidden');
            elements.toggleApiSettings.textContent = '▶';
            elements.toggleApiSettings.classList.add('collapsed');
        }
    }

    // 检查API密钥
    function checkApiKey() {
        const savedKey = localStorage.getItem('nano_banana_api_key');
        const savedUseProxy = localStorage.getItem('nano_banana_use_proxy');

        if (savedKey) {
            elements.apiKeyInput.value = savedKey;
            elements.apiContent.classList.add('hidden');
            elements.toggleApiSettings.textContent = '▶';
            elements.toggleApiSettings.classList.add('collapsed');
        }

        // 设置代理选项
        if (savedUseProxy !== null) {
            elements.useProxyCheckbox.checked = savedUseProxy === 'true';
            nanoBananaAPI.setUseProxy(elements.useProxyCheckbox.checked);
        }
    }

    // 保存API密钥
    function saveApiKey() {
        const apiKey = elements.apiKeyInput.value.trim();

        if (!apiKey) {
            alert('请输入API密钥');
            return;
        }

        // 保存到localStorage
        localStorage.setItem('nano_banana_api_key', apiKey);

        // 保存代理设置
        localStorage.setItem('nano_banana_use_proxy', elements.useProxyCheckbox.checked);

        // 更新API实例的密钥
        nanoBananaAPI.saveApiKey(apiKey);
        nanoBananaAPI.setUseProxy(elements.useProxyCheckbox.checked);

        // 显示成功提示
        showMessage('API密钥已保存', 'success');

        // 折叠API设置区域
        toggleApiSettings();

        // 检查是否可以启用生成按钮
        checkGenerateButton();
    }

    // 初始化主题选择器
    function initThemeSelector() {
        // 主题数据已经在themes.js中定义
        // 这里可以添加动态加载主题的逻辑
    }

    // 主题选择事件处理
    function onThemeSelect(e) {
        const themeKey = e.target.value;

        if (themeKey) {
            currentTheme = getTheme(themeKey);
            if (currentTheme) {
                elements.titleDisplay.value = currentTheme.title;
            }
        } else {
            currentTheme = null;
            elements.titleDisplay.value = '';
        }

        // 检查是否可以启用生成按钮
        checkGenerateButton();
    }

    // 检查是否可以启用生成按钮
    function checkGenerateButton() {
        const hasApiKey = localStorage.getItem('nano_banana_api_key');
        const hasTheme = currentTheme !== null;

        elements.generateBtn.disabled = !(hasApiKey && hasTheme && !isGenerating);
    }

    // 生成按钮点击事件
    async function onGenerateClick() {
        if (!currentTheme) {
            showMessage('请选择一个主题', 'error');
            return;
        }

        const apiKey = localStorage.getItem('nano_banana_api_key');
        if (!apiKey) {
            showMessage('请先设置API密钥', 'error');
            elements.apiContent.classList.remove('hidden');
            elements.toggleApiSettings.textContent = '▼';
            elements.toggleApiSettings.classList.remove('collapsed');
            return;
        }

        // 开始生成流程
        await startGeneration();
    }

    // 开始生成流程
    async function startGeneration() {
        isGenerating = true;
        checkGenerateButton();

        // 隐藏其他区域
        hideAllSections();

        // 显示进度区域
        showProgress();

        try {
            // 生成提示词
            updateProgress(10, '正在生成提示词...');
            const prompt = nanoBananaAPI.generatePrompt(
                currentTheme.name,
                currentTheme.title,
                currentTheme.vocabulary
            );

            // 创建任务
            updateProgress(20, '正在提交生成任务...');
            currentTaskId = await nanoBananaAPI.createTask(prompt);

            // 轮询结果
            updateProgress(30, '任务已创建，正在生成中...');
            const result = await nanoBananaAPI.pollTaskResult(
                currentTaskId,
                (progress, text) => updateProgress(progress, text)
            );

            if (result.success) {
                // 生成成功
                updateProgress(100, '生成完成！');
                showResult(result.imageUrl, currentTheme.title);
            } else {
                // 生成失败
                throw new Error(result.error || '生成失败');
            }
        } catch (error) {
            console.error('生成失败:', error);
            showError(error.message || '生成失败，请重试');
        } finally {
            isGenerating = false;
            checkGenerateButton();
        }
    }

    // 显示进度
    function showProgress() {
        elements.progressSection.style.display = 'block';
        elements.progressFill.style.width = '0%';
        elements.progressText.textContent = '准备生成...';
    }

    // 更新进度
    function updateProgress(percent, text) {
        elements.progressFill.style.width = `${percent}%`;
        elements.progressText.textContent = text;
    }

    // 显示结果
    function showResult(imageUrl, title) {
        // 隐藏进度
        elements.progressSection.style.display = 'none';

        // 设置图片
        elements.resultImage.src = imageUrl;
        elements.resultImage.alt = `识字小报 - ${title}`;

        // 显示结果区域
        elements.resultSection.style.display = 'block';

        // 滚动到结果区域
        elements.resultSection.scrollIntoView({ behavior: 'smooth' });
    }

    // 显示错误
    function showError(message) {
        // 隐藏进度
        elements.progressSection.style.display = 'none';

        // 设置错误信息
        elements.errorMessage.textContent = message;

        // 显示错误区域
        elements.errorSection.style.display = 'block';
    }

    // 下载按钮点击事件
    async function onDownloadClick() {
        const imageUrl = elements.resultImage.src;
        if (!imageUrl) return;

        const filename = `识字小报_${currentTheme.title}_${Date.now()}.png`;

        try {
            showLoading(true);

            // 在控制台输出图片信息，方便调试
            console.log('准备下载图片:', imageUrl);
            console.log('图片原始尺寸:', elements.resultImage.naturalWidth, 'x', elements.resultImage.naturalHeight);

            await nanoBananaAPI.downloadImage(imageUrl, filename);
            showMessage('图片已开始下载，请检查下载文件夹', 'success');
        } catch (error) {
            console.error('下载失败:', error);
            showMessage('下载失败，请尝试使用"新窗口打开"按钮', 'warning');
        } finally {
            showLoading(false);
        }
    }

    // 新窗口打开按钮点击事件
    function onOpenClick() {
        const imageUrl = elements.resultImage.src;
        if (!imageUrl) return;

        // 在新窗口打开图片
        window.open(imageUrl, '_blank');
        showMessage('图片已在新窗口打开，请右键另存为', 'info');
    }

    // 重新生成按钮点击事件
    function onNewClick() {
        // 重置状态
        hideAllSections();
        currentTaskId = null;

        // 滚动到顶部
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // 重试按钮点击事件
    function onRetryClick() {
        // 隐藏错误区域
        elements.errorSection.style.display = 'none';

        // 重新开始生成
        startGeneration();
    }

    // 隐藏所有内容区域
    function hideAllSections() {
        elements.progressSection.style.display = 'none';
        elements.resultSection.style.display = 'none';
        elements.errorSection.style.display = 'none';
    }

    // 显示/隐藏加载遮罩
    function showLoading(show) {
        elements.loadingOverlay.style.display = show ? 'flex' : 'none';
    }

    // 显示消息提示
    function showMessage(message, type = 'info') {
        // 创建提示元素
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;

        // 添加样式
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 24px;
            border-radius: 8px;
            color: white;
            font-weight: bold;
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
        `;

        // 根据类型设置背景色
        switch (type) {
            case 'success':
                toast.style.backgroundColor = '#28a745';
                break;
            case 'error':
                toast.style.backgroundColor = '#dc3545';
                break;
            case 'warning':
                toast.style.backgroundColor = '#ffc107';
                toast.style.color = '#212529';
                break;
            case 'info':
                toast.style.backgroundColor = '#17a2b8';
                break;
            default:
                toast.style.backgroundColor = '#6c757d';
        }

        // 添加到页面
        document.body.appendChild(toast);

        // 3秒后自动移除
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }

    // 添加动画样式
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // 启动应用
    init();
});