/* =========================================================
 * 半山有间铺 · 数据层
 * 数据内容：AI 前沿快报（2026年11月12日）
 * 架构规范：
 *   - 卡片 01：今日快讯全景总览列表（6 项完整速览）
 *   - 卡片 02~07：对应列表每一项的深度详述（上下无装饰，纯内容）
 * ========================================================= */

const CONFIG = {
  project: '半山有间铺',
  account: '半山有间铺',
  handle: '@半山掌柜',
  tagline: '半山腰开间铺子，聊聊 AI 和生意',
  theme: 'editorial',
  ratio: 'xhs'
};

/* ---------------- 画布：一套内容，六种比例 ---------------- */
const RATIOS = {
  xhs:         { label: '小红书 / 图文',    w: 390, h: 520, layout: 'portrait', unit: 390, note: '3:4 竖版，封面与内页通用' },
  douyin:      { label: '抖音 / 视频号',    w: 390, h: 520, layout: 'portrait', unit: 390, note: '3:4 竖版图文，与小红书同尺寸' },
  wechatCover: { label: '公众号封面',       w: 705, h: 300, layout: 'wide',     unit: 705, note: '2.35:1 头条封面' },
  wechatBody:  { label: '公众号正文图',     w: 480, h: 480, layout: 'square',   unit: 480, note: '1:1 文中插图' },
  weibo:       { label: '微博 / 即刻配图',  w: 480, h: 360, layout: 'square',   unit: 480, note: '4:3 配图' },
  zhihu:       { label: '知乎 / B站 / PPT', w: 640, h: 360, layout: 'wide',     unit: 640, note: '16:9 横版' }
};

/* ---------------- 卡片内容：纯内容架构（首页放全量列表，后续页面放详情） ---------------- */
const CARDS = [
  /* ---- 卡片 01：首页全景总览列表 ---- */
  {
    no: '01',
    simpleList: true,
    short: '今日快讯总览',
    sections: [
      {
        type: 'overview_list',
        items: [
          {
            num: '01',
            title: '谷歌 DeepMind 发布 AlphaGenome 2 基因大模型',
            desc: '单细胞级别直接解读整个人类 DNA 序列，精准预测突变影响'
          },
          {
            num: '02',
            title: 'Hugging Face 深度拆解 DeepSeek DSH 插件底座',
            desc: 'Cordis 插件系统开源，万物皆可为 Agent 原生插件'
          },
          {
            num: '03',
            title: 'Anthropic 旗舰新版 Claude Fable 5.2 跑分 97.7%',
            desc: '综合硬核基准刷新纪录，端到端自主调度操作系统级任务'
          },
          {
            num: '04',
            title: 'ccch1mneyyy / dsh-Go（手机端侧轻量智能体）',
            desc: 'Go 语言重构 DeepSeek Harness，手机端侧直跑并遥控电脑'
          },
          {
            num: '05',
            title: 'wangzan101 / Mika（Android 原生端侧 Agent）',
            desc: '端侧看懂手机屏幕画面，自主跨 App 操作代办长流程繁琐事务'
          },
          {
            num: '06',
            title: 'QingYunA / answer-me-with-html（生成式 UI）',
            desc: '让 Agent 摆脱纯文本，复杂分析推理自动生成高颜值交互网页'
          }
        ]
      }
    ]
  },

  /* ---- 卡片 02：列表项 01 深度详情 ---- */
  {
    no: '02',
    simpleList: true,
    short: '01·AlphaGenome',
    sections: [
      {
        type: 'item_detail',
        seq: '01 / 06 · 科学智能',
        title: '谷歌 DeepMind 发布 AlphaGenome 2 基因大模型',
        points: [
          {
            tag: '单核苷酸精度',
            text: '在单碱基对精度上直接解读非编码 DNA 序列，精准预测单个变异如何改变不同人体细胞类型中的基因表达。'
          },
          {
            tag: '致病机理破译',
            text: '帮助生命科学家与医学研究者从数以万计的基因组变异中快速锁定潜在致病靶点，加速罕见病机理研究。'
          },
          {
            tag: '科学计算底座',
            text: '继 AlphaFold 成功预测蛋白质结构后，AI 正式进入对人类整套基因组序列功能理解与预测的深水区。'
          }
        ],
        takeaway: '生命科学进入精准计算时代，基因突变致病筛查周期从数月压缩至分钟级。',
        source: 'deepmind.google / 官方发布'
      }
    ]
  },

  /* ---- 卡片 03：列表项 02 深度详情 ---- */
  {
    no: '03',
    simpleList: true,
    short: '02·DeepSeekDSH',
    sections: [
      {
        type: 'item_detail',
        seq: '02 / 06 · 开源生态',
        title: 'Hugging Face 深度拆解 DeepSeek DSH 插件底座',
        points: [
          {
            tag: 'Cordis 插件架构',
            text: '深入剖析了 DSH 运行底座中的 Cordis 插件系统架构，展示插件开发、动态加载与系统交互机制。'
          },
          {
            tag: '万物皆可为插件',
            text: '现场演示将本地 Python/CLI 脚本、桌面自动化与外部工具一键封装为 Agent 工具，直接翻牌调用。'
          },
          {
            tag: '架构控制权反转',
            text: '大模型坐镇中央负责意图规划，确定性代码插件负责精准执行，彻底淘汰脆弱的网页低代码连线。'
          }
        ],
        takeaway: '不要用流程图去框住大模型；写好确定性的插件，把调度权交给智能体。',
        source: 'huggingface.co / 官方拆解'
      }
    ]
  },

  /* ---- 卡片 04：列表项 03 深度详情 ---- */
  {
    no: '04',
    simpleList: true,
    short: '03·Fable5.2',
    sections: [
      {
        type: 'item_detail',
        seq: '03 / 06 · 推理旗舰',
        title: 'Anthropic 旗舰新版 Claude Fable 5.2 跑分 97.7%',
        points: [
          {
            tag: '基准成绩登顶',
            text: '综合硬核技术基准跑分达到 97.7%，在长程复杂物理数学逻辑推导上展现出高阶自主智能。'
          },
          {
            tag: '系统级自主调度',
            text: '具备端到端自主构建、编排并调度操作系统级任务的能力，无需人类预先梳理繁琐的异常分支。'
          },
          {
            tag: 'AGI 讨论升温',
            text: '在长链条推理、自我纠错与工具闭环调用中表现出类人类架构师的深度思考与执行韧性。'
          }
        ],
        takeaway: '大模型推理能力再次跃迁，单模型长程规划能力正在全面接管传统工作流。',
        source: 'anthropic.com / 技术评测'
      }
    ]
  },

  /* ---- 卡片 05：列表项 04 深度详情 ---- */
  {
    no: '05',
    simpleList: true,
    short: '04·dsh-Go',
    sections: [
      {
        type: 'item_detail',
        seq: '04 / 06 · 热门 GitHub',
        title: 'ccch1mneyyy / dsh-Go：手机端侧轻量智能体',
        points: [
          {
            tag: '手机端侧装进口袋',
            text: '基于 Go 语言极致轻量重构 DeepSeek Harness，去除冗余依赖，手机移动端原生直接跑智能体。'
          },
          {
            tag: '双向跨端协同',
            text: '不仅能在手机本地独立执行端侧任务，更支持通过安全通道无缝反向遥控操作桌面电脑执行自动化。'
          },
          {
            tag: '轻量与高可用',
            text: '单二进制极速运行，跨平台资源占用极低，为个人端侧助理提供开箱即用的工程范本。'
          }
        ],
        takeaway: '智能体全面走向轻量化与移动端侧，个人随身 AI 助理正在加速成为现实。',
        source: 'github.com/ccch1mneyyy/dsh-Go'
      }
    ]
  },

  /* ---- 卡片 06：列表项 05 深度详情 ---- */
  {
    no: '06',
    simpleList: true,
    short: '05·MikaAgent',
    sections: [
      {
        type: 'item_detail',
        seq: '05 / 06 · 热门 GitHub',
        title: 'wangzan101 / Mika：Android 原生端侧自动化 Agent',
        points: [
          {
            tag: '实时看懂手机屏幕',
            text: '端侧多模态模型直接看懂 Android 手机屏幕上的应用界面与 UI 意图，无需破坏原有系统接口。'
          },
          {
            tag: '跨应用自主代办',
            text: '自主跨 App、跨移动网页完成复杂连环任务（如商品比价、自动报销打卡、信息检索归档）。'
          },
          {
            tag: '隐私保护零泄露',
            text: '全流程在手机本机完成闭环决策与屏幕点击，不经过云端中转，从根本上解决隐私顾虑。'
          }
        ],
        takeaway: '端侧操作 App 跨越可用性拐点，下一代操作系统交互将由原生 Agent 驱动。',
        source: 'github.com/wangzan101/Mika'
      }
    ]
  },

  /* ---- 卡片 07：列表项 06 深度详情 ---- */
  {
    no: '07',
    simpleList: true,
    short: '06·生成式UI',
    sections: [
      {
        type: 'item_detail',
        seq: '06 / 06 · 热门 GitHub',
        title: 'QingYunA / answer-me-with-html：生成式 UI 技能包',
        points: [
          {
            tag: '告别纯文本吐字',
            text: '让 AI Agent 摆脱枯燥、低信息密度的长串纯文本 Markdown 回复，大幅拓宽人机交互带宽。'
          },
          {
            tag: '单页交互式微应用',
            text: '面对复杂多跳推导、深度分析报告或数据对比时，自动生成开箱即读、图文并茂的单页微网页。'
          },
          {
            tag: '生成式 UI 新趋势',
            text: '智能体的终局交付物不再是一堆字符，而是根据用户当次需求现场合成的交互式界面。'
          }
        ],
        takeaway: '从“对话式 AI”向“生成式界面”演进，人机交互的交付标准正在被重新定义。',
        source: 'github.com/QingYunA/answer-me-with-html'
      }
    ]
  }
];

/* ---------------- 产品与项目清单 ---------------- */
const PRODUCTS = [
  { name: 'AlphaGenome 2', company: 'Google DeepMind', cat: 'AI for Science', track: '基因变异预测与计算生物学', status: '重大研究突破', time: '2026.11.11 发布', to: '预测单核苷酸变异如何改变不同人体细胞表达，加速罕见病与药物研发', src: 'deepmind.google' },
  { name: 'DeepSeek Harness (DSH)', company: 'Hugging Face / DeepSeek', cat: '开源生态', track: 'Agent 插件系统与执行底座', status: '官方深度拆解', time: '2026.11.12 拆解', to: 'Cordis 插件系统架构，支持把本地脚本、桌面自动化一键封装为 Agent 工具', src: 'huggingface.co' },
  { name: 'Claude Fable 5.2', company: 'Anthropic', cat: '旗舰大模型', track: '高阶复杂推理与系统级编排', status: '基准 97.7% 领跑', time: '2026.11.09 震撼发布', to: '具备端到端编排操作系统级任务能力，深度解决长程数学物理难题', src: 'anthropic.com' },
  { name: 'dsh-Go', company: 'ccch1mneyyy', cat: '开源工具', track: '手机端侧轻量智能体', status: 'GitHub 热榜', time: '最新开源', to: 'Go 语言重构 DeepSeek Harness，手机端侧直跑并遥控操作电脑', src: 'github.com' },
  { name: 'Mika', company: 'wangzan101', cat: '安卓智能体', track: 'Android 原生端侧 Agent', status: 'GitHub 趋势精选', time: '最新发布', to: '实时看懂手机屏幕，自主操作各类 App 与移动网页代办日常事务', src: 'github.com' },
  { name: 'answer-me-with-html', company: 'QingYunA', cat: 'Agent 技能', track: '生成式 UI 交互技能包', status: 'GitHub 热门', time: '最新开源', to: '让 AI Agent 摆脱纯文本，复杂推理自动输出开箱即读的高颜值单页 HTML', src: 'github.com' }
];

/* ---------------- 全平台早报文案 ---------------- */
const COPIES = {
  news: {
    label: '📰 客观新闻通稿',
    presets: [
      {
        name: '标准快报客观通报（2026.11.12）',
        text: `【半山 AI 快报】2026 年 11 月 12 日

一、 AI 前沿技术动态
1. 谷歌 DeepMind 正式发布生物科学大模型 AlphaGenome 2。该模型能够在单核苷酸级别精确预测 DNA 变异如何影响不同人体细胞类型中的基因表达，为科学家探究致病机理、发现药物靶点提供全新的计算生物学支持。
信源：https://www.youtube.com/watch?v=uND6iY2qp_c

2. Hugging Face 官方深度拆解 DeepSeek Harness（DSH）开源插件生态。详细剖析了 Cordis 插件架构与执行底层，展示了如何把本地脚本、桌面自动化与外部大模型连接，实现“万物皆是 Agent 插件”的工业级集成。
信源：https://www.youtube.com/watch?v=9F9x3MufdMQ

3. Anthropic 旗舰新版 Claude Fable 5.2 引发行业关注。综合基准跑分达到 97.7%，不仅具备端到端构建操作系统级任务的能力，还在长程逻辑推理与复杂物理数学任务上展现出远超传统工作流的自主规划水平。
信源：https://www.youtube.com/watch?v=GipTWtfaiLs

二、 热门 GitHub 开源项目精选
1. ccch1mneyyy / dsh-Go：用 Go 实现的 DeepSeek Harness 轻量版，支持在移动设备与手机端侧直接运行轻量智能体，并可无缝反向遥控桌面电脑。
地址：https://github.com/ccch1mneyyy/dsh-Go

2. wangzan101 / Mika：运行在 Android 设备上的端侧 AI Agent，能实时看懂屏幕、自主操作各类手机 App 与移动网页，代用户执行长链条复杂任务。
地址：https://github.com/wangzan101/Mika

3. QingYunA / answer-me-with-html：一套让 Agent 摆脱纯文本回复的实用技能包，遇到复杂分析或长报告时，会自动生成一份图文并茂、开箱即读的单页交互式 HTML。
地址：https://github.com/QingYunA/answer-me-with-html`
      }
    ]
  },
  xhs: {
    label: '小红书',
    presets: [
      {
        name: '📌 晨间极速干货版',
        text: `快报｜DeepSeek 插件架构拆解！Claude Fable 5.2 登顶 🚀（11.12）

今天 AI 圈有三件大事和三个神仙开源项目，1 分钟快速刷完：

🌟 【AI 圈三件大事】
1️⃣ 谷歌 DeepMind 发布 AlphaGenome 2
单细胞级别直接解读人类 DNA 序列！能精准预测单个基因突变如何引发各类疾病，精准医疗迎来算力核武器。
2️⃣ Hugging Face 深度拆解 DeepSeek Harness
Cordis 插件系统太强了！彻底打通外部工具和桌面应用，万物皆可为 Agent 插件，完全淘汰低代码连线。
3️⃣ Claude Fable 5.2 跑分达 97.7%
Anthropic 新旗舰直接把 AGI 讨论推向高潮，不仅能自主解复杂物理数学难题，还能直接操作系统级任务！

🛠️ 【GitHub 热门神器】
• dsh-Go：DeepSeek Harness 装进口袋！手机端侧直接跑轻量智能体，还能顺手遥控电脑。
• Mika：安卓端侧原生 Agent！看懂手机屏幕直接帮你点外卖、查信息、操作各种 App。
• answer-me-with-html：别再让 AI 吐纯文本了！复杂问题直接给你生成一页高颜值交互网页。

#AI快报 #DeepSeek #Claude #GitHub开源 #AI智能体 #程序员日常 #生产力工具`
      }
    ]
  },
  wechat: {
    label: '公众号',
    presets: [
      {
        name: '📖 晨读资讯排版推文',
        text: `【半山快报】DeepSeek 插件架构开源，Claude Fable 5.2 登顶基准｜2026.11.12

半山有间铺为您带来今日全球 AI 与开源生态精选资讯：

【核心速览】
• 谷歌 DeepMind 发布 AlphaGenome 2，突破单细胞级别基因变异预测；
• Hugging Face 官方深度拆解 DeepSeek Harness（DSH）插件生态，万物皆可为 Agent 原生插件；
• Anthropic 发布 Claude Fable 5.2，跑分 97.7% 端到端编排操作系统级任务；
• GitHub 热门涌现手机端侧智能体 dsh-Go、安卓自动化 Agent Mika 与生成式 UI 技能包 answer-me-with-html。

（正文详列各条新闻与开源项目解析，附完整信源与链接索引）`
      }
    ]
  },
  zhihu: {
    label: '知乎',
    presets: [
      {
        name: '❓ 今日前沿观察',
        text: `【快报与产业观察】2026年11月12日 AI 与技术前沿速递

今天两项产业动向非常关键：
第一是 DeepSeek Harness（DSH）所展现的插件架构。Hugging Face 的深度拆解再次印证了一个事实：低代码连线正在被确定性的 CLI/插件彻底取代。模型居中负责规划，外挂确定性插件负责执行，才是企业级 Agent 的正道。

第二是端侧 Agent 的全面下沉。从 Mika 到 dsh-Go，智能体不再需要云端中转服务器，直接在手机本地看懂屏幕、操作 App。端侧不仅具备零延迟优势，更彻底消除了隐私顾虑。

附今日核心信源：
1. DeepMind AlphaGenome 2: https://www.youtube.com/watch?v=uND6iY2qp_c
2. DeepSeek Harness (DSH): https://www.youtube.com/watch?v=9F9x3MufdMQ
3. Claude Fable 5.2: https://www.youtube.com/watch?v=GipTWtfaiLs
4. dsh-Go: https://github.com/ccch1mneyyy/dsh-Go
5. Mika: https://github.com/wangzan101/Mika
6. answer-me-with-html: https://github.com/QingYunA/answer-me-with-html`
      }
    ]
  },
  weibo: {
    label: '微博 / 即刻',
    presets: [
      {
        name: '⚡ 极速晨报短讯',
        text: `【半山 AI 快报 · 11月12日】
1. 谷歌 DeepMind 发布 AlphaGenome 2：单细胞精度预测 DNA 变异影响；
2. Hugging Face 拆解 DeepSeek DSH：Cordis 插件系统让万物皆可为 Agent 插件；
3. Anthropic 发布 Claude Fable 5.2：综合基准 97.7%，操作系统级任务端到端调度；
4. dsh-Go 开源：DeepSeek Harness 装进手机端侧直接跑；
5. Mika 开源：安卓原生端侧 Agent 自主操作 App。

技术演进一日千里！
#AI快报 #DeepSeek #Claude #GitHub`
      }
    ]
  },
  douyin: {
    label: '抖音 / 视频号',
    presets: [
      {
        name: '🎬 60 秒口播脚本',
        text: `【0–5s 黄金开头】
口播：今天是 2026 年 11 月 12 号，一分钟带你速览今天 AI 圈三件大事和三个神仙开源项目！

【5–25s 核心 AI 新闻】
口播：第一，谷歌 DeepMind 发布了 AlphaGenome 2，用 AI 解读整个人类 DNA 序列，单细胞精度预测基因突变！第二，Hugging Face 刚刚把 DeepSeek 的插件系统拆得明明白白，万物都能做成 Agent 插件！第三，Anthropic 新旗舰 Claude Fable 5.2 跑分飙到了 97.7%，能直接调度操作系统！

【25–45s 开源神器】
口播：开源圈更是王炸频出：dsh-Go 把 DeepSeek 装进手机，端侧直接跑智能体；Mika 在安卓手机上看懂屏幕帮你操作 App；还有 answer-me-with-html，让 AI 回复直接变成高颜值单页网页！

【45–60s 结尾行动】
口播：所有链接和项目源码都帮大家整理好了，关注半山，每天带你快人一步！`
      }
    ]
  },
  bilibili: {
    label: 'B站',
    presets: [
      {
        name: '📺 晨报视频大纲与信源索引',
        text: `【标题】AI 快报 11.12：DeepSeek 插件架构开源！Claude Fable 5.2 登顶，端侧智能体直跑手机

【内容大纲】
00:00 快报开场与今日要点速览
01:15 谷歌 AlphaGenome 2 深度体验：单细胞基因解码
04:30 Hugging Face 拆解 DeepSeek DSH：Cordis 插件机制深度剖析
07:10 Anthropic Claude Fable 5.2：97.7% 跑分与系统级任务调度
09:25 开源精选：dsh-Go 手机端侧直接跑智能体
11:40 开源精选：Mika 安卓端侧自动化操作与生成式 HTML 技能包
13:10 完整信源索引与项目直达链接`
      }
    ]
  },
  x: {
    label: 'X / LinkedIn',
    presets: [
      {
        name: '🌍 English Industry Post',
        text: `AI Daily Brief · Nov 12, 2026

1. Google DeepMind Unveils AlphaGenome 2: Deciphering cellular DNA mutations with single-nucleotide precision for disease research.
2. Hugging Face Deep-Dives DeepSeek Harness (DSH): Full breakdown of the Cordis plugin architecture, making any desktop or CLI tool an Agent-native plugin.
3. Anthropic Claude Fable 5.2 Shakes Benchmarks: 97.7% score with end-to-end OS-level task orchestration.
4. Open Source Highlights:
   - dsh-Go: Pocket-sized DeepSeek Harness running natively on mobile.
   - Mika: On-device autonomous Android agent operating apps and the web.
   - answer-me-with-html: Generating interactive single-page HTML for complex AI answers.`
      }
    ]
  }
};

/* ---------------- 分发矩阵 ---------------- */
const MATRIX = [
  { p: '小红书', ratio: '3:4 竖版', words: '标题 20 字 / 正文 800–1000 字', tone: '第一人称、口语、emoji 分段', time: '12:00–13:00 / 20:00–22:00', tip: '封面决定 80% 点击，第 1 张只放一个冲突点' },
  { p: '公众号', ratio: '2.35:1 封面 + 1:1 正文图', words: '2000–3500 字', tone: '结构化、有小标题、有数据出处', time: '07:30–08:30 / 21:00', tip: '封面只留 6–10 个字，标题党程度低于小红书' },
  { p: '知乎', ratio: '16:9 横版', words: '1500–2500 字', tone: '先给结论、再给论证、附来源', time: '全天，长尾流量', tip: '绑定高热度问题比自建问题更容易起量' },
  { p: '微博 / 即刻', ratio: '4:3 或 1:1', words: '140–300 字', tone: '一句话结论 + 一个数据 + 话题', time: '事件发生后 2 小时内', tip: '热点期拼速度，配图只放一张信息图' },
  { p: '抖音 / 视频号', ratio: '9:16 竖版封面', words: '口播 60–90 秒 / 约 300 字', tone: '前 3 秒抛冲突，中间给数据，结尾给行动', time: '18:00–22:00', tip: '封面大字 ≤ 9 字，配 3 行字幕' },
  { p: 'B站', ratio: '16:9 横版', words: '8–20 分钟 / 脚本 3000 字', tone: '有论证、有引用、有章节', time: '周五晚 / 周末', tip: '标题带数字与结论，简介写清参考来源' }
];
