// 主题数据定义
const THEMES = {
    supermarket: {
        name: "超市",
        title: "快乐购物",
        vocabulary: [
            { chinese: "收银员", pinyin: "shōu yín yuán" },
            { chinese: "货架", pinyin: "huò jià" },
            { chinese: "购物车", pinyin: "gòu wù chē" },
            { chinese: "收银台", pinyin: "shōu yín tái" },
            { chinese: "价格标签", pinyin: "jià gé biāo qiān" },
            { chinese: "苹果", pinyin: "píng guǒ" },
            { chinese: "牛奶", pinyin: "niú nǎi" },
            { chinese: "面包", pinyin: "miàn bāo" },
            { chinese: "鸡蛋", pinyin: "jī dàn" },
            { chinese: "香蕉", pinyin: "xiāng jiāo" },
            { chinese: "饼干", pinyin: "bǐng gān" },
            { chinese: "果汁", pinyin: "guǒ zhī" },
            { chinese: "推车", pinyin: "tuī chē" },
            { chinese: "购物篮", pinyin: "gòu wù lán" },
            { chinese: "出口", pinyin: "chū kǒu" },
            { chinese: "入口", pinyin: "rù kǒu" },
            { chinese: "灯", pinyin: "dēng" },
            { chinese: "墙", pinyin: "qiáng" },
            { chinese: "地板", pinyin: "dì bǎn" }
        ]
    },
    hospital: {
        name: "医院",
        title: "健康守护",
        vocabulary: [
            { chinese: "医生", pinyin: "yī shēng" },
            { chinese: "护士", pinyin: "hù shi" },
            { chinese: "听诊器", pinyin: "tīng zhěn qì" },
            { chinese: "病床", pinyin: "bìng chuáng" },
            { chinese: "药箱", pinyin: "yào xiāng" },
            { chinese: "体温计", pinyin: "tǐ wēn jì" },
            { chinese: "针筒", pinyin: "zhēn tǒng" },
            { chinese: "药片", pinyin: "yào piàn" },
            { chinese: "绷带", pinyin: "bēng dài" },
            { chinese: "轮椅", pinyin: "lún yǐ" },
            { chinese: "吊瓶", pinyin: "diào píng" },
            { chinese: "处方单", pinyin: "chǔ fāng dān" },
            { chinese: "候诊室", pinyin: "hòu zhěn shì" },
            { chinese: "挂号处", pinyin: "guà hào chù" },
            { chinese: "药房", pinyin: "yào fáng" },
            { chinese: "急诊", pinyin: "jí zhěn" },
            { chinese: "病房", pinyin: "bìng fáng" },
            { chinese: "灯", pinyin: "dēng" },
            { chinese: "门", pinyin: "mén" },
            { chinese: "窗户", pinyin: "chuāng hù" }
        ]
    },
    park: {
        name: "公园",
        title: "快乐时光",
        vocabulary: [
            { chinese: "滑梯", pinyin: "huá tī" },
            { chinese: "秋千", pinyin: "qiū qiān" },
            { chinese: "跷跷板", pinyin: "qiāo qiāo bǎn" },
            { chinese: "旋转木马", pinyin: "xuán zhuǎn mù mǎ" },
            { chinese: "树", pinyin: "shù" },
            { chinese: "花", pinyin: "huā" },
            { chinese: "草", pinyin: "cǎo" },
            { chinese: "长椅", pinyin: "cháng yǐ" },
            { chinese: "小路", pinyin: "xiǎo lù" },
            { chinese: "喷泉", pinyin: "pēn quán" },
            { chinese: "池塘", pinyin: "chí táng" },
            { chinese: "鸭子", pinyin: "yā zi" },
            { chinese: "蝴蝶", pinyin: "hú dié" },
            { chinese: "小鸟", pinyin: "xiǎo niǎo" },
            { chinese: "小朋友", pinyin: "xiǎo péng yǒu" },
            { chinese: "气球", pinyin: "qì qiú" },
            { chinese: "冰淇淋", pinyin: "bīng qí lín" },
            { chinese: "太阳", pinyin: "tài yáng" },
            { chinese: "云", pinyin: "yún" },
            { chinese: "天空", pinyin: "tiān kōng" }
        ]
    },
    school: {
        name: "学校",
        title: "学习乐园",
        vocabulary: [
            { chinese: "老师", pinyin: "lǎo shī" },
            { chinese: "学生", pinyin: "xué shēng" },
            { chinese: "黑板", pinyin: "hēi bǎn" },
            { chinese: "课桌", pinyin: "kè zhuō" },
            { chinese: "椅子", pinyin: "yǐ zi" },
            { chinese: "书本", pinyin: "shū běn" },
            { chinese: "铅笔", pinyin: "qiān bǐ" },
            { chinese: "橡皮", pinyin: "xiàng pí" },
            { chinese: "书包", pinyin: "shū bāo" },
            { chinese: "黑板擦", pinyin: "hēi bǎn cā" },
            { chinese: "粉笔", pinyin: "fěn bǐ" },
            { chinese: "地球仪", pinyin: "dì qiú yí" },
            { chinese: "地图", pinyin: "dì tú" },
            { chinese: "钟表", pinyin: "zhōng biǎo" },
            { chinese: "操场", pinyin: "cāo chǎng" },
            { chinese: "篮球架", pinyin: "lán qiú jià" },
            { chinese: "足球", pinyin: "zú qiú" },
            { chinese: "红旗", pinyin: "hóng qí" },
            { chinese: "教室", pinyin: "jiào shì" },
            { chinese: "窗户", pinyin: "chuāng hù" }
        ]
    },
    zoo: {
        name: "动物园",
        title: "动物世界",
        vocabulary: [
            { chinese: "猴子", pinyin: "hóu zi" },
            { chinese: "大象", pinyin: "dà xiàng" },
            { chinese: "狮子", pinyin: "shī zi" },
            { chinese: "老虎", pinyin: "lǎo hǔ" },
            { chinese: "熊猫", pinyin: "xióng māo" },
            { chinese: "长颈鹿", pinyin: "cháng jǐng lù" },
            { chinese: "斑马", pinyin: "bān mǎ" },
            { chinese: "袋鼠", pinyin: "dài shǔ" },
            { chinese: "企鹅", pinyin: "qǐ é" },
            { chinese: "鹦鹉", pinyin: "yīng wǔ" },
            { chinese: "笼子", pinyin: "lóng zi" },
            { chinese: "围栏", pinyin: "wéi lán" },
            { chinese: "假山", pinyin: "jiǎ shān" },
            { chinese: "水池", pinyin: "shuǐ chí" },
            { chinese: "草地", pinyin: "cǎo dì" },
            { chinese: "树木", pinyin: "shù mù" },
            { chinese: "花朵", pinyin: "huā duǒ" },
            { chinese: "指示牌", pinyin: "zhǐ shì pái" },
            { chinese: "小路", pinyin: "xiǎo lù" },
            { chinese: "大门", pinyin: "dà mén" }
        ]
    }
};

// 获取所有主题列表
function getAllThemes() {
    return Object.keys(THEMES).map(key => ({
        key: key,
        name: THEMES[key].name,
        title: THEMES[key].title
    }));
}

// 获取指定主题数据
function getTheme(themeKey) {
    return THEMES[themeKey] || null;
}

// 格式化主题词汇为提示词格式
function formatVocabularyForPrompt(themeKey) {
    const theme = getTheme(themeKey);
    if (!theme) return '';

    const coreItems = theme.vocabulary.slice(0, 5);
    const commonItems = theme.vocabulary.slice(5, 12);
    const environmentItems = theme.vocabulary.slice(12);

    let result = '';

    result += '\n**1. 核心角色与设施：**\n';
    result += coreItems.map(v => `${v.pinyin} ${v.chinese}`).join(', ');

    result += '\n\n**2. 常见物品/工具：**\n';
    result += commonItems.map(v => `${v.pinyin} ${v.chinese}`).join(', ');

    result += '\n\n**3. 环境与装饰：**\n';
    result += environmentItems.map(v => `${v.pinyin} ${v.chinese}`).join(', ');

    return result;
}

// 导出数据（用于模块化）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        THEMES,
        getAllThemes,
        getTheme,
        formatVocabularyForPrompt
    };
}