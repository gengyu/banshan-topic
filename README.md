# 半山 AI 内参 · 精简内容生产流水线 (`banshan-topic`)

> 极简结构：独立提示词 `prompts/content.md` + `vendor/humanizer-zh/SKILL.md` + 单命令渲染出稿脚本 + 亮色工作台。

## 目录结构

```text
banshan-topic/
├── prompts/
│   └── content.md              # 主提示词模板（支持深度内参 / 快讯模式，直接编辑即可调风格）
├── vendor/humanizer-zh/        # 去 AI 味写作规范 (SKILL.md)
├── scripts/
│   ├── generate_topic.js       # 核心生成与 3~4 卡渲染脚本 (--mode deep|brief, --pillar, --render-only)
│   ├── serve.js                # 本地/内网 HTTP 工作台服务（默认端口 9886，直连 mm:3010 发布网关）
│   └── sync_from_mm.sh         # 本机一键同步 mm ➔ 本机 ➔ GitHub
├── topic_template.html         # 1170×1560 报刊去框卡片渲染模板
├── index.html                  # 5 栏目阅读工作台（含「极简发图文」独立入口）
├── publish.html                # 独立极简图文发布页（贴正文即发，不传图自动生成文字卡）
├── docs/
│   └── GENERATE_TOPIC_PIPELINE.md
└── output/                     # 生成产物（当前已清空归零，随生成自动写入）
```

## 快速命令

```bash
# 在 ssh mm 生成一条核实快讯或深度内参
node scripts/generate_topic.js --mode brief --pillar news
node scripts/generate_topic.js --pillar value

# 复用已有 output/content.json 仅重绘卡片
node scripts/generate_topic.js --render-only

# 本机/内网启动服务（极简发图文: http://127.0.0.1:9886/publish.html）
node scripts/serve.js

# 本机同步 mm 与 GitHub
./scripts/sync_from_mm.sh
```
