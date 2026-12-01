# 半山有间铺 · 前沿技术情报内参流水线 (banshan-topic)

> 单命令流水线：只读接入 YouTube 监控库，结合 DeepSeek-V3 与 Humanizer-zh 去 AI 味准则，秒级出产 1170×1560 小红书三图套件与多平台情报内参。

---

## 解决的问题

将海外第一手科技/AI 监控原片、带时间戳长字幕与简介链接，全自动转化为国内社媒（小红书 / 微信公众号 / 微博）客观严肃、带一线实拍截图与口径账本的技术情报图文：
1. **线索驱动视觉取证（自适应 3~4 卡）**：基于 `paragraphs_json` 时间轴由模型提名高价值时刻，`yt-dlp + ffmpeg` 按秒抽帧后经多模态视觉模型 `Qwen3-VL` 过滤露脸/废帧，自动留存 0~3 张 `evidence_*.jpg` 高清跑分图或大 V 推文截屏，并嵌入公众号长文与 P2 现场物证卡。
2. **高穿透力去 AI 味内参**：基于 `op7418/Humanizer-zh` 准则与“真实反差 ➔ 带口径细账 ➔ 病根与配置口诀”递进结构撰写，杜绝感叹号狂欢与营销黑话，严禁无原文依据的数值臆测。
3. **零常驻开销 + 富文本预览台**：本地无守护进程运行即走，`index.html` 支持 3/4 卡自适应画廊、一手原图下载与微信公众号图文富文本渲染复制。

---

## 目录结构

```text
banshan-topic/
├── scripts/
│   └── generate_topic.js       # 核心生成脚本（全片时间轴提取 + VLM 视觉取证 + LLM 生成 + Chrome CDP 3~4卡渲染）
├── topic_template.html         # 1170×1560 多卡型视觉渲染模板（cover / evidence / spec / insight）
├── index.html                  # 在线预览与多平台文案/公众号富文本一键复制工作台
├── vendor/
│   └── humanizer-zh/           # 去 AI 味写作规范参考库
├── docs/                       # 业务、架构与流水线说明文档
│   ├── GENERATE_TOPIC_PIPELINE.md
│   ├── AI_NEWS_PRODUCTION_GUIDE.md
│   └── YOUTUBE_NEWS_MONITOR_DEPLOYMENT.md
├── output/                     # 每次生成的产物包（Git 忽略）
│   ├── card_1_cover.png        # P1 反差封面卡片 (1170×1560)
│   ├── card_2_evidence.png     # P2 现场物证卡片（存在合格截图时动态生成）
│   ├── card_3_spec.png         # P3 规格与成本账本卡片（无截图时顺延为 card_2_spec.png）
│   ├── card_4_insight.png      # P4 病根拆解与实操配置卡片（无截图时顺延为 card_3_insight.png）
│   ├── evidence_*.jpg          # 按字幕时间戳抽取并经 VLM 质检的 0~3 张原片高清帧
│   ├── cover.png               # P1 封面兼容副本
│   ├── xiaohongshu.md          # 小红书推荐标题、正文与配图顺序指南
│   ├── wechat.md               # 微信公众号完整情报内参（含 Markdown 参数表）
│   ├── weibo.md                # 微博客观快讯短文
│   ├── content.json            # LLM 生成的完整结构化数据
│   ├── meta.json               # 信源元数据与卡片体积信息
│   ├── index.json              # 历史期数归档索引（供自动选题防重与预览台切换）
│   └── archive/                # 按期留存的完整历史图文包 (<日期_标识>/)
├── progress.md                 # 施工与更新日志
└── AGENTS.md                   # 仓库执行规范
```

---

## 快速使用

```bash
# 1. 自动提取监控库最新高密度长转录视频生成
node scripts/generate_topic.js

# 2. 按关键词筛选生成（如 DeepSeek、Claude、OpenAI）
node scripts/generate_topic.js --topic "DeepSeek"

# 3. 指定特定视频 ID 生成
node scripts/generate_topic.js --id "DdCEmlAydcw"

# 4. 复用已有 output/content.json 仅快速重绘三张卡片（不消耗 LLM Token）
node scripts/generate_topic.js --render-only

# 5. 生成后同步部署产物与 index.html 到线上预览台
node scripts/generate_topic.js --topic "OpenAI" --deploy
```

生成完毕后，可直接读取 `output/` 目录文件发布，或打开线上预览台一键复制文案与下载高清卡片。
