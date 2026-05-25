// records.js
// “今夜听什么·唱片推荐排期器”第一版唱片数据库
// 覆盖时间：2026-05-25 至 2026-08-31
// 场景：上海春末、梅雨、盛夏、夏末
// 数量：90张
// 说明：本数据库用于本地网页工具筛选、排期与生成文案初稿。
// 注意：唱片版本与厂牌信息在正式发布前建议再次核对。

const RECORDS = [
  {
    "id": "debussy-preludes-michelangeli",
    "composer": "Claude Debussy",
    "composerZh": "德彪西",
    "work": "Préludes, Book I",
    "workZh": "前奏曲第一册",
    "album": "Debussy: Préludes",
    "performer": "Arturo Benedetti Michelangeli",
    "performerZh": "米凯兰杰利",
    "labelOrVersion": "DG 经典录音",
    "category": [
      "钢琴独奏",
      "印象主义"
    ],
    "moods": [
      "透明",
      "旧唱片感",
      "安静",
      "城市夜色"
    ],
    "seasons": [
      "春末",
      "梅雨"
    ],
    "seasonBlock": [
      "春末",
      "梅雨"
    ],
    "weather": [
      "阴",
      "小雨",
      "梅雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "像窗玻璃上的水汽，适合春末开始变潮的上海夜里听。",
    "shortLine": "雨还没下透，钢琴已经先湿了。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "debussy-images-gieseking",
    "composer": "Claude Debussy",
    "composerZh": "德彪西",
    "work": "Images",
    "workZh": "意象集",
    "album": "Debussy: Images",
    "performer": "Walter Gieseking",
    "performerZh": "吉泽金",
    "labelOrVersion": "EMI/Warner 经典录音",
    "category": [
      "钢琴独奏",
      "印象主义"
    ],
    "moods": [
      "透明",
      "怀旧",
      "安静"
    ],
    "seasons": [
      "春末",
      "梅雨"
    ],
    "seasonBlock": [
      "春末",
      "梅雨"
    ],
    "weather": [
      "阴",
      "小雨",
      "梅雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 4,
    "reason": "声音像旧照片里的水光，适合空气开始变黏的晚上。",
    "shortLine": "一张旧唱片，替雨水保管光。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "ravel-miroirs-thibaudet",
    "composer": "Maurice Ravel",
    "composerZh": "拉威尔",
    "work": "Miroirs",
    "workZh": "镜子",
    "album": "Ravel: Complete Solo Piano Works",
    "performer": "Jean-Yves Thibaudet",
    "performerZh": "让-伊夫·蒂博代",
    "labelOrVersion": "Decca 版本可核对",
    "category": [
      "钢琴独奏",
      "法国音乐"
    ],
    "moods": [
      "透明",
      "明亮",
      "神秘",
      "克制"
    ],
    "seasons": [
      "春末",
      "梅雨"
    ],
    "seasonBlock": [
      "春末",
      "梅雨"
    ],
    "weather": [
      "晴",
      "阴",
      "小雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 4,
    "reason": "不算阴郁，却有夜里玻璃反光的冷感。",
    "shortLine": "镜子里不是人，是一小块夜色。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "faure-nocturnes-collard",
    "composer": "Gabriel Fauré",
    "composerZh": "福雷",
    "work": "Nocturnes",
    "workZh": "夜曲集",
    "album": "Fauré: Nocturnes",
    "performer": "Jean-Philippe Collard",
    "performerZh": "让-菲利普·科拉尔",
    "labelOrVersion": "EMI/Warner 经典录音",
    "category": [
      "钢琴独奏",
      "法国音乐"
    ],
    "moods": [
      "温柔",
      "克制",
      "疲惫",
      "透明"
    ],
    "seasons": [
      "春末",
      "梅雨",
      "夏末"
    ],
    "seasonBlock": [
      "春末",
      "梅雨",
      "夏末"
    ],
    "weather": [
      "阴",
      "小雨",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "福雷的夜不是戏剧黑暗，更像把一天慢慢折起来。",
    "shortLine": "把一天折小，放进钢琴里。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "faure-requiem-gardiner",
    "composer": "Gabriel Fauré",
    "composerZh": "福雷",
    "work": "Requiem",
    "workZh": "安魂曲",
    "album": "Fauré: Requiem",
    "performer": "John Eliot Gardiner",
    "performerZh": "加德纳",
    "labelOrVersion": "Philips/Decca 经典录音",
    "category": [
      "宗教音乐",
      "合唱"
    ],
    "moods": [
      "温柔",
      "悲悯",
      "祷告",
      "透明"
    ],
    "seasons": [
      "春末",
      "梅雨",
      "夏末"
    ],
    "seasonBlock": [
      "春末",
      "梅雨",
      "夏末"
    ],
    "weather": [
      "阴",
      "小雨",
      "降温"
    ],
    "festivals": [
      "清明"
    ],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 4,
    "reason": "不是恐惧里的安魂，更像一盏灯在很低的地方亮着。",
    "shortLine": "安慰没有声音，只剩合唱。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "ravel-string-quartet-italiano",
    "composer": "Maurice Ravel",
    "composerZh": "拉威尔",
    "work": "String Quartet in F major",
    "workZh": "F大调弦乐四重奏",
    "album": "Ravel & Debussy: String Quartets",
    "performer": "Quartetto Italiano",
    "performerZh": "意大利四重奏团",
    "labelOrVersion": "Philips 经典录音",
    "category": [
      "室内乐",
      "法国音乐"
    ],
    "moods": [
      "透明",
      "温柔",
      "克制",
      "明亮"
    ],
    "seasons": [
      "春末",
      "初夏"
    ],
    "seasonBlock": [
      "春末",
      "初夏"
    ],
    "weather": [
      "晴",
      "阴",
      "小雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 4,
    "reason": "适合夏天刚露头的夜晚，弦乐像洗过很多次的白衬衫。",
    "shortLine": "夏天还没到，弦已经先亮了。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "debussy-la-mer-giulini",
    "composer": "Claude Debussy",
    "composerZh": "德彪西",
    "work": "La Mer",
    "workZh": "大海",
    "album": "Debussy: La Mer",
    "performer": "Carlo Maria Giulini / Philharmonia Orchestra",
    "performerZh": "朱里尼 / 爱乐乐团",
    "labelOrVersion": "EMI/Warner 经典录音",
    "category": [
      "管弦乐",
      "印象主义"
    ],
    "moods": [
      "透明",
      "神秘",
      "明亮",
      "城市夜色"
    ],
    "seasons": [
      "春末",
      "盛夏"
    ],
    "seasonBlock": [
      "春末",
      "盛夏"
    ],
    "weather": [
      "晴",
      "大风",
      "台风"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "不是海边度假，是远处有水汽和风压的城市夜景。",
    "shortLine": "海不在远方，在窗外的风里。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "satie-gymnopedies-ciccolini",
    "composer": "Erik Satie",
    "composerZh": "萨蒂",
    "work": "Gymnopédies & Gnossiennes",
    "workZh": "裸体歌舞与玄秘曲",
    "album": "Satie: Piano Works",
    "performer": "Aldo Ciccolini",
    "performerZh": "奇科利尼",
    "labelOrVersion": "EMI/Warner 经典录音",
    "category": [
      "钢琴独奏",
      "法国音乐"
    ],
    "moods": [
      "安静",
      "疲惫",
      "透明",
      "旧唱片感"
    ],
    "seasons": [
      "春末",
      "盛夏"
    ],
    "seasonBlock": [
      "春末",
      "盛夏"
    ],
    "weather": [
      "晴",
      "阴",
      "闷热"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "短、淡、冷，适合很热但不想听重音乐的夜里。",
    "shortLine": "热夜里，钢琴只说半句话。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "chopin-nocturnes-rubinstein",
    "composer": "Frédéric Chopin",
    "composerZh": "肖邦",
    "work": "Nocturnes",
    "workZh": "夜曲集",
    "album": "Chopin: Nocturnes",
    "performer": "Arthur Rubinstein",
    "performerZh": "鲁宾斯坦",
    "labelOrVersion": "RCA 经典录音",
    "category": [
      "钢琴独奏",
      "浪漫主义"
    ],
    "moods": [
      "温柔",
      "怀旧",
      "城市夜色",
      "安静"
    ],
    "seasons": [
      "春末",
      "夏末"
    ],
    "seasonBlock": [
      "春末",
      "夏末"
    ],
    "weather": [
      "晴",
      "阴",
      "小雨"
    ],
    "festivals": [
      "七夕"
    ],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "鲁宾斯坦的甜有分寸，适合还不想承认疲惫的夜晚。",
    "shortLine": "夜曲不是糖，是旧灯泡。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "schubert-impromptus-brendel",
    "composer": "Franz Schubert",
    "composerZh": "舒伯特",
    "work": "Impromptus D.899 & D.935",
    "workZh": "即兴曲 D.899/D.935",
    "album": "Schubert: Impromptus",
    "performer": "Alfred Brendel",
    "performerZh": "布伦德尔",
    "labelOrVersion": "Philips 经典录音",
    "category": [
      "钢琴独奏",
      "浪漫主义"
    ],
    "moods": [
      "温柔",
      "疲惫",
      "怀旧",
      "克制"
    ],
    "seasons": [
      "春末",
      "夏末"
    ],
    "seasonBlock": [
      "春末",
      "夏末"
    ],
    "weather": [
      "阴",
      "小雨",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "日子开始松动的时候听，好像忧伤也懂礼貌。",
    "shortLine": "忧伤坐下来，没有打扰任何人。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "bach-goldberg-gould-1981",
    "composer": "Johann Sebastian Bach",
    "composerZh": "巴赫",
    "work": "Goldberg Variations BWV 988",
    "workZh": "哥德堡变奏曲 BWV 988",
    "album": "Bach: Goldberg Variations",
    "performer": "Glenn Gould",
    "performerZh": "格伦·古尔德",
    "labelOrVersion": "Sony 1981 录音",
    "category": [
      "键盘",
      "巴洛克"
    ],
    "moods": [
      "透明",
      "安静",
      "秩序",
      "克制"
    ],
    "seasons": [
      "春末",
      "梅雨",
      "盛夏"
    ],
    "seasonBlock": [
      "春末",
      "梅雨",
      "盛夏"
    ],
    "weather": [
      "阴",
      "小雨",
      "闷热"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 5,
    "zuoyeFit": 4,
    "reason": "热天里最需要秩序。古尔德像在屋里重新摆放时间。",
    "shortLine": "把夜晚重新编号。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "bach-wtc-richter",
    "composer": "Johann Sebastian Bach",
    "composerZh": "巴赫",
    "work": "The Well-Tempered Clavier",
    "workZh": "平均律键盘曲集",
    "album": "Bach: The Well-Tempered Clavier",
    "performer": "Sviatoslav Richter",
    "performerZh": "里赫特",
    "labelOrVersion": "RCA/Eurodisc 经典录音",
    "category": [
      "键盘",
      "巴洛克"
    ],
    "moods": [
      "秩序",
      "冷",
      "透明",
      "祷告"
    ],
    "seasons": [
      "梅雨",
      "盛夏"
    ],
    "seasonBlock": [
      "梅雨",
      "盛夏"
    ],
    "weather": [
      "阴",
      "小雨",
      "闷热"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 5,
    "zuoyeFit": 4,
    "reason": "上海潮起来时，巴赫像一把干净尺子。",
    "shortLine": "湿气之外，还有秩序。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "bach-cello-suites-casals",
    "composer": "Johann Sebastian Bach",
    "composerZh": "巴赫",
    "work": "Cello Suites",
    "workZh": "无伴奏大提琴组曲",
    "album": "Bach: Cello Suites",
    "performer": "Pablo Casals",
    "performerZh": "卡萨尔斯",
    "labelOrVersion": "EMI/Warner 历史录音",
    "category": [
      "无伴奏",
      "巴洛克"
    ],
    "moods": [
      "旧唱片感",
      "祷告",
      "孤独",
      "温柔"
    ],
    "seasons": [
      "春末",
      "夏末"
    ],
    "seasonBlock": [
      "春末",
      "夏末"
    ],
    "weather": [
      "阴",
      "小雨",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "老录音里的噪声像木头纹理，适合一个人把夏天听慢。",
    "shortLine": "大提琴在旧木头里呼吸。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "bach-sonatas-partitas-milstein",
    "composer": "Johann Sebastian Bach",
    "composerZh": "巴赫",
    "work": "Sonatas and Partitas for Solo Violin",
    "workZh": "无伴奏小提琴奏鸣曲与组曲",
    "album": "Bach: Sonatas & Partitas",
    "performer": "Nathan Milstein",
    "performerZh": "米尔斯坦",
    "labelOrVersion": "DG 经典录音",
    "category": [
      "无伴奏",
      "巴洛克"
    ],
    "moods": [
      "冷",
      "秩序",
      "克制",
      "祷告"
    ],
    "seasons": [
      "梅雨",
      "夏末"
    ],
    "seasonBlock": [
      "梅雨",
      "夏末"
    ],
    "weather": [
      "阴",
      "降温",
      "小雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 4,
    "reason": "一把小提琴撑起的秩序，适合雨声细而长的夜里。",
    "shortLine": "一根线，吊住整间屋子。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "bach-bminor-mass-gardiner",
    "composer": "Johann Sebastian Bach",
    "composerZh": "巴赫",
    "work": "Mass in B minor BWV 232",
    "workZh": "B小调弥撒",
    "album": "Bach: Mass in B minor",
    "performer": "John Eliot Gardiner / Monteverdi Choir",
    "performerZh": "加德纳 / 蒙特威尔第合唱团",
    "labelOrVersion": "Archiv/DG 经典录音",
    "category": [
      "宗教音乐",
      "合唱",
      "巴洛克"
    ],
    "moods": [
      "宗教感",
      "祷告",
      "明亮",
      "悲悯"
    ],
    "seasons": [
      "梅雨",
      "夏末"
    ],
    "seasonBlock": [
      "梅雨",
      "夏末"
    ],
    "weather": [
      "阴",
      "小雨",
      "降温"
    ],
    "festivals": [
      "受难周",
      "复活节"
    ],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "宏大但不浮夸，适合潮湿夜晚里需要一座精神建筑。",
    "shortLine": "合唱在夜里搭起穹顶。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "bach-matthew-passion-herreweghe",
    "composer": "Johann Sebastian Bach",
    "composerZh": "巴赫",
    "work": "St Matthew Passion BWV 244",
    "workZh": "马太受难曲",
    "album": "Bach: St Matthew Passion",
    "performer": "Philippe Herreweghe / Collegium Vocale Gent",
    "performerZh": "赫尔维格 / 根特声乐合奏团",
    "labelOrVersion": "Harmonia Mundi 经典录音",
    "category": [
      "宗教音乐",
      "受难曲"
    ],
    "moods": [
      "宗教感",
      "悲悯",
      "祷告",
      "暗"
    ],
    "seasons": [
      "梅雨",
      "夏末"
    ],
    "seasonBlock": [
      "梅雨",
      "夏末"
    ],
    "weather": [
      "阴",
      "暴雨",
      "降温"
    ],
    "festivals": [
      "受难周"
    ],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "不是用来解闷的音乐，它把人带到一张很旧的长桌旁。",
    "shortLine": "雨夜里，受难曲不解释，只陪坐。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "handel-messiah-gardiner",
    "composer": "George Frideric Handel",
    "composerZh": "亨德尔",
    "work": "Messiah",
    "workZh": "弥赛亚",
    "album": "Handel: Messiah",
    "performer": "John Eliot Gardiner / Monteverdi Choir",
    "performerZh": "加德纳 / 蒙特威尔第合唱团",
    "labelOrVersion": "Philips/Decca 经典录音",
    "category": [
      "宗教音乐",
      "清唱剧"
    ],
    "moods": [
      "明亮",
      "宗教感",
      "盼望",
      "祷告"
    ],
    "seasons": [
      "夏末",
      "冬天"
    ],
    "seasonBlock": [
      "夏末",
      "冬天"
    ],
    "weather": [
      "晴",
      "降温"
    ],
    "festivals": [
      "圣诞",
      "复活节"
    ],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "不只属于圣诞，也适合夏末想从疲惫里抬头的夜晚。",
    "shortLine": "盼望有时也需要铜管。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "tallis-spem-tallis-scholars",
    "composer": "Thomas Tallis",
    "composerZh": "托马斯·塔利斯",
    "work": "Spem in alium",
    "workZh": "四十声部经文歌",
    "album": "Tallis: Spem in alium",
    "performer": "The Tallis Scholars / Peter Phillips",
    "performerZh": "塔利斯学者合唱团 / 彼得·菲利普斯",
    "labelOrVersion": "Gimell 经典录音",
    "category": [
      "文艺复兴合唱",
      "宗教音乐"
    ],
    "moods": [
      "宗教感",
      "透明",
      "祷告",
      "神秘"
    ],
    "seasons": [
      "梅雨",
      "盛夏"
    ],
    "seasonBlock": [
      "梅雨",
      "盛夏"
    ],
    "weather": [
      "阴",
      "小雨",
      "雾"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "四十个声部像湿夜里一座慢慢浮出来的教堂。",
    "shortLine": "声音把空气折成教堂。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "palestrina-missa-tallis",
    "composer": "Giovanni Pierluigi da Palestrina",
    "composerZh": "帕莱斯特里纳",
    "work": "Missa Papae Marcelli",
    "workZh": "马尔切鲁斯教皇弥撒",
    "album": "Palestrina: Missa Papae Marcelli",
    "performer": "The Tallis Scholars",
    "performerZh": "塔利斯学者合唱团",
    "labelOrVersion": "Gimell 经典录音",
    "category": [
      "文艺复兴合唱",
      "宗教音乐"
    ],
    "moods": [
      "透明",
      "宗教感",
      "克制",
      "安静"
    ],
    "seasons": [
      "春末",
      "梅雨"
    ],
    "seasonBlock": [
      "春末",
      "梅雨"
    ],
    "weather": [
      "阴",
      "小雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "没有情绪勒索，只有干净线条，适合雨后安静的房间。",
    "shortLine": "信仰有时只是把声音擦干净。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "byrd-masses-tallis-scholars",
    "composer": "William Byrd",
    "composerZh": "威廉·伯德",
    "work": "Masses for 3, 4 and 5 Voices",
    "workZh": "三、四、五声部弥撒",
    "album": "Byrd: Masses",
    "performer": "The Tallis Scholars",
    "performerZh": "塔利斯学者合唱团",
    "labelOrVersion": "Gimell 经典录音",
    "category": [
      "文艺复兴合唱",
      "宗教音乐"
    ],
    "moods": [
      "暗",
      "祷告",
      "克制",
      "宗教感"
    ],
    "seasons": [
      "梅雨",
      "夏末"
    ],
    "seasonBlock": [
      "梅雨",
      "夏末"
    ],
    "weather": [
      "阴",
      "小雨",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "伯德的虔敬带一点秘密感，适合潮湿夜晚里不想多说话。",
    "shortLine": "祷告在暗处保持体面。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "part-tabula-rasa-kremer",
    "composer": "Arvo Pärt",
    "composerZh": "阿沃·佩尔特",
    "work": "Tabula Rasa",
    "workZh": "白板",
    "album": "Pärt: Tabula Rasa",
    "performer": "Gidon Kremer / Keith Jarrett 等",
    "performerZh": "克莱默 / 基思·贾瑞特等",
    "labelOrVersion": "ECM New Series 经典录音",
    "category": [
      "现代音乐",
      "新古典",
      "宗教感"
    ],
    "moods": [
      "冷",
      "透明",
      "祷告",
      "克制"
    ],
    "seasons": [
      "梅雨",
      "冬天"
    ],
    "seasonBlock": [
      "梅雨",
      "冬天"
    ],
    "weather": [
      "阴",
      "小雨",
      "雾"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 5,
    "xiaohongshuPotential": 3,
    "zuoyeFit": 4,
    "reason": "梅雨天听佩尔特，像把潮湿的墙面擦出一小块光。",
    "shortLine": "静默不是空白，是白板。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "part-fratres-kremer",
    "composer": "Arvo Pärt",
    "composerZh": "阿沃·佩尔特",
    "work": "Fratres",
    "workZh": "兄弟",
    "album": "Pärt: Fratres",
    "performer": "Gidon Kremer",
    "performerZh": "克莱默",
    "labelOrVersion": "ECM/版本可核对",
    "category": [
      "现代音乐",
      "新古典"
    ],
    "moods": [
      "冷",
      "宗教感",
      "神秘",
      "克制"
    ],
    "seasons": [
      "梅雨",
      "盛夏"
    ],
    "seasonBlock": [
      "梅雨",
      "盛夏"
    ],
    "weather": [
      "阴",
      "大风",
      "台风"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 5,
    "xiaohongshuPotential": 3,
    "zuoyeFit": 5,
    "reason": "一个重复的形状，在夜里越转越深，适合低气压来临前。",
    "shortLine": "旋转到最后，只剩祷告。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "part-alina",
    "composer": "Arvo Pärt",
    "composerZh": "阿沃·佩尔特",
    "work": "Spiegel im Spiegel / Für Alina",
    "workZh": "镜中镜 / 致阿丽娜",
    "album": "Alina",
    "performer": "Alexander Malter / Vladimir Spivakov 等",
    "performerZh": "马尔特 / 斯皮瓦科夫等",
    "labelOrVersion": "ECM New Series",
    "category": [
      "新古典",
      "极简"
    ],
    "moods": [
      "透明",
      "安静",
      "温柔",
      "祷告"
    ],
    "seasons": [
      "梅雨",
      "夏末"
    ],
    "seasonBlock": [
      "梅雨",
      "夏末"
    ],
    "weather": [
      "小雨",
      "阴",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 4,
    "reason": "不需要被安慰，只需要有人把灯调暗一点的夜。",
    "shortLine": "一滴水，照见另一滴水。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "tavener-protecting-veil",
    "composer": "John Tavener",
    "composerZh": "约翰·塔文纳",
    "work": "The Protecting Veil",
    "workZh": "保护面纱",
    "album": "Tavener: The Protecting Veil",
    "performer": "Steven Isserlis",
    "performerZh": "史蒂文·伊瑟利斯",
    "labelOrVersion": "Virgin/版本可核对",
    "category": [
      "新古典",
      "宗教感",
      "大提琴"
    ],
    "moods": [
      "宗教感",
      "温柔",
      "神秘",
      "悲悯"
    ],
    "seasons": [
      "梅雨",
      "夏末"
    ],
    "seasonBlock": [
      "梅雨",
      "夏末"
    ],
    "weather": [
      "阴",
      "小雨",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "大提琴像一匹布慢慢垂下来，把夜里的尖锐处盖住。",
    "shortLine": "面纱不是遮挡，是保护。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "gorecki-symphony3-upshaw",
    "composer": "Henryk Górecki",
    "composerZh": "戈雷茨基",
    "work": "Symphony No.3",
    "workZh": "第三交响曲“悲歌”",
    "album": "Górecki: Symphony No.3",
    "performer": "Dawn Upshaw / David Zinman",
    "performerZh": "唐·厄普肖 / 津曼",
    "labelOrVersion": "Nonesuch 经典录音",
    "category": [
      "现代音乐",
      "声乐",
      "新古典"
    ],
    "moods": [
      "悲悯",
      "暗",
      "祷告",
      "疲惫"
    ],
    "seasons": [
      "梅雨",
      "盛夏"
    ],
    "seasonBlock": [
      "梅雨",
      "盛夏"
    ],
    "weather": [
      "阴",
      "暴雨",
      "台风"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 5,
    "xiaohongshuPotential": 3,
    "zuoyeFit": 5,
    "reason": "很慢也很重，适合暴雨前后说不清为什么累的夜。",
    "shortLine": "悲歌不是哭，是慢慢站着。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "messiaen-quatuor",
    "composer": "Olivier Messiaen",
    "composerZh": "梅西安",
    "work": "Quartet for the End of Time",
    "workZh": "时间终结四重奏",
    "album": "Messiaen: Quartet for the End of Time",
    "performer": "Tashi / Peter Serkin 等",
    "performerZh": "Tashi / 彼得·塞尔金等",
    "labelOrVersion": "RCA/版本可核对",
    "category": [
      "现代音乐",
      "室内乐",
      "宗教感"
    ],
    "moods": [
      "宗教感",
      "神秘",
      "透明",
      "暗"
    ],
    "seasons": [
      "梅雨",
      "盛夏"
    ],
    "seasonBlock": [
      "梅雨",
      "盛夏"
    ],
    "weather": [
      "阴",
      "暴雨",
      "台风"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 5,
    "xiaohongshuPotential": 3,
    "zuoyeFit": 5,
    "reason": "像在闷热夜里打开一扇通往末世的小窗。",
    "shortLine": "时间在雨夜里停了一下。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "dead-can-dance-within-realm",
    "composer": "Dead Can Dance",
    "composerZh": "Dead Can Dance",
    "work": "Within the Realm of a Dying Sun",
    "workZh": "Within the Realm of a Dying Sun",
    "album": "Within the Realm of a Dying Sun",
    "performer": "Dead Can Dance",
    "performerZh": "Dead Can Dance",
    "labelOrVersion": "4AD 经典专辑",
    "category": [
      "暗潮",
      "哥特",
      "新古典"
    ],
    "moods": [
      "暗",
      "宗教感",
      "神秘",
      "城市夜色"
    ],
    "seasons": [
      "梅雨",
      "盛夏"
    ],
    "seasonBlock": [
      "梅雨",
      "盛夏"
    ],
    "weather": [
      "阴",
      "暴雨",
      "台风"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "像一座废弃教堂在低气压里发声，适合台风前夜。",
    "shortLine": "太阳死去的地方，仍有回声。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "dead-can-dance-spleen-ideal",
    "composer": "Dead Can Dance",
    "composerZh": "Dead Can Dance",
    "work": "Spleen and Ideal",
    "workZh": "Spleen and Ideal",
    "album": "Spleen and Ideal",
    "performer": "Dead Can Dance",
    "performerZh": "Dead Can Dance",
    "labelOrVersion": "4AD 经典专辑",
    "category": [
      "暗潮",
      "哥特"
    ],
    "moods": [
      "暗",
      "神秘",
      "旧唱片感",
      "压抑"
    ],
    "seasons": [
      "梅雨",
      "盛夏"
    ],
    "seasonBlock": [
      "梅雨",
      "盛夏"
    ],
    "weather": [
      "阴",
      "小雨",
      "暴雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 5,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "更潮湿、更室内，像上海梅雨天一面不肯干的墙。",
    "shortLine": "忧郁也有建筑感。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "dead-can-dance-aion",
    "composer": "Dead Can Dance",
    "composerZh": "Dead Can Dance",
    "work": "Aion",
    "workZh": "Aion",
    "album": "Aion",
    "performer": "Dead Can Dance",
    "performerZh": "Dead Can Dance",
    "labelOrVersion": "4AD 经典专辑",
    "category": [
      "暗潮",
      "中古风",
      "新古典"
    ],
    "moods": [
      "宗教感",
      "神秘",
      "怀旧",
      "暗"
    ],
    "seasons": [
      "夏末",
      "梅雨"
    ],
    "seasonBlock": [
      "夏末",
      "梅雨"
    ],
    "weather": [
      "阴",
      "小雨",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "像误入一场中世纪的傍晚礼拜，适合夏末撤退。",
    "shortLine": "人声把门推回中世纪。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "dead-can-dance-spiritchaser",
    "composer": "Dead Can Dance",
    "composerZh": "Dead Can Dance",
    "work": "Spiritchaser",
    "workZh": "Spiritchaser",
    "album": "Spiritchaser",
    "performer": "Dead Can Dance",
    "performerZh": "Dead Can Dance",
    "labelOrVersion": "4AD 经典专辑",
    "category": [
      "世界音乐",
      "暗潮"
    ],
    "moods": [
      "神秘",
      "闷热",
      "逃离",
      "盛夏"
    ],
    "seasons": [
      "盛夏"
    ],
    "seasonBlock": [
      "盛夏"
    ],
    "weather": [
      "闷热",
      "大风",
      "台风"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 4,
    "reason": "适合热夜，鼓声像人在空调房里梦见荒原。",
    "shortLine": "热到尽头，人开始追魂。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "cocteau-victorialand",
    "composer": "Cocteau Twins",
    "composerZh": "Cocteau Twins",
    "work": "Victorialand",
    "workZh": "Victorialand",
    "album": "Victorialand",
    "performer": "Cocteau Twins",
    "performerZh": "Cocteau Twins",
    "labelOrVersion": "4AD 经典专辑",
    "category": [
      "梦幻流行",
      "暗潮旁支"
    ],
    "moods": [
      "透明",
      "温柔",
      "神秘",
      "孤独"
    ],
    "seasons": [
      "春末",
      "梅雨"
    ],
    "seasonBlock": [
      "春末",
      "梅雨"
    ],
    "weather": [
      "小雨",
      "阴",
      "雾"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 5,
    "zuoyeFit": 4,
    "reason": "轻到几乎没有骨头，适合心里一直潮的夜。",
    "shortLine": "声音像湿掉的天鹅绒。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "cocteau-heaven-las-vegas",
    "composer": "Cocteau Twins",
    "composerZh": "Cocteau Twins",
    "work": "Heaven or Las Vegas",
    "workZh": "Heaven or Las Vegas",
    "album": "Heaven or Las Vegas",
    "performer": "Cocteau Twins",
    "performerZh": "Cocteau Twins",
    "labelOrVersion": "4AD 经典专辑",
    "category": [
      "梦幻流行",
      "暗潮旁支"
    ],
    "moods": [
      "明亮",
      "神秘",
      "城市夜色",
      "夏天"
    ],
    "seasons": [
      "盛夏",
      "夏末"
    ],
    "seasonBlock": [
      "盛夏",
      "夏末"
    ],
    "weather": [
      "晴",
      "闷热"
    ],
    "festivals": [
      "七夕"
    ],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 5,
    "zuoyeFit": 5,
    "reason": "更亮、更有霓虹，适合热夜里不想沉下去的时候。",
    "shortLine": "天堂和赌城，都在一盏灯里。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "cocteau-treasure",
    "composer": "Cocteau Twins",
    "composerZh": "Cocteau Twins",
    "work": "Treasure",
    "workZh": "Treasure",
    "album": "Treasure",
    "performer": "Cocteau Twins",
    "performerZh": "Cocteau Twins",
    "labelOrVersion": "4AD 经典专辑",
    "category": [
      "梦幻流行",
      "暗潮旁支"
    ],
    "moods": [
      "神秘",
      "暗",
      "温柔",
      "旧唱片感"
    ],
    "seasons": [
      "梅雨",
      "盛夏"
    ],
    "seasonBlock": [
      "梅雨",
      "盛夏"
    ],
    "weather": [
      "阴",
      "小雨",
      "闷热"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 5,
    "zuoyeFit": 5,
    "reason": "像把一盒旧首饰倒在床上，漂亮，也有一点不明来历。",
    "shortLine": "宝石在暗处才发声。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "this-mortal-coil-tears",
    "composer": "This Mortal Coil",
    "composerZh": "This Mortal Coil",
    "work": "It'll End in Tears",
    "workZh": "It'll End in Tears",
    "album": "It'll End in Tears",
    "performer": "This Mortal Coil",
    "performerZh": "This Mortal Coil",
    "labelOrVersion": "4AD 经典专辑",
    "category": [
      "暗潮",
      "梦幻流行"
    ],
    "moods": [
      "旧唱片感",
      "疲惫",
      "怀旧",
      "暗"
    ],
    "seasons": [
      "梅雨",
      "夏末"
    ],
    "seasonBlock": [
      "梅雨",
      "夏末"
    ],
    "weather": [
      "阴",
      "小雨",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "非常适合湿夜和旧情绪，不催泪，只把眼泪放远。",
    "shortLine": "会结束在眼泪里，但不是今晚。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "lisa-gerrard-mirror-pool",
    "composer": "Lisa Gerrard",
    "composerZh": "丽莎·杰拉德",
    "work": "The Mirror Pool",
    "workZh": "镜池",
    "album": "The Mirror Pool",
    "performer": "Lisa Gerrard",
    "performerZh": "丽莎·杰拉德",
    "labelOrVersion": "4AD 经典专辑",
    "category": [
      "新古典",
      "暗潮",
      "声乐"
    ],
    "moods": [
      "宗教感",
      "神秘",
      "暗",
      "悲悯"
    ],
    "seasons": [
      "梅雨",
      "盛夏"
    ],
    "seasonBlock": [
      "梅雨",
      "盛夏"
    ],
    "weather": [
      "阴",
      "暴雨",
      "台风"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "她的声音像没有具体语言的祷告，适合暴雨夜。",
    "shortLine": "语言退场，声音留下。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "lisa-gerrard-duality",
    "composer": "Lisa Gerrard & Pieter Bourke",
    "composerZh": "丽莎·杰拉德 / Pieter Bourke",
    "work": "Duality",
    "workZh": "Duality",
    "album": "Duality",
    "performer": "Lisa Gerrard & Pieter Bourke",
    "performerZh": "丽莎·杰拉德 / Pieter Bourke",
    "labelOrVersion": "4AD 经典专辑",
    "category": [
      "新古典",
      "暗潮",
      "世界音乐"
    ],
    "moods": [
      "神秘",
      "闷热",
      "逃离",
      "宗教感"
    ],
    "seasons": [
      "盛夏"
    ],
    "seasonBlock": [
      "盛夏"
    ],
    "weather": [
      "闷热",
      "台风",
      "大风"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "盛夏听它，会从城市逃到荒原边缘。",
    "shortLine": "热夜把人推向远方。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "max-richter-blue-notebooks",
    "composer": "Max Richter",
    "composerZh": "马克斯·里希特",
    "work": "The Blue Notebooks",
    "workZh": "蓝色笔记本",
    "album": "The Blue Notebooks",
    "performer": "Max Richter",
    "performerZh": "马克斯·里希特",
    "labelOrVersion": "Deutsche Grammophon/130701 版本可核对",
    "category": [
      "新古典",
      "氛围"
    ],
    "moods": [
      "疲惫",
      "透明",
      "城市夜色",
      "安静"
    ],
    "seasons": [
      "梅雨",
      "夏末"
    ],
    "seasonBlock": [
      "梅雨",
      "夏末"
    ],
    "weather": [
      "阴",
      "小雨",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 5,
    "zuoyeFit": 5,
    "reason": "旋律直接，但仍有夜间笔记的质感，适合小红书传播。",
    "shortLine": "蓝色不是颜色，是夜晚的笔迹。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "max-richter-sleep",
    "composer": "Max Richter",
    "composerZh": "马克斯·里希特",
    "work": "Sleep",
    "workZh": "睡眠",
    "album": "Sleep",
    "performer": "Max Richter",
    "performerZh": "马克斯·里希特",
    "labelOrVersion": "DG 版本可核对",
    "category": [
      "新古典",
      "氛围"
    ],
    "moods": [
      "安静",
      "疲惫",
      "温柔",
      "透明"
    ],
    "seasons": [
      "盛夏",
      "夏末"
    ],
    "seasonBlock": [
      "盛夏",
      "夏末"
    ],
    "weather": [
      "闷热",
      "阴"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 5,
    "zuoyeFit": 5,
    "reason": "适合作为失眠、暑热和疲惫主题的入口。",
    "shortLine": "睡不着的人，先把灯放低。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "johannsson-orphee",
    "composer": "Jóhann Jóhannsson",
    "composerZh": "约翰·约翰松",
    "work": "Orphée",
    "workZh": "俄耳甫斯",
    "album": "Orphée",
    "performer": "Jóhann Jóhannsson",
    "performerZh": "约翰·约翰松",
    "labelOrVersion": "Deutsche Grammophon",
    "category": [
      "新古典",
      "氛围"
    ],
    "moods": [
      "神秘",
      "温柔",
      "怀旧",
      "暗"
    ],
    "seasons": [
      "夏末",
      "梅雨"
    ],
    "seasonBlock": [
      "夏末",
      "梅雨"
    ],
    "weather": [
      "阴",
      "小雨",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "有神话的影子，也有现代人的疲惫。",
    "shortLine": "俄耳甫斯回头，夜也回头。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "johannsson-fordlandia",
    "composer": "Jóhann Jóhannsson",
    "composerZh": "约翰·约翰松",
    "work": "Fordlândia",
    "workZh": "Fordlândia",
    "album": "Fordlândia",
    "performer": "Jóhann Jóhannsson",
    "performerZh": "约翰·约翰松",
    "labelOrVersion": "4AD/DG 版本可核对",
    "category": [
      "新古典",
      "氛围"
    ],
    "moods": [
      "城市夜色",
      "疲惫",
      "辽阔",
      "怀旧"
    ],
    "seasons": [
      "盛夏",
      "夏末"
    ],
    "seasonBlock": [
      "盛夏",
      "夏末"
    ],
    "weather": [
      "闷热",
      "阴",
      "大风"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "有工业废墟和热带失败感，适合写城市疲惫。",
    "shortLine": "一座失败的城市，还在发热。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "hildur-without-sinking",
    "composer": "Hildur Guðnadóttir",
    "composerZh": "希尔迪·古德纳多蒂尔",
    "work": "Without Sinking",
    "workZh": "Without Sinking",
    "album": "Without Sinking",
    "performer": "Hildur Guðnadóttir",
    "performerZh": "希尔迪·古德纳多蒂尔",
    "labelOrVersion": "Touch 版本可核对",
    "category": [
      "新古典",
      "大提琴",
      "氛围"
    ],
    "moods": [
      "冷",
      "孤独",
      "透明",
      "疲惫"
    ],
    "seasons": [
      "梅雨",
      "夏末"
    ],
    "seasonBlock": [
      "梅雨",
      "夏末"
    ],
    "weather": [
      "阴",
      "小雨",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "大提琴贴着地面走，适合雨夜里不想抬头。",
    "shortLine": "别沉下去，哪怕很慢。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "hildur-joker",
    "composer": "Hildur Guðnadóttir",
    "composerZh": "希尔迪·古德纳多蒂尔",
    "work": "Joker Original Score",
    "workZh": "《小丑》电影配乐",
    "album": "Joker",
    "performer": "Hildur Guðnadóttir",
    "performerZh": "希尔迪·古德纳多蒂尔",
    "labelOrVersion": "WaterTower 版本可核对",
    "category": [
      "电影配乐",
      "新古典"
    ],
    "moods": [
      "暗",
      "压抑",
      "城市夜色",
      "孤独"
    ],
    "seasons": [
      "盛夏"
    ],
    "seasonBlock": [
      "盛夏"
    ],
    "weather": [
      "闷热",
      "暴雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 5,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "城市情绪很重，适合偶尔使用，不宜高频推荐。",
    "shortLine": "大提琴走进楼道，没有回头。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "nils-frahm-felt",
    "composer": "Nils Frahm",
    "composerZh": "尼尔斯·弗拉姆",
    "work": "Felt",
    "workZh": "Felt",
    "album": "Felt",
    "performer": "Nils Frahm",
    "performerZh": "尼尔斯·弗拉姆",
    "labelOrVersion": "Erased Tapes",
    "category": [
      "新古典",
      "钢琴"
    ],
    "moods": [
      "安静",
      "疲惫",
      "旧唱片感",
      "温柔"
    ],
    "seasons": [
      "春末",
      "梅雨"
    ],
    "seasonBlock": [
      "春末",
      "梅雨"
    ],
    "weather": [
      "小雨",
      "阴"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "琴槌和呼吸都被留下，适合半夜不想惊动任何人。",
    "shortLine": "钢琴穿了一件毛毡外套。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "nils-frahm-spaces",
    "composer": "Nils Frahm",
    "composerZh": "尼尔斯·弗拉姆",
    "work": "Spaces",
    "workZh": "Spaces",
    "album": "Spaces",
    "performer": "Nils Frahm",
    "performerZh": "尼尔斯·弗拉姆",
    "labelOrVersion": "Erased Tapes",
    "category": [
      "新古典",
      "电子"
    ],
    "moods": [
      "城市夜色",
      "明亮",
      "疲惫",
      "透明"
    ],
    "seasons": [
      "盛夏",
      "夏末"
    ],
    "seasonBlock": [
      "盛夏",
      "夏末"
    ],
    "weather": [
      "晴",
      "闷热"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "比《Felt》更开阔，适合盛夏夜里把窗户打开一点。",
    "shortLine": "空间不是空，是声音站起来。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "olafur-island-songs",
    "composer": "Ólafur Arnalds",
    "composerZh": "奥拉维尔·阿纳尔德斯",
    "work": "Island Songs",
    "workZh": "岛歌",
    "album": "Island Songs",
    "performer": "Ólafur Arnalds",
    "performerZh": "奥拉维尔·阿纳尔德斯",
    "labelOrVersion": "Mercury KX 版本可核对",
    "category": [
      "新古典",
      "氛围"
    ],
    "moods": [
      "温柔",
      "透明",
      "孤独",
      "明亮"
    ],
    "seasons": [
      "春末",
      "夏末"
    ],
    "seasonBlock": [
      "春末",
      "夏末"
    ],
    "weather": [
      "晴",
      "阴",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 4,
    "reason": "像暑气里出现一小块北方空气。",
    "shortLine": "岛在远处，声音先到了。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "olafur-re-member",
    "composer": "Ólafur Arnalds",
    "composerZh": "奥拉维尔·阿纳尔德斯",
    "work": "re:member",
    "workZh": "re:member",
    "album": "re:member",
    "performer": "Ólafur Arnalds",
    "performerZh": "奥拉维尔·阿纳尔德斯",
    "labelOrVersion": "Mercury KX",
    "category": [
      "新古典",
      "电子"
    ],
    "moods": [
      "明亮",
      "温柔",
      "透明",
      "城市夜色"
    ],
    "seasons": [
      "夏末"
    ],
    "seasonBlock": [
      "夏末"
    ],
    "weather": [
      "晴",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "适合八月底，城市还是热，心已经想往秋天走。",
    "shortLine": "记忆开始降温。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "hammock-mysterium",
    "composer": "Hammock",
    "composerZh": "Hammock",
    "work": "Mysterium",
    "workZh": "Mysterium",
    "album": "Mysterium",
    "performer": "Hammock",
    "performerZh": "Hammock",
    "labelOrVersion": "Hammock Music",
    "category": [
      "氛围",
      "后摇",
      "新古典"
    ],
    "moods": [
      "宗教感",
      "悲悯",
      "透明",
      "安静"
    ],
    "seasons": [
      "梅雨",
      "夏末"
    ],
    "seasonBlock": [
      "梅雨",
      "夏末"
    ],
    "weather": [
      "阴",
      "小雨",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "适合写失去、祷告和安静，但不宜写得过满。",
    "shortLine": "神秘不是谜，是一盏低灯。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "stars-lid-tired-sounds",
    "composer": "Stars of the Lid",
    "composerZh": "Stars of the Lid",
    "work": "The Tired Sounds of Stars of the Lid",
    "workZh": "The Tired Sounds of Stars of the Lid",
    "album": "The Tired Sounds of Stars of the Lid",
    "performer": "Stars of the Lid",
    "performerZh": "Stars of the Lid",
    "labelOrVersion": "Kranky 经典专辑",
    "category": [
      "氛围",
      "无人声"
    ],
    "moods": [
      "疲惫",
      "透明",
      "安静",
      "孤独"
    ],
    "seasons": [
      "盛夏",
      "夏末"
    ],
    "seasonBlock": [
      "盛夏",
      "夏末"
    ],
    "weather": [
      "闷热",
      "阴",
      "小雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "适合一周最累的晚上，声音像慢慢退掉的热。",
    "shortLine": "星星也会疲惫。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "brian-eno-airports",
    "composer": "Brian Eno",
    "composerZh": "布莱恩·伊诺",
    "work": "Ambient 1: Music for Airports",
    "workZh": "机场音乐",
    "album": "Ambient 1: Music for Airports",
    "performer": "Brian Eno",
    "performerZh": "布莱恩·伊诺",
    "labelOrVersion": "EG/Polydor 经典专辑",
    "category": [
      "氛围",
      "电子"
    ],
    "moods": [
      "透明",
      "安静",
      "城市夜色",
      "疲惫"
    ],
    "seasons": [
      "盛夏"
    ],
    "seasonBlock": [
      "盛夏"
    ],
    "weather": [
      "闷热",
      "晴",
      "阴"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "城市和空调夜的好牌。它不是背景音乐，是等待本身。",
    "shortLine": "机场不飞，只呼吸。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "mahler1-walter",
    "composer": "Gustav Mahler",
    "composerZh": "马勒",
    "work": "Symphony No.1",
    "workZh": "第一交响曲",
    "album": "Mahler: Symphony No.1",
    "performer": "Bruno Walter / Columbia Symphony Orchestra",
    "performerZh": "瓦尔特 / 哥伦比亚交响乐团",
    "labelOrVersion": "Sony 经典录音",
    "category": [
      "交响乐",
      "浪漫主义"
    ],
    "moods": [
      "明亮",
      "怀旧",
      "夏天",
      "想振作"
    ],
    "seasons": [
      "春末",
      "盛夏"
    ],
    "seasonBlock": [
      "春末",
      "盛夏"
    ],
    "weather": [
      "晴",
      "大风"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 5,
    "zuoyeFit": 4,
    "reason": "夏天刚开始时听马一，有一种人还愿意重新出发的错觉。",
    "shortLine": "巨人醒来，城市还没热透。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "mahler2-bernstein",
    "composer": "Gustav Mahler",
    "composerZh": "马勒",
    "work": "Symphony No.2 Resurrection",
    "workZh": "第二交响曲“复活”",
    "album": "Mahler: Symphony No.2",
    "performer": "Leonard Bernstein / New York Philharmonic",
    "performerZh": "伯恩斯坦 / 纽约爱乐",
    "labelOrVersion": "DG 经典录音",
    "category": [
      "交响乐",
      "声乐"
    ],
    "moods": [
      "宗教感",
      "明亮",
      "悲悯",
      "想振作"
    ],
    "seasons": [
      "盛夏",
      "夏末"
    ],
    "seasonBlock": [
      "盛夏",
      "夏末"
    ],
    "weather": [
      "暴雨",
      "台风",
      "晴"
    ],
    "festivals": [
      "复活节"
    ],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 5,
    "zuoyeFit": 5,
    "reason": "适合一场暴雨之后。真正动人的是人还想站起来。",
    "shortLine": "复活不是喊口号，是从泥里起身。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "mahler3-abbado",
    "composer": "Gustav Mahler",
    "composerZh": "马勒",
    "work": "Symphony No.3",
    "workZh": "第三交响曲",
    "album": "Mahler: Symphony No.3",
    "performer": "Claudio Abbado / Berlin Philharmonic",
    "performerZh": "阿巴多 / 柏林爱乐",
    "labelOrVersion": "DG 经典录音",
    "category": [
      "交响乐"
    ],
    "moods": [
      "盛夏",
      "辽阔",
      "明亮",
      "自然"
    ],
    "seasons": [
      "盛夏"
    ],
    "seasonBlock": [
      "盛夏"
    ],
    "weather": [
      "晴",
      "闷热",
      "大风"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 5,
    "zuoyeFit": 4,
    "reason": "盛夏万物过度生长，连音乐也像植物和动物一起发热。",
    "shortLine": "夏天把整个宇宙吹大。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "mahler5-bernstein-vienna",
    "composer": "Gustav Mahler",
    "composerZh": "马勒",
    "work": "Symphony No.5",
    "workZh": "第五交响曲",
    "album": "Mahler: Symphony No.5",
    "performer": "Leonard Bernstein / Vienna Philharmonic",
    "performerZh": "伯恩斯坦 / 维也纳爱乐",
    "labelOrVersion": "DG 经典录音",
    "category": [
      "交响乐"
    ],
    "moods": [
      "城市夜色",
      "明亮",
      "疲惫",
      "想振作"
    ],
    "seasons": [
      "盛夏",
      "夏末"
    ],
    "seasonBlock": [
      "盛夏",
      "夏末"
    ],
    "weather": [
      "晴",
      "闷热",
      "雷雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 5,
    "zuoyeFit": 5,
    "reason": "有城市感，也有疲惫后的华丽，适合热夜里的一点戏剧性。",
    "shortLine": "小号吹开一条热夜的路。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "mahler6-barbirolli",
    "composer": "Gustav Mahler",
    "composerZh": "马勒",
    "work": "Symphony No.6",
    "workZh": "第六交响曲“悲剧”",
    "album": "Mahler: Symphony No.6",
    "performer": "John Barbirolli / New Philharmonia Orchestra",
    "performerZh": "巴比罗利 / 新爱乐乐团",
    "labelOrVersion": "EMI/Warner 经典录音",
    "category": [
      "交响乐"
    ],
    "moods": [
      "暗",
      "压抑",
      "台风",
      "疲惫"
    ],
    "seasons": [
      "盛夏"
    ],
    "seasonBlock": [
      "盛夏"
    ],
    "weather": [
      "暴雨",
      "台风",
      "闷热"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 5,
    "xiaohongshuPotential": 5,
    "zuoyeFit": 5,
    "reason": "台风天可以听。锤击像热夜里命运把门关上。",
    "shortLine": "风来之前，锤子先落下。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "mahler9-walter",
    "composer": "Gustav Mahler",
    "composerZh": "马勒",
    "work": "Symphony No.9",
    "workZh": "第九交响曲",
    "album": "Mahler: Symphony No.9",
    "performer": "Bruno Walter / Columbia Symphony Orchestra",
    "performerZh": "瓦尔特 / 哥伦比亚交响乐团",
    "labelOrVersion": "Sony 经典录音",
    "category": [
      "交响乐",
      "晚期风格"
    ],
    "moods": [
      "夏末",
      "疲惫",
      "怀旧",
      "晚期风格"
    ],
    "seasons": [
      "夏末"
    ],
    "seasonBlock": [
      "夏末"
    ],
    "weather": [
      "降温",
      "阴",
      "小雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 5,
    "zuoyeFit": 5,
    "reason": "八月底听它最好。夏天没有结束，只是开始学会告别。",
    "shortLine": "夏天退场时，马勒还在挥手。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "mahler9-bernstein-berlin",
    "composer": "Gustav Mahler",
    "composerZh": "马勒",
    "work": "Symphony No.9",
    "workZh": "第九交响曲",
    "album": "Mahler: Symphony No.9",
    "performer": "Leonard Bernstein / Berlin Philharmonic",
    "performerZh": "伯恩斯坦 / 柏林爱乐",
    "labelOrVersion": "DG 经典录音",
    "category": [
      "交响乐",
      "晚期风格"
    ],
    "moods": [
      "暗",
      "怀旧",
      "晚期风格",
      "疲惫"
    ],
    "seasons": [
      "夏末"
    ],
    "seasonBlock": [
      "夏末"
    ],
    "weather": [
      "阴",
      "降温",
      "暴雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 5,
    "zuoyeFit": 5,
    "reason": "更浓烈也更痛，适合夏末某个不想轻易过去的夜晚。",
    "shortLine": "告别被拉长，直到天快亮。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "bruckner7-jochum",
    "composer": "Anton Bruckner",
    "composerZh": "布鲁克纳",
    "work": "Symphony No.7",
    "workZh": "第七交响曲",
    "album": "Bruckner: Symphony No.7",
    "performer": "Eugen Jochum",
    "performerZh": "约胡姆",
    "labelOrVersion": "DG/EMI 版本可核对",
    "category": [
      "交响乐",
      "宗教感"
    ],
    "moods": [
      "宗教感",
      "辽阔",
      "明亮",
      "安静"
    ],
    "seasons": [
      "夏末"
    ],
    "seasonBlock": [
      "夏末"
    ],
    "weather": [
      "晴",
      "降温",
      "阴"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "像热夜里突然出现一座山，适合八月底需要空间的时候。",
    "shortLine": "城市很低，铜管很高。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "bruckner8-celibidache",
    "composer": "Anton Bruckner",
    "composerZh": "布鲁克纳",
    "work": "Symphony No.8",
    "workZh": "第八交响曲",
    "album": "Bruckner: Symphony No.8",
    "performer": "Sergiu Celibidache / Munich Philharmonic",
    "performerZh": "切利比达克 / 慕尼黑爱乐",
    "labelOrVersion": "EMI/Warner 经典录音",
    "category": [
      "交响乐",
      "宗教感"
    ],
    "moods": [
      "宗教感",
      "沉重",
      "辽阔",
      "深夜"
    ],
    "seasons": [
      "盛夏",
      "夏末"
    ],
    "seasonBlock": [
      "盛夏",
      "夏末"
    ],
    "weather": [
      "暴雨",
      "台风",
      "阴"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "适合低气压极重的夜，像一座教堂慢慢压过来。",
    "shortLine": "夜晚有重量，也有穹顶。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "shostakovich5-bernstein",
    "composer": "Dmitri Shostakovich",
    "composerZh": "肖斯塔科维奇",
    "work": "Symphony No.5",
    "workZh": "第五交响曲",
    "album": "Shostakovich: Symphony No.5",
    "performer": "Leonard Bernstein / New York Philharmonic",
    "performerZh": "伯恩斯坦 / 纽约爱乐",
    "labelOrVersion": "Sony 经典录音",
    "category": [
      "交响乐",
      "20世纪音乐"
    ],
    "moods": [
      "压抑",
      "想振作",
      "城市夜色",
      "暗"
    ],
    "seasons": [
      "盛夏"
    ],
    "seasonBlock": [
      "盛夏"
    ],
    "weather": [
      "闷热",
      "暴雨",
      "台风"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 5,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "适合社会新闻很吵的一天。胜利听起来并不轻松。",
    "shortLine": "掌声太响时，心里更冷。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "shostakovich8-mravinsky",
    "composer": "Dmitri Shostakovich",
    "composerZh": "肖斯塔科维奇",
    "work": "Symphony No.8",
    "workZh": "第八交响曲",
    "album": "Shostakovich: Symphony No.8",
    "performer": "Yevgeny Mravinsky / Leningrad Philharmonic",
    "performerZh": "穆拉文斯基 / 列宁格勒爱乐",
    "labelOrVersion": "Melodiya/版本可核对",
    "category": [
      "交响乐",
      "20世纪音乐"
    ],
    "moods": [
      "暗",
      "压抑",
      "疲惫",
      "暴雨"
    ],
    "seasons": [
      "盛夏"
    ],
    "seasonBlock": [
      "盛夏"
    ],
    "weather": [
      "暴雨",
      "台风",
      "闷热"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 5,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "非常黑的备用牌，适合暴雨夜和沉重新闻之后。",
    "shortLine": "黑暗没有散场，只换了队形。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "shostakovich-quartet8-borodin",
    "composer": "Dmitri Shostakovich",
    "composerZh": "肖斯塔科维奇",
    "work": "String Quartet No.8",
    "workZh": "第八弦乐四重奏",
    "album": "Shostakovich: String Quartet No.8",
    "performer": "Borodin Quartet",
    "performerZh": "鲍罗丁四重奏团",
    "labelOrVersion": "Melodiya/EMI 经典录音",
    "category": [
      "室内乐",
      "20世纪音乐"
    ],
    "moods": [
      "暗",
      "压抑",
      "旧唱片感",
      "孤独"
    ],
    "seasons": [
      "梅雨",
      "盛夏"
    ],
    "seasonBlock": [
      "梅雨",
      "盛夏"
    ],
    "weather": [
      "阴",
      "小雨",
      "暴雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 5,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "小编制却很重，像潮湿楼道里一盏灯始终不亮。",
    "shortLine": "四把弦乐，在暗处签名。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "shostakovich-trio2",
    "composer": "Dmitri Shostakovich",
    "composerZh": "肖斯塔科维奇",
    "work": "Piano Trio No.2",
    "workZh": "第二钢琴三重奏",
    "album": "Shostakovich: Piano Trio No.2",
    "performer": "Beaux Arts Trio / 或版本可补充",
    "performerZh": "美艺三重奏等",
    "labelOrVersion": "版本可由用户补充",
    "category": [
      "室内乐",
      "20世纪音乐"
    ],
    "moods": [
      "暗",
      "讽刺",
      "压抑",
      "神秘"
    ],
    "seasons": [
      "梅雨",
      "盛夏"
    ],
    "seasonBlock": [
      "梅雨",
      "盛夏"
    ],
    "weather": [
      "阴",
      "暴雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 5,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "它的讽刺像冷汗，适合写不安。",
    "shortLine": "笑声在弦上结冰。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "stravinsky-rite-bernstein",
    "composer": "Igor Stravinsky",
    "composerZh": "斯特拉文斯基",
    "work": "The Rite of Spring",
    "workZh": "春之祭",
    "album": "Stravinsky: The Rite of Spring",
    "performer": "Leonard Bernstein / New York Philharmonic",
    "performerZh": "伯恩斯坦 / 纽约爱乐",
    "labelOrVersion": "Sony 经典录音",
    "category": [
      "管弦乐",
      "现代音乐"
    ],
    "moods": [
      "暴烈",
      "闷热",
      "原始",
      "台风"
    ],
    "seasons": [
      "盛夏"
    ],
    "seasonBlock": [
      "盛夏"
    ],
    "weather": [
      "闷热",
      "暴雨",
      "台风"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 5,
    "xiaohongshuPotential": 3,
    "zuoyeFit": 4,
    "reason": "台风前的闷热可以听，身体比理性先明白它。",
    "shortLine": "热到最后，春天也会暴动。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "bartok-concerto-reiner",
    "composer": "Béla Bartók",
    "composerZh": "巴托克",
    "work": "Concerto for Orchestra",
    "workZh": "乐队协奏曲",
    "album": "Bartók: Concerto for Orchestra",
    "performer": "Fritz Reiner / Chicago Symphony Orchestra",
    "performerZh": "莱纳 / 芝加哥交响乐团",
    "labelOrVersion": "RCA Living Stereo 经典录音",
    "category": [
      "管弦乐",
      "20世纪音乐"
    ],
    "moods": [
      "锋利",
      "神秘",
      "想振作",
      "城市夜色"
    ],
    "seasons": [
      "盛夏"
    ],
    "seasonBlock": [
      "盛夏"
    ],
    "weather": [
      "晴",
      "大风",
      "雷雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "热夜里需要一点清醒和锋利，不甜也不拖泥带水。",
    "shortLine": "热夜需要一把冷刀。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "prokofiev-pc3-argerich",
    "composer": "Sergei Prokofiev",
    "composerZh": "普罗科菲耶夫",
    "work": "Piano Concerto No.3",
    "workZh": "第三钢琴协奏曲",
    "album": "Prokofiev: Piano Concerto No.3",
    "performer": "Martha Argerich / Claudio Abbado",
    "performerZh": "阿格里奇 / 阿巴多",
    "labelOrVersion": "DG 经典录音",
    "category": [
      "协奏曲",
      "20世纪音乐"
    ],
    "moods": [
      "明亮",
      "锋利",
      "想振作",
      "盛夏"
    ],
    "seasons": [
      "盛夏"
    ],
    "seasonBlock": [
      "盛夏"
    ],
    "weather": [
      "晴",
      "雷雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 4,
    "reason": "像热夜里突然喝到一口冰汽水，但里面有刀片。",
    "shortLine": "钢琴把夏天弹出火星。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "ravel-la-valse-ansermet",
    "composer": "Maurice Ravel",
    "composerZh": "拉威尔",
    "work": "La Valse",
    "workZh": "圆舞曲",
    "album": "Ravel: La Valse",
    "performer": "Ernest Ansermet / Suisse Romande Orchestra",
    "performerZh": "安塞美 / 瑞士罗曼德管弦乐团",
    "labelOrVersion": "Decca 经典录音",
    "category": [
      "管弦乐",
      "法国音乐"
    ],
    "moods": [
      "华丽",
      "危险",
      "城市夜色",
      "暗"
    ],
    "seasons": [
      "盛夏",
      "夏末"
    ],
    "seasonBlock": [
      "盛夏",
      "夏末"
    ],
    "weather": [
      "闷热",
      "雷雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "表面是舞会，里面是坍塌，适合写华丽和不安。",
    "shortLine": "舞会转到最后，只剩裂缝。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "sibelius5-karajan",
    "composer": "Jean Sibelius",
    "composerZh": "西贝柳斯",
    "work": "Symphony No.5",
    "workZh": "第五交响曲",
    "album": "Sibelius: Symphony No.5",
    "performer": "Herbert von Karajan / Berlin Philharmonic",
    "performerZh": "卡拉扬 / 柏林爱乐",
    "labelOrVersion": "DG 经典录音",
    "category": [
      "交响乐",
      "北欧"
    ],
    "moods": [
      "辽阔",
      "明亮",
      "想振作",
      "夏末"
    ],
    "seasons": [
      "夏末"
    ],
    "seasonBlock": [
      "夏末"
    ],
    "weather": [
      "晴",
      "大风",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 4,
    "reason": "八月底听，会像从闷热里看到一群天鹅远远飞过。",
    "shortLine": "暑气之外，有翅膀。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "sibelius7-karajan",
    "composer": "Jean Sibelius",
    "composerZh": "西贝柳斯",
    "work": "Symphony No.7",
    "workZh": "第七交响曲",
    "album": "Sibelius: Symphony No.7",
    "performer": "Herbert von Karajan / Berlin Philharmonic",
    "performerZh": "卡拉扬 / 柏林爱乐",
    "labelOrVersion": "DG 经典录音",
    "category": [
      "交响乐",
      "北欧",
      "晚期风格"
    ],
    "moods": [
      "辽阔",
      "冷",
      "克制",
      "夏末"
    ],
    "seasons": [
      "夏末"
    ],
    "seasonBlock": [
      "夏末"
    ],
    "weather": [
      "阴",
      "降温",
      "大风"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 4,
    "reason": "一整部交响曲像一口气，适合夏天快结束时听人的收束。",
    "shortLine": "一口气，把夏天吹远。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "grieg-lyric-gilels",
    "composer": "Edvard Grieg",
    "composerZh": "格里格",
    "work": "Lyric Pieces",
    "workZh": "抒情小品",
    "album": "Grieg: Lyric Pieces",
    "performer": "Emil Gilels",
    "performerZh": "吉列尔斯",
    "labelOrVersion": "DG 经典录音",
    "category": [
      "钢琴独奏",
      "北欧"
    ],
    "moods": [
      "温柔",
      "怀旧",
      "透明",
      "安静"
    ],
    "seasons": [
      "春末",
      "夏末"
    ],
    "seasonBlock": [
      "春末",
      "夏末"
    ],
    "weather": [
      "晴",
      "阴",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 4,
    "reason": "很适合轻一点的夜晚，像夏末桌上的一杯凉水。",
    "shortLine": "小曲子，也能降温。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "brahms-intermezzi-lupu",
    "composer": "Johannes Brahms",
    "composerZh": "勃拉姆斯",
    "work": "Late Piano Pieces",
    "workZh": "晚期钢琴小品",
    "album": "Brahms: Late Piano Pieces",
    "performer": "Radu Lupu",
    "performerZh": "拉杜·鲁普",
    "labelOrVersion": "Decca 经典录音",
    "category": [
      "钢琴独奏",
      "晚期风格"
    ],
    "moods": [
      "温柔",
      "疲惫",
      "晚期风格",
      "怀旧"
    ],
    "seasons": [
      "夏末"
    ],
    "seasonBlock": [
      "夏末"
    ],
    "weather": [
      "阴",
      "降温",
      "小雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "夏末听勃拉姆斯晚期，像把话说轻，因为说重也没用。",
    "shortLine": "晚风里，钢琴不再争辩。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "brahms-clarinet-quintet-leister",
    "composer": "Johannes Brahms",
    "composerZh": "勃拉姆斯",
    "work": "Clarinet Quintet",
    "workZh": "单簧管五重奏",
    "album": "Brahms: Clarinet Quintet",
    "performer": "Karl Leister / Amadeus Quartet",
    "performerZh": "莱斯特 / 阿玛迪乌斯四重奏团",
    "labelOrVersion": "DG 经典录音",
    "category": [
      "室内乐",
      "晚期风格"
    ],
    "moods": [
      "夏末",
      "怀旧",
      "温柔",
      "疲惫"
    ],
    "seasons": [
      "夏末"
    ],
    "seasonBlock": [
      "夏末"
    ],
    "weather": [
      "降温",
      "阴",
      "小雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "八月底的好牌。单簧管像人到中年后才学会的温柔。",
    "shortLine": "夏天老了，单簧管知道。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "beethoven-op109-kempff",
    "composer": "Ludwig van Beethoven",
    "composerZh": "贝多芬",
    "work": "Piano Sonata No.30 Op.109",
    "workZh": "第30号钢琴奏鸣曲 Op.109",
    "album": "Beethoven: Late Piano Sonatas",
    "performer": "Wilhelm Kempff",
    "performerZh": "肯普夫",
    "labelOrVersion": "DG 经典录音",
    "category": [
      "钢琴独奏",
      "晚期风格"
    ],
    "moods": [
      "透明",
      "晚期风格",
      "祷告",
      "温柔"
    ],
    "seasons": [
      "夏末"
    ],
    "seasonBlock": [
      "夏末"
    ],
    "weather": [
      "阴",
      "降温",
      "小雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "适合夏末从躁动转向沉静的夜。",
    "shortLine": "门没有关，声音先安静。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "beethoven-op110-gilels",
    "composer": "Ludwig van Beethoven",
    "composerZh": "贝多芬",
    "work": "Piano Sonata No.31 Op.110",
    "workZh": "第31号钢琴奏鸣曲 Op.110",
    "album": "Beethoven: Piano Sonata Op.110",
    "performer": "Emil Gilels",
    "performerZh": "吉列尔斯",
    "labelOrVersion": "DG 经典录音",
    "category": [
      "钢琴独奏",
      "晚期风格"
    ],
    "moods": [
      "祷告",
      "悲悯",
      "晚期风格",
      "透明"
    ],
    "seasons": [
      "夏末"
    ],
    "seasonBlock": [
      "夏末"
    ],
    "weather": [
      "阴",
      "降温",
      "小雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "适合人累到想恢复一点尊严的夜晚。赋格像重新站起来。",
    "shortLine": "跌倒以后，钢琴自己扶自己。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "beethoven-op111-kempff",
    "composer": "Ludwig van Beethoven",
    "composerZh": "贝多芬",
    "work": "Piano Sonata No.32 Op.111",
    "workZh": "第32号钢琴奏鸣曲 Op.111",
    "album": "Beethoven: Late Piano Sonatas",
    "performer": "Wilhelm Kempff",
    "performerZh": "肯普夫",
    "labelOrVersion": "DG 经典录音",
    "category": [
      "钢琴独奏",
      "晚期风格"
    ],
    "moods": [
      "冷",
      "透明",
      "晚期风格",
      "祷告"
    ],
    "seasons": [
      "夏末",
      "深秋"
    ],
    "seasonBlock": [
      "夏末",
      "深秋"
    ],
    "weather": [
      "阴",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "八月底可以提前听它，把夏天压成一枚硬币。",
    "shortLine": "最后一首奏鸣曲，把夜晚放轻。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "schubert-d960-richter",
    "composer": "Franz Schubert",
    "composerZh": "舒伯特",
    "work": "Piano Sonata D.960",
    "workZh": "降B大调钢琴奏鸣曲 D.960",
    "album": "Schubert: Piano Sonata D.960",
    "performer": "Sviatoslav Richter",
    "performerZh": "里赫特",
    "labelOrVersion": "Melodiya/版本可核对",
    "category": [
      "钢琴独奏",
      "晚期风格"
    ],
    "moods": [
      "疲惫",
      "晚期风格",
      "怀旧",
      "安静"
    ],
    "seasons": [
      "夏末"
    ],
    "seasonBlock": [
      "夏末"
    ],
    "weather": [
      "阴",
      "小雨",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 5,
    "zuoyeFit": 5,
    "reason": "像一个人走得很慢，因为他知道路不剩很多。",
    "shortLine": "慢，不是拖延，是告别的礼貌。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "schubert-d959-brendel",
    "composer": "Franz Schubert",
    "composerZh": "舒伯特",
    "work": "Piano Sonata D.959",
    "workZh": "A大调钢琴奏鸣曲 D.959",
    "album": "Schubert: Piano Sonata D.959",
    "performer": "Alfred Brendel",
    "performerZh": "布伦德尔",
    "labelOrVersion": "Philips 经典录音",
    "category": [
      "钢琴独奏",
      "晚期风格"
    ],
    "moods": [
      "温柔",
      "疲惫",
      "晚期风格",
      "怀旧"
    ],
    "seasons": [
      "夏末"
    ],
    "seasonBlock": [
      "夏末"
    ],
    "weather": [
      "阴",
      "降温",
      "小雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "比 D.960 更有人间烟火，适合暑气退得不干净的夜。",
    "shortLine": "舒伯特把旧夏天又翻了一页。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "schubert-winterreise-fdd-moore",
    "composer": "Franz Schubert",
    "composerZh": "舒伯特",
    "work": "Winterreise D.911",
    "workZh": "冬之旅",
    "album": "Schubert: Winterreise",
    "performer": "Dietrich Fischer-Dieskau / Gerald Moore",
    "performerZh": "菲舍尔-迪斯考 / 杰拉尔德·摩尔",
    "labelOrVersion": "EMI/Warner 经典录音",
    "category": [
      "声乐",
      "艺术歌曲"
    ],
    "moods": [
      "孤独",
      "冷",
      "怀旧",
      "晚期风格"
    ],
    "seasons": [
      "夏末",
      "冬天"
    ],
    "seasonBlock": [
      "夏末",
      "冬天"
    ],
    "weather": [
      "降温",
      "阴"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "夏末听《冬之旅》有点反季节，却像空调房里提前抵达冬天。",
    "shortLine": "人在夏天，也能走进冬天。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "liszt-harmonies-religieuses",
    "composer": "Franz Liszt",
    "composerZh": "李斯特",
    "work": "Harmonies poétiques et religieuses",
    "workZh": "诗与宗教的和谐",
    "album": "Liszt: Harmonies poétiques et religieuses",
    "performer": "Zoltán Kocsis / Leslie Howard 等",
    "performerZh": "科奇什 / 霍华德等",
    "labelOrVersion": "版本可由用户补充",
    "category": [
      "钢琴独奏",
      "宗教感",
      "晚期风格"
    ],
    "moods": [
      "宗教感",
      "祷告",
      "暗",
      "晚期风格"
    ],
    "seasons": [
      "梅雨",
      "夏末"
    ],
    "seasonBlock": [
      "梅雨",
      "夏末"
    ],
    "weather": [
      "阴",
      "小雨",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "李斯特晚期不甜，像一个绚烂的人开始学会收光。",
    "shortLine": "火焰退后，祷告出现。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "liszt-nuages-gris",
    "composer": "Franz Liszt",
    "composerZh": "李斯特",
    "work": "Nuages gris",
    "workZh": "灰云",
    "album": "Liszt: Late Piano Works",
    "performer": "Alfred Brendel / Leslie Howard 等",
    "performerZh": "布伦德尔 / 霍华德等",
    "labelOrVersion": "版本可由用户补充",
    "category": [
      "钢琴独奏",
      "晚期风格"
    ],
    "moods": [
      "暗",
      "冷",
      "晚期风格",
      "克制"
    ],
    "seasons": [
      "梅雨",
      "夏末"
    ],
    "seasonBlock": [
      "梅雨",
      "夏末"
    ],
    "weather": [
      "阴",
      "雾",
      "小雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "短到像一块天气，适合梅雨天做一条很冷的小红书。",
    "shortLine": "灰云不是天色，是晚年。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "liszt-bagatelle-sans-tonalite",
    "composer": "Franz Liszt",
    "composerZh": "李斯特",
    "work": "Bagatelle sans tonalité",
    "workZh": "无调性小品",
    "album": "Liszt: Late Piano Works",
    "performer": "Leslie Howard / Alfred Brendel 等",
    "performerZh": "霍华德 / 布伦德尔等",
    "labelOrVersion": "版本可由用户补充",
    "category": [
      "钢琴独奏",
      "晚期风格",
      "现代前夜"
    ],
    "moods": [
      "神秘",
      "暗",
      "冷",
      "晚期风格"
    ],
    "seasons": [
      "夏末"
    ],
    "seasonBlock": [
      "夏末"
    ],
    "weather": [
      "阴",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "适合写李斯特如何从炫技走到幽灵。",
    "shortLine": "调性走失，老人醒着。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "mozart-pc23-curzon",
    "composer": "Wolfgang Amadeus Mozart",
    "composerZh": "莫扎特",
    "work": "Piano Concerto No.23 K.488",
    "workZh": "第23号钢琴协奏曲 K.488",
    "album": "Mozart: Piano Concerto No.23",
    "performer": "Clifford Curzon / Benjamin Britten",
    "performerZh": "克利福德·柯曾 / 布里顿",
    "labelOrVersion": "Decca 经典录音",
    "category": [
      "协奏曲",
      "古典主义"
    ],
    "moods": [
      "温柔",
      "透明",
      "明亮",
      "安静"
    ],
    "seasons": [
      "春末",
      "夏末"
    ],
    "seasonBlock": [
      "春末",
      "夏末"
    ],
    "weather": [
      "晴",
      "阴",
      "小雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 4,
    "reason": "适合不想太沉重的夜，温柔比安慰更高级。",
    "shortLine": "明亮也可以很小声。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "mozart-requiem-bohm",
    "composer": "Wolfgang Amadeus Mozart",
    "composerZh": "莫扎特",
    "work": "Requiem K.626",
    "workZh": "安魂曲 K.626",
    "album": "Mozart: Requiem",
    "performer": "Karl Böhm / Vienna Philharmonic",
    "performerZh": "伯姆 / 维也纳爱乐",
    "labelOrVersion": "DG 经典录音",
    "category": [
      "宗教音乐",
      "合唱"
    ],
    "moods": [
      "宗教感",
      "悲悯",
      "暗",
      "戏剧"
    ],
    "seasons": [
      "梅雨",
      "夏末"
    ],
    "seasonBlock": [
      "梅雨",
      "夏末"
    ],
    "weather": [
      "阴",
      "暴雨",
      "降温"
    ],
    "festivals": [
      "清明"
    ],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "比福雷更戏剧，适合雨夜和清明类主题。",
    "shortLine": "安魂曲里，也有人的体温。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "haydn-seven-last-words",
    "composer": "Joseph Haydn",
    "composerZh": "海顿",
    "work": "The Seven Last Words of Christ",
    "workZh": "十架七言",
    "album": "Haydn: The Seven Last Words",
    "performer": "String Quartet Version, version may vary",
    "performerZh": "弦乐四重奏版，版本可补充",
    "labelOrVersion": "版本可由用户补充",
    "category": [
      "室内乐",
      "宗教音乐"
    ],
    "moods": [
      "宗教感",
      "克制",
      "悲悯",
      "安静"
    ],
    "seasons": [
      "梅雨",
      "夏末"
    ],
    "seasonBlock": [
      "梅雨",
      "夏末"
    ],
    "weather": [
      "阴",
      "小雨",
      "降温"
    ],
    "festivals": [
      "受难周"
    ],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "克制到几乎没有表情，适合安静而不煽情的宗教主题夜。",
    "shortLine": "七句话，把夜晚说轻。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "tchaikovsky-serenade-strings",
    "composer": "Pyotr Ilyich Tchaikovsky",
    "composerZh": "柴可夫斯基",
    "work": "Serenade for Strings",
    "workZh": "弦乐小夜曲",
    "album": "Tchaikovsky: Serenade for Strings",
    "performer": "Herbert von Karajan / Berlin Philharmonic",
    "performerZh": "卡拉扬 / 柏林爱乐",
    "labelOrVersion": "DG 经典录音",
    "category": [
      "弦乐",
      "浪漫主义"
    ],
    "moods": [
      "明亮",
      "温柔",
      "怀旧",
      "小红书友好"
    ],
    "seasons": [
      "春末",
      "夏末"
    ],
    "seasonBlock": [
      "春末",
      "夏末"
    ],
    "weather": [
      "晴",
      "阴",
      "降温"
    ],
    "festivals": [
      "七夕"
    ],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 4,
    "reason": "适合轻松传播，但要避免写成咖啡馆背景音乐。",
    "shortLine": "弦乐把夏天修得体面。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "dvorak-new-world-karajan",
    "composer": "Antonín Dvořák",
    "composerZh": "德沃夏克",
    "work": "Symphony No.9 From the New World",
    "workZh": "第九交响曲“自新大陆”",
    "album": "Dvořák: Symphony No.9",
    "performer": "Herbert von Karajan / Berlin Philharmonic",
    "performerZh": "卡拉扬 / 柏林爱乐",
    "labelOrVersion": "DG 经典录音",
    "category": [
      "交响乐",
      "入门"
    ],
    "moods": [
      "怀旧",
      "辽阔",
      "想逃离",
      "明亮"
    ],
    "seasons": [
      "盛夏",
      "夏末"
    ],
    "seasonBlock": [
      "盛夏",
      "夏末"
    ],
    "weather": [
      "晴",
      "大风",
      "降温"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 1,
    "xiaohongshuPotential": 5,
    "zuoyeFit": 4,
    "reason": "适合暑假、远方和孩子也能听懂的主题。",
    "shortLine": "远方很老，乡愁很新。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "saint-saens-organ-munch",
    "composer": "Camille Saint-Saëns",
    "composerZh": "圣-桑",
    "work": "Symphony No.3 Organ",
    "workZh": "第三交响曲“管风琴”",
    "album": "Saint-Saëns: Symphony No.3",
    "performer": "Charles Munch / Boston Symphony Orchestra",
    "performerZh": "明希 / 波士顿交响乐团",
    "labelOrVersion": "RCA Living Stereo 经典录音",
    "category": [
      "交响乐",
      "法国音乐"
    ],
    "moods": [
      "明亮",
      "宗教感",
      "想振作",
      "华丽"
    ],
    "seasons": [
      "盛夏"
    ],
    "seasonBlock": [
      "盛夏"
    ],
    "weather": [
      "晴",
      "雷雨"
    ],
    "festivals": [],
    "timeOfDay": [
      "夜晚",
      "深夜"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "有传播性，也有管风琴的体面，适合一周里需要提亮的一天。",
    "shortLine": "管风琴把热夜吹出光。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "saint-saens-carnival",
    "composer": "Camille Saint-Saëns",
    "composerZh": "圣-桑",
    "work": "The Carnival of the Animals",
    "workZh": "动物狂欢节",
    "album": "Saint-Saëns: Carnival of the Animals",
    "performer": "Martha Argerich / friends 等",
    "performerZh": "阿格里奇等",
    "labelOrVersion": "版本可由用户补充",
    "category": [
      "入门",
      "室内乐"
    ],
    "moods": [
      "明亮",
      "幽默",
      "亲切入门",
      "夏天"
    ],
    "seasons": [
      "盛夏"
    ],
    "seasonBlock": [
      "盛夏"
    ],
    "weather": [
      "晴",
      "闷热"
    ],
    "festivals": [
      "暑假"
    ],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 1,
    "xiaohongshuPotential": 5,
    "zuoyeFit": 4,
    "reason": "适合暑假亲子向，但不太像昨夜核心气质，可作轻口味备用。",
    "shortLine": "动物们也需要放暑假。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "prokofiev-peter-wolf",
    "composer": "Sergei Prokofiev",
    "composerZh": "普罗科菲耶夫",
    "work": "Peter and the Wolf",
    "workZh": "彼得与狼",
    "album": "Peter and the Wolf",
    "performer": "Narrator and orchestra, version may vary",
    "performerZh": "旁白与乐队，版本可补充",
    "labelOrVersion": "版本可由用户补充",
    "category": [
      "亲子",
      "入门",
      "管弦乐"
    ],
    "moods": [
      "亲切入门",
      "暑假",
      "明亮",
      "故事"
    ],
    "seasons": [
      "盛夏"
    ],
    "seasonBlock": [
      "盛夏"
    ],
    "weather": [
      "晴",
      "闷热"
    ],
    "festivals": [
      "暑假"
    ],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 1,
    "xiaohongshuPotential": 5,
    "zuoyeFit": 4,
    "reason": "如果做亲子音乐番外，这张很适合。",
    "shortLine": "暑假里，狼也进了乐队。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "britten-young-person-guide",
    "composer": "Benjamin Britten",
    "composerZh": "布里顿",
    "work": "The Young Person's Guide to the Orchestra",
    "workZh": "青少年管弦乐指南",
    "album": "Britten: Young Person's Guide",
    "performer": "Benjamin Britten / LSO 等",
    "performerZh": "布里顿 / 伦敦交响等",
    "labelOrVersion": "Decca 经典录音",
    "category": [
      "亲子",
      "入门",
      "管弦乐"
    ],
    "moods": [
      "亲切入门",
      "明亮",
      "暑假",
      "秩序"
    ],
    "seasons": [
      "盛夏"
    ],
    "seasonBlock": [
      "盛夏"
    ],
    "weather": [
      "晴",
      "闷热"
    ],
    "festivals": [
      "暑假"
    ],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 1,
    "xiaohongshuPotential": 5,
    "zuoyeFit": 4,
    "reason": "适合暑期亲子向内容，能和七点半爸爸交叉。",
    "shortLine": "乐队也有开学前的自我介绍。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  },
  {
    "id": "bernstein-west-side-dances",
    "composer": "Leonard Bernstein",
    "composerZh": "伯恩斯坦",
    "work": "West Side Story Symphonic Dances",
    "workZh": "西区故事交响舞曲",
    "album": "Bernstein: Symphonic Dances from West Side Story",
    "performer": "Leonard Bernstein / New York Philharmonic",
    "performerZh": "伯恩斯坦 / 纽约爱乐",
    "labelOrVersion": "Sony 经典录音",
    "category": [
      "管弦乐",
      "美国音乐"
    ],
    "moods": [
      "城市夜色",
      "明亮",
      "热",
      "青春"
    ],
    "seasons": [
      "盛夏"
    ],
    "seasonBlock": [
      "盛夏"
    ],
    "weather": [
      "晴",
      "闷热",
      "雷雨"
    ],
    "festivals": [
      "七夕"
    ],
    "timeOfDay": [
      "夜晚"
    ],
    "difficulty": 3,
    "xiaohongshuPotential": 4,
    "zuoyeFit": 5,
    "reason": "热夜和城市感都很强，街头、霓虹、青春都有一点危险。",
    "shortLine": "城市跳舞时，夏天开始发烫。",
    "notes": "第一版数据库：面向2026年5月25日至8月底，上海春末、梅雨、盛夏、夏末使用。版本信息发布前建议核对。",
    "used": false,
    "usedDate": "",
    "postTitle": "",
    "postText300": "",
    "bookText": ""
  }
];

// 兼容某些打包或调试环境
if (typeof window !== "undefined") {
  window.RECORDS = RECORDS;
}
