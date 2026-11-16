# 半山图文 · 爆款图文一键流水线 (banshan-topic)

> 单命令流水线：只读接入 YouTube 监控库，按“四步爆款公式”智能重构，秒级出产 1170×1560 高清大字卡片与多平台图文包。

---

## 解决的问题

将海外第一手科技/AI 监控原片与字幕，全自动转化为国内社媒（小红书 / 微信公众号 / 微博）标准的高转化图文：
1. **视觉抓人**：自动生成 1170×1560 陶土红大字报封面，搭配荧光粉/黄划线笔触与宋楷/SF Pro 混排排版。
2. **拒绝公关废话**：按照“悬念钩子 → 剥开公关 → 交付实操 → 老手避坑”四步公式，讲透内幕账。
3. **零常驻开销**：无后台幽灵守护进程，单次命令运行即走，输出即发。

---

## 目录结构

```text
banshan-topic/
├── scripts/
│   └── generate_topic.js       # 核心生成脚本（只读抓取 + LLM 重构 + CDP 截图 + 输出打包）
├── topic_template.html         # 1170×1560 动态大字海报模板（支持弹性字号自适应）
├── docs/                       # 业务与部署说明文档
│   └── GENERATE_TOPIC_PIPELINE.md
├── output/                     # 每次生成的产物包
│   ├── cover.png               # 1170×1560 超高清封面卡片
│   ├── xiaohongshu.md          # 小红书格式文案（含标签）
│   ├── wechat.md               # 微信公众号深度图文文案
│   ├── weibo.md                # 微博短评文案
│   └── meta.json               # 源素材元信息
├── progress.md                 # 施工与更新日志
└── AGENTS.md                   # 代理工程规范
```

---

## 快速使用

```bash
# 1. 自动提取监控库最新视频生成
node scripts/generate_topic.js

# 2. 按关键词筛选生成（如 DeepSeek、Claude、OpenAI）
node scripts/generate_topic.js --topic "DeepSeek"

# 3. 指定特定视频 ID 生成
node scripts/generate_topic.js --id "DdCEmlAydcw"

# 4. 生成后同步部署到线上展示环境
node scripts/generate_topic.js --topic "DeepSeek" --deploy
```

生成完毕后，直接进入 `output/` 目录复制文案和图片发布。
