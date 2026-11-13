/* =========================================================
 * 半山有间铺 · 数据层
 * 数据内容：AI 前沿快报（2026年11月13日 · 纯内容版）
 * 架构规范：
 *   - 卡片 01：今日快讯全景总览列表（6 项完整速览）
 *   - 卡片 02~07：对应列表每一项的深度详述（上下无装饰，纯内容）
 * 信源：YouTube News Monitor 真实权威信源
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
            category: '基座模型',
            title: 'DeepSeek 发布 4.1 Flash：终端与代码能力暴涨'
          },
          {
            num: '02',
            category: '硬件端侧',
            title: 'Anthropic 联合发布 MHS 标准：AI 首次直连物理设备'
          },
          {
            num: '03',
            category: '智能体生态',
            title: 'OpenAI 发布 LifeVal：Agent 评测走出刷榜迈向生活实操'
          },
          {
            num: '04',
            category: '多模态创意',
            title: 'OpenAI 推出 Image 2.6：原生支持动态 GIF 与高精图像'
          },
          {
            num: '05',
            category: '算力商业',
            title: 'Anthropic 冲刺 2000 亿美元估值：商业化飞轮全面提速'
          },
          {
            num: '06',
            category: '行业落地',
            title: 'Mozilla 联手 OpenAI：GPT-6 Cyber 自动捕获修复漏洞'
          }
        ]
      }
    ]
  },

  /* ---- 卡片 02：列表项 01 深度详情 ---- */
  {
    no: '02',
    simpleList: true,
    short: '01·DeepSeek',
    sections: [
      {
        type: 'item_detail',
        seq: '01 / 06 · 基座模型',
        title: 'DeepSeek 发布 4.1 Flash：终端与代码能力暴涨',
        points: [
          {
            tag: '终端操控突破',
            text: '在 Bash 终端交互、代码编写与复杂软件工程指令上的执行能力大幅跃升，版本虽小提升巨大。'
          },
          {
            tag: '极度亲民成本',
            text: '保持行业颠覆性的超低 Token 定价，让长周期高并发的智能体编程与系统运维调用毫无门槛。'
          },
          {
            tag: '轻量部署生态',
            text: '大幅降低高阶推理模型的硬件准入门槛，开发者可在更轻量的算力节点上直接跑通全功能闭环。'
          }
        ],
        takeaway: '极致性价比的高阶推理模型普及，平民级代码与运维智能体进入大规模爆发期。',
        source: 'Two Minute Papers / 评测拆解'
      }
    ]
  },

  /* ---- 卡片 03：列表项 02 深度详情 ---- */
  {
    no: '03',
    simpleList: true,
    short: '02·MHS标准',
    sections: [
      {
        type: 'item_detail',
        seq: '02 / 06 · 硬件端侧',
        title: 'Anthropic 联合发布 MHS 标准：AI 首次直连物理设备',
        points: [
          {
            tag: '物理接口统一',
            text: '推出 Model Hardware Standard（MHS），让大模型以标准化协议直接连接并驱动各类物理仪器。'
          },
          {
            tag: '夜间自主实验',
            text: '科学家设计好实验步骤后，AI 可全程接管仪器运行，夜间遇到异常时甚至能自主排查并恢复运转。'
          },
          {
            tag: '释放核心脑力',
            text: '将科研人员原本耗费在仪器搭建与调试上的 80% 琐碎时间彻底压缩，实现科研全流程自动化。'
          }
        ],
        takeaway: 'AI 彻底摆脱纯软件对话框形态，物理世界自动化控制与无人实验室迈入标准化时代。',
        source: 'Anthropic / 官方发布'
      }
    ]
  },

  /* ---- 卡片 04：列表项 03 深度详情 ---- */
  {
    no: '04',
    simpleList: true,
    short: '03·LifeVal',
    sections: [
      {
        type: 'item_detail',
        seq: '03 / 06 · 智能体生态',
        title: 'OpenAI 发布 LifeVal：Agent 评测走出刷榜迈向生活实操',
        points: [
          {
            tag: '真实场景基准',
            text: '彻底告别纯学术题库刷分，基于慢病饮食规划、多平台协同等日常生活难题构建全真实评测基准。'
          },
          {
            tag: '长链条办事力',
            text: '专门衡量智能体跨天追踪、多轮偏好记忆以及在充满现实不确定性环境中的实际履约与办成能力。'
          },
          {
            tag: '倒逼技术转向',
            text: '推动行业评估从“数学和代码跑分多高”真正转向“到底能否帮普通人在日常生活中解决实际痛点”。'
          }
        ],
        takeaway: '大模型评测体系迎来根本性拐点，能把复杂生活琐事办踏实的实用型 Agent 成为新标准。',
        source: 'OpenAI / 官方研究'
      }
    ]
  },

  /* ---- 卡片 05：列表项 04 深度详情 ---- */
  {
    no: '05',
    simpleList: true,
    short: '04·Image2.6',
    sections: [
      {
        type: 'item_detail',
        seq: '04 / 06 · 多模态创意',
        title: 'OpenAI 推出 Image 2.6：原生支持动态 GIF 与高精图像',
        points: [
          {
            tag: '原生动图生成',
            text: '突破传统纯静态生图边界，单次提示词即可直接输出连贯高清动画 GIF，极大丰富视觉表达维度。'
          },
          {
            tag: '极速响应能力',
            text: '模型推理吞吐与画质生成速度显著加快，复杂画面的多轮局部修改与角色一致性保持表现优异。'
          },
          {
            tag: '创意门槛归零',
            text: '动图与表情包创作流程被大幅简化，新媒体运营与个人创作者无需视频软件即可秒级出图。'
          }
        ],
        takeaway: '动静视觉壁垒被彻底瓦解，轻量动态视觉内容创作正式进入零门槛即时交付时代。',
        source: 'Matt Wolfe / 评测实录'
      }
    ]
  },

  /* ---- 卡片 06：列表项 05 深度详情 ---- */
  {
    no: '06',
    simpleList: true,
    short: '05·Anthropic',
    sections: [
      {
        type: 'item_detail',
        seq: '05 / 06 · 算力商业',
        title: 'Anthropic 冲刺 2000 亿美元估值：商业化飞轮全面提速',
        points: [
          {
            tag: '估值再创新高',
            text: '市场传出启动上市筹备，目标估值攀升至 2000 亿美元，早期技术核心团队财富效应引发行业热议。'
          },
          {
            tag: '企业营收爆发',
            text: 'Claude 在企业级代码辅助、法律金融等严肃场景渗透率激增，商业化 API 收入迎来数倍高速增长。'
          },
          {
            tag: '资本验证拐点',
            text: '顶尖 AI 实验室的竞争正式从纯烧钱算力竞赛，转向看重真实留存率与高净值企业合同的商业大考。'
          }
        ],
        takeaway: '大模型商业闭环初步确立，行业优胜劣汰加速，具备扎实企业现金流的头部厂商统治力凸显。',
        source: '华尔街与行业公开报道'
      }
    ]
  },

  /* ---- 卡片 07：列表项 06 深度详情 ---- */
  {
    no: '07',
    simpleList: true,
    short: '06·GPT-Cyber',
    sections: [
      {
        type: 'item_detail',
        seq: '06 / 06 · 行业落地',
        title: 'Mozilla 联手 OpenAI：GPT-6 Cyber 自动捕获修复漏洞',
        points: [
          {
            tag: '主动漏洞挖掘',
            text: '在 Firefox 浏览器安全防护中深度引入 AI 防御工具，具备毫秒级自动扫描并捕获未知新型漏洞能力。'
          },
          {
            tag: '一键生成补丁',
            text: '不仅精准定位漏洞源头，还能自动生成可稳定复现的测试案例，并直接产出高质量可用的修复补丁。'
          },
          {
            tag: '防御周期骤降',
            text: '将传统人工安全团队数天甚至数周的漏洞审计修补时间，直接压缩至数小时内完成全球热更。'
          }
        ],
        takeaway: '软件防御进入“AI 自动巡检、自动打补丁”新纪元，开源基建设施安全防护能力质的跃升。',
        source: 'OpenAI 官方 / Mozilla 案例'
      }
    ]
  }
];

/* ---------------- 矩阵库：硬件与产品分发文案（保留完整供多端使用） ---------------- */
const MATRIX = [
  {
    name: 'DeepSeek 4.1 Flash',
    cat: '基座模型',
    status: '重磅更新',
    tag: '代码与终端暴涨',
    pitch: '极致性价比的高阶推理模型，Bash 终端与代码能力跃升。',
    icon: '⚡',
    gradient: 'from-blue-600 to-indigo-700'
  },
  {
    name: 'Model Hardware Standard',
    cat: '硬件端侧',
    status: '标准发布',
    tag: 'AI 直连物理设备',
    pitch: 'Anthropic 联合制定硬件标准协议，实验操作全面自动化。',
    icon: '🔬',
    gradient: 'from-amber-600 to-rose-700'
  },
  {
    name: 'OpenAI LifeVal',
    cat: '智能体生态',
    status: '全新基准',
    tag: '走向真实生活实操',
    pitch: '摒弃纯学术刷榜，以生活实操衡量 Agent 真实履约能力。',
    icon: '🎯',
    gradient: 'from-emerald-600 to-teal-700'
  },
  {
    name: 'OpenAI Image 2.6',
    cat: '多模态创意',
    status: '功能突破',
    tag: '原生动图与高精图像',
    pitch: '单次提示词直出动图 GIF，微调一致性表现优异。',
    icon: '🎨',
    gradient: 'from-purple-600 to-pink-700'
  },
  {
    name: 'Anthropic 估值跃升',
    cat: '算力商业',
    status: '行业动态',
    tag: '冲刺 2000 亿美金',
    pitch: '企业级收入高速爆发，大模型商业化飞轮全面提速。',
    icon: '📈',
    gradient: 'from-sky-600 to-cyan-700'
  },
  {
    name: 'GPT-6 Cyber 护航 Firefox',
    cat: '行业落地',
    status: '实战案例',
    tag: '自动挖掘修复漏洞',
    pitch: 'Mozilla 联手 OpenAI，将安全审计周期从周级压缩至小时级。',
    icon: '🛡️',
    gradient: 'from-orange-600 to-red-700'
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CONFIG, RATIOS, CARDS, MATRIX };
}

/* ---------------- 全渠道文案预设 ---------------- */
const COPIES = {
  xhs: {
    label: '小红书痛点笔记',
    presets: [
      {
        name: '爆款干货版',
        text: `🔥今日 AI 重磅快讯 | 6 大核心赛道精选速览

📌 今日重点：
1️⃣ 基座模型：DeepSeek 4.1 Flash 终端与代码能力暴涨
2️⃣ 硬件端侧：Anthropic 联合发布 MHS 硬件接口协议
3️⃣ 智能体生态：OpenAI LifeVal 走向真实生活实操
4️⃣ 多模态创意：OpenAI Image 2.6 原生直出动态 GIF
5️⃣ 算力商业：Anthropic 冲刺 2000 亿美元估值
6️⃣ 行业落地：Mozilla 联手 OpenAI 自动化修复漏洞

💡 核心启示：
大模型技术正式进入下半场，代码极度便宜、AI 走向物理世界、真实生活实用成为主赛道。

#AI新闻 #前沿科技 #DeepSeek #OpenAI #人工智能 #科技快讯`
      }
    ]
  },
  wechat: {
    label: '公众号深度导语',
    presets: [
      {
        name: '深度速递版',
        text: `【半山快讯】AI 正在加速渗透物理世界与真实生活：今日 6 大赛道最新进展

从 DeepSeek 终端能力的暴涨，到 Anthropic MHS 标准协议让 AI 直连实验仪器；从 OpenAI 推出聚焦生活实操的 LifeVal 评测，到 Mozilla 联手 GPT-6 Cyber 自动化挖漏洞……

本文为你全景盘点今日 AI 圈最值得关注的 6 大标志性事件。`
      }
    ]
  },
  weibo: {
    label: '微博 / 即刻短评',
    presets: [
      {
        name: '即刻犀利版',
        text: `今日 AI 圈三件事：
1. DeepSeek 4.1 Flash 代码与终端能力大涨，Token 价格依然极低；
2. Anthropic 制定 MHS 硬件标准，AI 开始接管物理实验仪器；
3. OpenAI 不再只刷学术榜，LifeVal 开始测 AI 能不能帮普通人办成日常琐事。
实用主义和下沉落地正在成为最大共识。`
      }
    ]
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports.COPIES = COPIES;
}

const PRODUCTS = [];
if (typeof module !== 'undefined' && module.exports) {
  module.exports.PRODUCTS = PRODUCTS;
}
