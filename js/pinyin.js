// 拼音处理工具函数

// 简单的拼音库（仅包含示例中需要的部分）
const PINYIN_MAP = {
    "收": "shōu",
    "银": "yín",
    "员": "yuán",
    "货": "huò",
    "架": "jià",
    "购": "gòu",
    "物": "wù",
    "车": "chē",
    "台": "tái",
    "价": "jià",
    "格": "gé",
    "标": "biāo",
    "签": "qiān",
    "苹": "píng",
    "果": "guǒ",
    "牛": "niú",
    "奶": "nǎi",
    "面": "miàn",
    "包": "bāo",
    "鸡": "jī",
    "蛋": "dàn",
    "香": "xiāng",
    "蕉": "jiāo",
    "饼": "bǐng",
    "干": "gān",
    "汁": "zhī",
    "推": "tuī",
    "篮": "lán",
    "出": "chū",
    "口": "kǒu",
    "入": "rù",
    "灯": "dēng",
    "墙": "qiáng",
    "地": "dì",
    "板": "bǎn",
    "医": "yī",
    "生": "shēng",
    "护": "hù",
    "士": "shi",
    "听": "tīng",
    "诊": "zhěn",
    "器": "qì",
    "病": "bìng",
    "床": "chuáng",
    "药": "yào",
    "箱": "xiāng",
    "体": "tǐ",
    "温": "wēn",
    "计": "jì",
    "针": "zhēn",
    "筒": "tǒng",
    "片": "piàn",
    "绷": "bēng",
    "带": "dài",
    "轮": "lún",
    "椅": "yǐ",
    "吊": "diào",
    "瓶": "píng",
    "处": "chǔ",
    "方": "fāng",
    "单": "dān",
    "候": "hòu",
    "室": "shì",
    "挂": "guà",
    "号": "hào",
    "房": "fáng",
    "急": "jí",
    "诊": "zhěn",
    "门": "mén",
    "窗": "chuāng",
    "户": "hù",
    "公": "gōng",
    "园": "yuán",
    "快": "kuài",
    "乐": "lè",
    "时": "shí",
    "光": "guāng",
    "滑": "huá",
    "梯": "tī",
    "秋": "qiū",
    "千": "qiān",
    "跷": "qiāo",
    "板": "bǎn",
    "旋": "xuán",
    "转": "zhuǎn",
    "木": "mù",
    "马": "mǎ",
    "树": "shù",
    "花": "huā",
    "草": "cǎo",
    "长": "cháng",
    "路": "lù",
    "喷": "pēn",
    "泉": "quán",
    "池": "chí",
    "塘": "táng",
    "鸭": "yā",
    "子": "zi",
    "蝴": "hú",
    "蝶": "dié",
    "小": "xiǎo",
    "鸟": "niǎo",
    "朋": "péng",
    "友": "yǒu",
    "球": "qí",
    "冰": "bīng",
    "淇": "qí",
    "淋": "lín",
    "太": "tài",
    "阳": "yáng",
    "云": "yún",
    "天": "tiān",
    "空": "kōng",
    "学": "xué",
    "习": "xí",
    "园": "yuán",
    "老": "lǎo",
    "师": "shī",
    "学": "xué",
    "生": "shēng",
    "黑": "hēi",
    "课": "kè",
    "桌": "zhuō",
    "书": "shū",
    "本": "běn",
    "铅": "qiān",
    "笔": "bǐ",
    "橡": "xiàng",
    "皮": "pí",
    "包": "bāo",
    "擦": "cā",
    "粉": "fěn",
    "地": "dì",
    "球": "qiú",
    "仪": "yí",
    "图": "tú",
    "钟": "zhōng",
    "表": "biǎo",
    "操": "cāo",
    "场": "chǎng",
    "篮": "lán",
    "架": "jià",
    "足": "zú",
    "红": "hóng",
    "旗": "qí",
    "教": "jiào",
    "室": "shì",
    "动": "dòng",
    "物": "wù",
    "世": "shì",
    "界": "jiè",
    "猴": "hóu",
    "大": "dà",
    "象": "xiàng",
    "狮": "shī",
    "老": "lǎo",
    "虎": "hǔ",
    "熊": "xióng",
    "猫": "māo",
    "颈": "jǐng",
    "鹿": "lù",
    "斑": "bān",
    "马": "mǎ",
    "袋": "dài",
    "鼠": "shǔ",
    "企": "qǐ",
    "鹅": "é",
    "鹦": "yīng",
    "鹉": "wǔ",
    "笼": "lóng",
    "围": "wéi",
    "栏": "lán",
    "假": "jiǎ",
    "山": "shān",
    "水": "shuǐ",
    "木": "mù",
    "朵": "duǒ",
    "指": "zhǐ",
    "示": "shì",
    "牌": "pái",
    "大": "dà"
};

// 添加声调标记的函数（简化版）
function addToneMark(pinyin, tone) {
    const toneMarks = {
        'a': ['a', 'ā', 'á', 'ǎ', 'à'],
        'e': ['e', 'ē', 'é', 'ě', 'è'],
        'i': ['i', 'ī', 'í', 'ǐ', 'ì'],
        'o': ['o', 'ō', 'ó', 'ǒ', 'ò'],
        'u': ['u', 'ū', 'ú', 'ǔ', 'ù'],
        'ü': ['ü', 'ǖ', 'ǘ', 'ǚ', 'ǜ'],
        'A': ['A', 'Ā', 'Á', 'Ǎ', 'À'],
        'E': ['E', 'Ē', 'É', 'Ě', 'È'],
        'I': ['I', 'Ī', 'Í', 'Ǐ', 'Ì'],
        'O': ['O', 'Ō', 'Ó', 'Ǒ', 'Ò'],
        'U': ['U', 'Ū', 'Ú', 'Ǔ', 'Ù']
    };

    if (!tone || tone < 1 || tone > 4) return pinyin;

    // 简单处理：在第一个元音上添加声调
    for (let char of pinyin) {
        if (toneMarks[char]) {
            return pinyin.replace(char, toneMarks[char][tone]);
        }
    }

    return pinyin;
}

// 获取汉字的拼音（简化版）
function getPinyin(character) {
    return PINYIN_MAP[character] || character;
}

// 获取词语的拼音
function getWordPinyin(word) {
    let pinyin = '';
    for (let char of word) {
        pinyin += (getPinyin(char) || char) + ' ';
    }
    return pinyin.trim();
}

// 格式化拼音显示
function formatPinyinDisplay(chinese, pinyin) {
    // 如果已经有拼音，直接返回
    if (pinyin && !pinyin.includes(' ')) {
        return `${pinyin} ${chinese}`;
    }

    // 否则生成拼音
    const generatedPinyin = getWordPinyin(chinese);
    return `${generatedPinyin} ${chinese}`;
}

// 导出函数
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        addToneMark,
        getPinyin,
        getWordPinyin,
        formatPinyinDisplay
    };
}