// Nano Banana Pro API 封装
class NanoBananaAPI {
    constructor() {
        // API配置
        this.apiBaseURL = 'https://api.kie.ai/api/v1/jobs';
        this.apiKey = '';
        // 使用cors-anywhere作为代理
        this.corsProxy = 'https://cors-anywhere.herokuapp.com/';
        this.useProxy = true; // 是否使用代理

        // 加载保存的API密钥
        this.loadApiKey();
    }

    // 加载API密钥
    loadApiKey() {
        this.apiKey = localStorage.getItem('nano_banana_api_key') || '';
    }

    // 保存API密钥
    saveApiKey(apiKey) {
        this.apiKey = apiKey;
        localStorage.setItem('nano_banana_api_key', apiKey);
    }

    // 设置是否使用代理
    setUseProxy(use) {
        this.useProxy = use;
    }

    // 构建请求URL
    buildUrl(endpoint) {
        const baseURL = this.useProxy ? this.corsProxy + this.apiBaseURL : this.apiBaseURL;
        return `${baseURL}${endpoint}`;
    }

    // 生成提示词
    generatePrompt(theme, title, vocabularyData) {
        // 获取格式化的词汇列表
        const vocabularySection = this.formatVocabularySection(vocabularyData);

        // 完整的提示词模板
        return `请生成一张儿童识字小报《${theme}》，竖版 A4，学习小报版式，适合 5–9 岁孩子 认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《${title}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 ${theme} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「${theme}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 ${theme} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 ${theme} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**
${vocabularySection}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;
    }

    // 格式化词汇部分
    formatVocabularySection(vocabulary) {
        if (!vocabulary || vocabulary.length === 0) return '';

        // 将词汇分为三类
        const coreItems = vocabulary.slice(0, 5);
        const commonItems = vocabulary.slice(5, 12);
        const environmentItems = vocabulary.slice(12);

        let section = '\n**1. 核心角色与设施：**\n';
        section += coreItems.map(v => `${v.pinyin} ${v.chinese}`).join(', ');

        section += '\n\n**2. 常见物品/工具：**\n';
        section += commonItems.map(v => `${v.pinyin} ${v.chinese}`).join(', ');

        section += '\n\n**3. 环境与装饰：**\n';
        section += environmentItems.map(v => `${v.pinyin} ${v.chinese}`).join(', ');

        return section;
    }

    // 创建生成任务
    async createTask(prompt) {
        if (!this.apiKey) {
            throw new Error('请先设置API密钥');
        }

        const requestData = {
            model: 'nano-banana-pro',
            input: {
                prompt: prompt,
                image_input: [],
                aspect_ratio: '3:4',  // 竖版
                resolution: '2K',     // 高清
                output_format: 'png'
            }
        };

        const headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.apiKey}`
        };

        const response = await fetch(this.buildUrl('/createTask'), {
            method: 'POST',
            headers: headers,
            body: JSON.stringify(requestData)
        });

        if (!response.ok) {
            // 先尝试获取响应文本
            const responseText = await response.text();

            // 如果是cors-anywhere的错误页面
            if (responseText.includes('See /corsdemo')) {
                throw new Error('CORS代理暂时不可用，请取消勾选"使用代理服务器"选项，或安装CORS浏览器插件');
            }

            // 尝试解析JSON
            try {
                const errorData = JSON.parse(responseText);
                throw new Error(errorData.msg || `请求失败: ${response.status}`);
            } catch (e) {
                throw new Error(responseText || `请求失败: ${response.status}`);
            }
        }

        // 安全解析JSON
        const responseText = await response.text();
        let data;
        try {
            data = JSON.parse(responseText);
        } catch (e) {
            throw new Error('服务器返回了无效的响应');
        }
        return data.data.taskId;
    }

    // 查询任务状态
    async queryTaskStatus(taskId) {
        if (!this.apiKey) {
            throw new Error('请先设置API密钥');
        }

        const headers = {
            'Authorization': `Bearer ${this.apiKey}`
        };

        const response = await fetch(this.buildUrl(`/recordInfo?taskId=${taskId}`), {
            method: 'GET',
            headers: headers
        });

        if (!response.ok) {
            // 先尝试获取响应文本
            const responseText = await response.text();

            // 如果是cors-anywhere的错误页面
            if (responseText.includes('See /corsdemo')) {
                throw new Error('CORS代理暂时不可用，请取消勾选"使用代理服务器"选项');
            }

            // 尝试解析JSON
            try {
                const errorData = JSON.parse(responseText);
                throw new Error(errorData.msg || `查询失败: ${response.status}`);
            } catch (e) {
                throw new Error(responseText || `查询失败: ${response.status}`);
            }
        }

        // 安全解析JSON
        const responseText = await response.text();
        let data;
        try {
            data = JSON.parse(responseText);
        } catch (e) {
            throw new Error('服务器返回了无效的响应');
        }
        return {
            taskId: data.data.taskId,
            state: data.data.state,
            resultJson: data.data.resultJson,
            failCode: data.data.failCode,
            failMsg: data.data.failMsg,
            costTime: data.data.costTime,
            completeTime: data.data.completeTime,
            createTime: data.data.createTime
        };
    }

    // 轮询任务结果
    async pollTaskResult(taskId, onProgress, maxAttempts = 60) {
        const delay = 5000; // 5秒间隔
        let attempts = 0;

        while (attempts < maxAttempts) {
            try {
                const status = await this.queryTaskStatus(taskId);

                // 更新进度
                const progress = Math.min((attempts / maxAttempts) * 90 + 10, 95);
                if (onProgress) {
                    onProgress(progress, `正在处理任务... (第${attempts + 1}次检查)`);
                }

                if (status.state === 'success') {
                    // 解析结果
                    const result = JSON.parse(status.resultJson);
                    return {
                        success: true,
                        imageUrl: result.resultUrls[0],
                        taskId: taskId,
                        costTime: status.costTime
                    };
                } else if (status.state === 'fail') {
                    return {
                        success: false,
                        error: status.failMsg || '任务失败',
                        taskId: taskId
                    };
                }

                // 任务仍在处理中，等待后继续
                await new Promise(resolve => setTimeout(resolve, delay));
                attempts++;
            } catch (error) {
                // 网络错误重试
                if (attempts < maxAttempts - 1) {
                    await new Promise(resolve => setTimeout(resolve, delay));
                    attempts++;
                    continue;
                }
                throw error;
            }
        }

        // 超时
        throw new Error('任务处理超时，请稍后重试');
    }

    // 下载图片
    async downloadImage(imageUrl, filename) {
        // 方法1：尝试直接下载
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();

            // 创建下载链接
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename || '识字小报.png';
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            return;
        } catch (error) {
            console.warn('直接下载失败，在新窗口打开');
        }

        // 方法2：在新窗口打开图片
        window.open(imageUrl, '_blank');
        showMessage('图片已在新窗口打开，请右键另存为', 'info');
    }
}

// 创建全局实例
const nanoBananaAPI = new NanoBananaAPI();

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NanoBananaAPI;
} else {
    window.NanoBananaAPI = NanoBananaAPI;
    window.nanoBananaAPI = nanoBananaAPI;
}