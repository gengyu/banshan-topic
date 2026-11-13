# YouTube AI 前沿资讯雷达 (YouTube News Monitor) 架构与部署规范

## 1. 概述与改造背景

此前 `ssh mmr` 机器上的历史监控项目（如 `yt-manager/monitor-service`）深度依赖 FFmpeg 全量视频下载与本地重编码合成，存在网络开销大、视频占用数十 GB 存储、易触发 YouTube 429 风控限流等问题。

为满足业务方“**无需下载视频、只抓取字幕剧本文案与关键帧截图、聚焦他们正在干什么、小时级/每日自动化巡检**”的目标，现已在 `ssh mmr` 机器上设立全新独立轻量级工程：
**`/Users/gengyu/code/youtube-news-monitor`**。

---

## 2. 核心架构与技术实现

```mermaid
flowchart TD
    subgraph Sched["增量调度引擎 (Scheduler)"]
        Cron["每小时自动巡检 (3600s)"]
        Manual["Web UI / API 手动即时触发"]
    end

    subgraph Ingest["轻量元数据与素材提取 (Fetcher)"]
        YTDLP["yt-dlp (--flat-playlist, 零视频下载)"]
        SubApi["youtube-transcript-api (字幕解析/段落清洗)"]
        Screenshots["4轴关键截图 (Cover + 1/4 + 2/4 + 3/4 进度帧)"]
        LLM["SiliconFlow Qwen2.5 (提炼：他们在干什么)"]
    end

    subgraph Store["持久存储 (Storage)"]
        SQLite[("SQLite WAL (youtube_news.db)")]
        Disk[("截图目录 (data/screenshots/)")]
    end

    subgraph Delivery["展示与管理 (Delivery & Ops)"]
        Web["FastAPI Web 仪表盘 (:3050)"]
        PM["projects-manager 统一纳管 (:8090)"]
    end

    Cron --> Ingest
    Manual --> Ingest
    YTDLP --> SubApi
    YTDLP --> Screenshots
    SubApi --> LLM
    Ingest --> Store
    Store --> Web
    Web --> PM
```

### 2.1 零视频下载机制
- 不执行任何 `.mp4`/`.webm` 视频流下载；
- 采用 `yt-dlp --flat-playlist --dump-json --playlist-end 6` 极速获取频道最新视频元数据；
- 过滤已存在视频，仅对新发布视频触发内容提取。

### 2.2 字幕剧本文案提取与降噪
- 采用 `youtube-transcript-api` 直连获取视频字幕时间轴；
- 通过 `transcript_cleaner.py` 自动过滤 `[Music]`、HTML 标签、连续重复断句，按语意停顿（>2.2s）或句末标点重构为高可读性段落剧本文案；
- 支持整篇文案在前端一键复制。

### 2.3 帧级关键截图
- 无需转码抽取视频帧，通过 YouTube 原生时间轴 CDN 直接抓取 4 张关键截图：
  1. `cover.jpg`：视频高清封面 (`maxresdefault.jpg` / `hqdefault.jpg`)
  2. `frame_1.jpg`：视频 25% 进度关键帧
  3. `frame_2.jpg`：视频 50% 进度关键帧
  4. `frame_3.jpg`：视频 75% 进度关键帧
- 本地落盘至 `data/screenshots/<video_id>/`，支持脱机预览与大图弹窗。

### 2.4 大模型核心看点提炼 (他们在干什么)
- 接入 SiliconFlow Qwen2.5 7B 高速大模型（国内直连 0.8s 响应）；
- 输入视频标题、简介与字幕前 1800 字符，提炼 120~180 字核心资讯解读与 2~3 条关键点标签，回答用户核心关切：“**他们正在干什么**”。

---

## 3. 监控渠道覆盖清单 (共 28 个权威源)

| 类别 | 频道名称 | 标识符 (Handle/ID) | 监控定位 |
|---|---|---|---|
| **AI 实验室与学术大师** | OpenAI | `OpenAI` | 官方模型与旗舰功能首发 |
| | Anthropic | `anthropic-ai` | Claude 技术前沿与论文解读 |
| | Andrej Karpathy | `AndrejKarpathy` | 硬核深度技术与大模型实战教学 |
| | Two Minute Papers | `TwoMinutePapers` | 前沿论文视觉与多模态突破 |
| | AI Explained | `aiexplained` | 深度基准评测与行业宏观影响 |
| **前沿评测与趋势博主** | Matt Wolfe | `mreflow` | AI 工具商业化与生产力落地 |
| | Fireship | `Fireship` | 100秒极速开发者快讯 |
| | Matthew Berman | `matthew_berman` | 本地大模型部署与开源生态 |
| | Wes Roth | `WesRoth` | 行业突发突破与商业竞争态势 |
| | WorldofAI | `WorldofAI` | 开源工具开箱实测 |
| | Siraj Raval | `SirajRaval` | 前沿 AI 实验与智能体架构 |
| | AI Warehouse | `aiwarehouse` | 具身智能沙盒模拟 |
| **生态框架与工程开发** | LangChain | `langchain` | LangGraph 与 Agent 编排实战 |
| | LlamaIndex | `LlamaIndex` | Agentic RAG 与前沿检索架构 |
| | Pinecone | `pinecone-io` | 向量数据库与检索工程 |
| | Weaviate | `Weaviate` | 混合搜索与多模态实践 |
| | Underfitted | `underfitted` | 生产级机器学习系统架构 |
| | Sam Witteveen AI | `samwitteveenai` | 大模型微调与 RAG 教程 |
| | Nate Herk | `nateherk` | AI 工作流与自动化应用 |
| | David Ondrej | `DavidOndrej` | n8n 自动化与智能体落地 |
| | KodeKloud | `KodeKloud` | 云原生与 AI 基础设施工程 |
| **商业、创投与创始人** | Y Combinator | `ycombinator` | YC 投资洞察与 AI 独角兽访谈 |
| | The Diary Of A CEO | `TheDiaryOfACEO` | 全球科技先锋深度访谈 |
| | Dan Martell | `danmartell` | SaaS 商业化与组织杠杆 |
| | Liam Ottley | `LiamOttley` | AI 咨询与代理公司落地 |
| | Greg Isenberg | `GregIsenberg` | AI 新物种与社区驱动型商业 |
| | EO Global | `eoglobal` | 全球创业者视点 |
| | IBM Technology | `IBMTechnology` | 企业级混合云与架构拆解 |

---

## 4. 运行与运维命令

在 `ssh mmr` 终端中执行：

```bash
cd /Users/gengyu/code/youtube-news-monitor

# 启动后台守护服务 (监听 3050 端口，含每小时定时巡检)
bash start.sh

# 查看实时运行日志
tail -f logs/service.log

# 停止服务
bash stop.sh

# 单次立即检测全网 (支持 CLI 或 Crontab 触发)
.venv/bin/python run.py --check-once

# 单独检测指定频道
.venv/bin/python run.py --check-once --channel OpenAI --limit 5
```

---

## 5. 项目管理器集成

本项目已正式注册至宿主机的进程运行管理器 `projects-manager` 中：
- 管理器控制台：`http://<mmr-host>:8090`
- 健康端口：`3050`
- 支持在网页端一键查看健康状态、重启服务以及查看实时输出日志。
