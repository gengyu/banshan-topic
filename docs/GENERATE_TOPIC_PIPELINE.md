# 前沿技术情报内参生成流水线说明

## 脚本定位
`scripts/generate_topic.js` 是仓库核心单命令生产工具。无需常驻后台进程，执行时优先直读本机 `/Users/gengyu/code/youtube-news-monitor/data/youtube_news.db`（本地不存在时自动回退 SSH 只读查询 `mm`），通过 `yt-dlp` 补齐单视频真实发布日期与简介，构造覆盖全片的均衡带时间戳转录并调用 `yt-dlp + ffmpeg + Qwen/Qwen3-VL-32B-Instruct` 提取高价值现场截图（如跑分表、海外推文原图）；随后调用旗舰模型（默认按 `DeepSeek-V4-Pro -> Kimi-K2.6 -> DeepSeek-V3.2 -> DeepSeek-V3` 降级，支持 `--model` 覆盖）产出经 `verified_facts` 原文锚定、符合“反差切入 ➔ 带口径细账 ➔ 避坑配置口诀”规范的内容包，经 Chrome CDP 等待图片就绪后渲染 3~4 张 1170×1560 卡片并自动归档。

> 环境变量依赖：需保证 `/Users/gengyu/code/youtube-news-monitor/.env` 中 `SILICONFLOW_API_KEY` 账户余额充足（余额耗尽触发 HTTP 402 时将立即中止并提示充值，不破坏上一期完整成品）。

## 运行命令与参数

```bash
# 1. 默认抓取最新一条字幕长度 > 2500 字且尚未归档的高信息密度视频生成
node scripts/generate_topic.js

# 2. 按关键词筛选标题或摘要（已做 SQLite 参数化绑定，支持带引号词组）
node scripts/generate_topic.js --topic "OpenAI"

# 2b. 指定 5 大固定栏目之一生成（news=前沿动态 | models=模型实测 | value=成本与套餐 | pitfalls=风险与风控 | howto=实战工作流）
node scripts/generate_topic.js --pillar "value"

# 2c. 深度核实快讯模式（500~800字快讯体，同时兼容 X 官推与官方博客短讯）
node scripts/generate_topic.js --mode brief --pillar "news"

# 3. 指定特定 YouTube video_id 生成
node scripts/generate_topic.js --id "ROF2Nv_KjOM"

# 4. 指定其他兼容模型生成
node scripts/generate_topic.js --model "deepseek-ai/DeepSeek-V3"

# 5. 仅渲染模式：直接复用已有 output/content.json 与 output/meta.json 重绘三张卡片（用于样式联调，保留原信源元数据）
node scripts/generate_topic.js --render-only

# 6. 生成或仅渲染后同步 output/ 与 index.html 至线上预览环境（优先探测 ali，不可达时自动回退 root@ai.midtell.com，同步后自动设置 Nginx 可读权限，发布地址 https://ai.midtell.com/banshan-topic/）
node scripts/generate_topic.js --deploy

# 7. 在本机运行一键同步脚本：从远程执行机 ssh mm 拉取代码与 output/ 产物、自动提交未入库改动并推送 GitHub
./scripts/sync_from_mm.sh
```

## 输出物清单 (`output/`)
- `output/evidence_1..3.jpg`：从原视频候选时段按秒抽取并经 `Qwen3-VL` 视觉质检（兼容画中画 PiP、剔除纯露脸/广告/模糊帧）留存的一手高清物证图；若某视频无合格画面，则自动为 0 张且正文不插图。
- `output/card_1_cover.png`：P1 反差封面卡片（1170×1560，顶栏眉标、4~5 行核心结论、荧光高亮笔触）。
- `output/card_2_evidence.png`（动态）：当存在 `evidence_*.jpg` 时自动生成，展示 1~2 张原片推文或跑分图 + 中文要点批注；无合格截图时跳过此卡，后两张顺延为 `card_2_spec.png`、`card_3_insight.png`。
- `output/card_3_spec.png` / `card_2_spec.png`：规格与成本账本卡（反差快讯 + 带口径对照表 + 工程师结论胶囊）。
- `output/card_4_insight.png` / `card_3_insight.png`：病根拆解与实操配置卡（深层动因 + 避坑口诀 + 信源）。
- `output/cover.png`：`card_1_cover.png` 的向后兼容副本。
- `output/xiaohongshu.md`：小红书推荐标题、高留存工程师文案及动态 3~4 张配图顺序指南。
- `output/wechat.md`：微信公众号图文长文（自然嵌入 `![图题](evidence_X.jpg)` 实拍插图、图注及 Markdown 对照表）。
- `output/weibo.md`：微博 130~170 字客观反差速报与实操口诀。
- `output/content.json`：完整结构化 JSON（含 `verified_facts` 原文依据、`evidence` 元数据、`spec_table` 及各端文案）。
- `output/meta.json`：信源元数据、`cards` 清单、`evidence` 清单与兼容版 `card_sizes`。
- `output/index.json` 与 `output/archive/<issue_id>/`：历史归档总索引与完整期数快照目录（含卡片、原图与文案）。

## 本地预览、图文编辑与网关直发 (`index.html` + `scripts/serve.js`)
- 定位「半山 AI 内参」，左侧固定为 **5 大核心栏目**：`📡 前沿动态`（`news`）、`🧪 模型实测`（`models`）、`💰 成本与套餐`（`value`）、`⚠️ 风险与风控`（`pitfalls`）、`⚙️ 实战工作流`（`howto`），优先按每期显式 `topic_id` / `topics` 精确归栏（旧期缺省时退回关键词匹配）。
- 读取 `output/index.json` 构建期数索引与左侧栏目计数，支持切换全部历史归档期，并读取 `meta.cards` 自适应渲染 3 卡或 4 卡画廊及「一手高清原图」下载区。
- 「微信公众号」Tab 默认开启**图文排版预览视图**（渲染 Markdown 标题、表格、可点击原文链接与真实嵌入的 `evidence_*.jpg` 插图），支持一键「📋 复制文案」，右上角提供「✏️ 极简发图文 ↗」直达 [publish.html](file:///Users/gengyu/code/banshan-topic/publish.html)。
- **独立极简发图文与管理页面（`publish.html` + `scripts/serve.js`）**：从阅读工作台彻底拆离，首屏只保留「1. 贴正文（支持 `Ctrl/Cmd+V` 贴图） ➔ 2. 标题（留空自动截取正文首句前 18 字） ➔ 3. 选账号/平台 ➔ 存草稿 / 立即发布」，配图/标签/内参导入/网关高级设置默认折叠收起，直调 `mm` 上的 `yt-publish-service`（`POST /api/publish/articles`、不传图自动生成 `1080×1440` 文字卡）。
- **轻量持久化图文管理库（`/api/posts` ➔ `output/posts.json`）**：支持草稿保存、状态筛选（全部 / 草稿 / 已发布）、二次编辑重发、同步发布结果与删除；当前在 `mm` 运行 `node scripts/serve.js`（监听 `0.0.0.0:9886`），浏览器访问 `http://192.168.0.104:9886/publish.html` 或 `http://127.0.0.1:9886/publish.html`。
- **竖屏语音解说视频渲染（`scripts/render_video.py`）**：读取图文滑块与口播文案 JSON（`--spec`），支持 `mimo-v2.5-tts` / `mimo-v2.5-tts-voicedesign`（`optimize_text_preview=False` 防改字错读）/ `mimo-v2.5-tts-voiceclone`（配合 `--ref-audio`），或直接传入预录整轨音频 `--audio <wav>`（按 `slides[].cues[{line, dur}]` 精确对齐停顿与字幕；密钥由环境变量 `MIMO_API_KEY` 或 `.env` 注入），再经 `ffmpeg` 合成为 `1080×1920`（30fps、AAC 48kHz、`loudnorm -16 LUFS`）带底部同步字幕的竖屏 MP4（MP4 与 WAV 均受 `.gitignore` 忽略，不提交 Git）。
