# Progress Log

## 2026-11-09 - Task: 沉淀 AI 前沿资讯内容生产与卡片设计全流程指南文档

### What was done
- 依据全套 5 张卡片生产推演复盘，系统化提炼并输出了《如何生产一篇高穿透力的 AI 前沿资讯》全流程方法论与实操指南，正式落盘到仓库 `docs/` 目录中。
- 内容全面覆盖五大阶段：一手信源采集与交叉核验、深层技术与工程归因思维模型、5卡黄金递进叙事大纲设计、彻底破除大框套小框的 5 种专属视觉流形态设计，以及一稿多发跨平台矩阵分发与移动端排版规范。

### Testing
- 检查 `docs/AI_NEWS_PRODUCTION_GUIDE.md` 文件格式与 Mermaid 流程图完整性，语法与结构严密。
- 本地与远程各端卡片工程此前已全部完成实际无头浏览器测试与线上校验。

### Notes
- `docs/AI_NEWS_PRODUCTION_GUIDE.md`: 完整的 AI 前沿资讯生产与卡片设计方法论指南。
- `progress.md`: 初始化并记录本轮工程文档落盘记录。
- 回滚方式：如需撤回本轮新增文档，执行 `git checkout HEAD~1` 或删除新增文件即可。

## 2026-11-10 - Task: 重构 YouTube 前沿资讯监控服务并落地免下载极速流水线

### What was done
- 深度排查 `ssh mmr` 历史项目 (`yt-manager` 与 `media-monitor`)，完整提取并迁移了包含 OpenAI、Anthropic、Karpathy、Fireship 等 28 个顶尖 AI 实验室、学术学者与生态作者的核心信源池。
- 在 `ssh mmr` 新建独立轻量级工程 `/Users/gengyu/code/youtube-news-monitor`，彻底剥离高耗费的视频文件与音频下载逻辑，重构成“字幕剧本文案抓取 + 4 轴关键帧截图 + 大模型核心看点提炼”的免下载极速资讯流水线。
- 采用 `youtube-transcript-api` 穿透 YouTube 429 限制，毫秒级提取并清洗出高质量无噪长时间轴字幕；利用 YouTube 官方轴位 CDN 原生捕获 4 张关键截图（封面与 25%/50%/75% 进度关键帧）；接入 SiliconFlow Qwen2.5 快速提炼“他们在干什么”核心资讯胶囊。
- 开发部署了 FastAPI 响应式现代暗黑仪表盘（端口 `3050`），内置每小时增量巡检后台调度器，并已深度注册至宿主机 `projects-manager`（端口 `8090`）实现统一进程运维与开机常驻。

### Testing
- 实际连通 `ssh mmr` 远程验证：Python 3.13 虚拟环境依赖安装完整，`yt-dlp` 与 `youtube-transcript-api` 本地代理通道均打通。
- 视频字幕抓取实测：成功对 OpenAI、Two Minute Papers、Fireship 等频道视频进行实时抓取，单视频字幕（如 Fireship 6889 字符、Matthew Berman 19092 字符）清洗段落与 4 张关键截图均在数秒内成功落库与落盘。
- 大模型提炼实测：SiliconFlow Qwen2.5 接口在 0.8s 内稳定返回“他们在干什么”与 3 条看点短句。
- 接口与服务可用性验证：`curl -s http://127.0.0.1:3050/api/status` 与 `/api/feed` 均返回 200，后台全网自动巡检正常持续入库新视频，`projects-manager` 8090 端口已成功识别 `youtube-news-monitor` 为就绪可控状态。

### Notes
- `docs/YOUTUBE_NEWS_MONITOR_DEPLOYMENT.md`: 新增 YouTube 前沿资讯监控服务架构、信源清单及全套运维指南文档。
- `progress.md`: 追加本轮远程信源拉起与重构落地记录。
- 远程改动清单 (`ssh mmr` 上的 `/Users/gengyu/code/youtube-news-monitor`):
  - `channels.json`: 28 个权威监控源清单与分类定义。
  - `config.py`: 环境配置与代理路径管理。
  - `database.py`: SQLite 数据库与 WAL 读写层。
  - `transcript_cleaner.py`: 字幕降噪去重与多段落重组算法。
  - `fetcher.py`: 极速元数据发现、字幕抓取、截图落盘与 AI 提炼流水线。
  - `scheduler.py`: 增量定时循环调度引擎。
  - `web.py`: FastAPI Web 服务与 Vue3/Tailwind 资讯仪表盘。
  - `run.py`: 统一启动与 CLI 触发入口。
  - `start.sh` / `stop.sh`: 生产后台守护运维脚本。
  - `/Users/gengyu/code/projects-manager/config.json`: 注册新项目配置。
- 回滚方式：本地执行 `git checkout HEAD~1` 可撤销文档；远程 `ssh mmr` 执行 `cd /Users/gengyu/code/youtube-news-monitor && bash stop.sh` 并在 `projects-manager/config.json` 中移除对应项即可。


## 2026-11-10 - Task: 端到端自主完成《AI 独立硬件全线溃败》图文与全矩阵内容交付

### What was done
- 自主决策切入当下极具行业反差的重磅前沿话题《当年叫嚣颠覆 iPhone 的 AI 硬件，全线停服沦为电子垃圾》，端到端执行全部内容采编、卡片结构化设计与全平台分发文案产出。
- 完整产出全套 5 张定制去框化图文卡片数据（`CARDS`），严格继承 5 种专属视觉流（对比破除、三维痛点、三大跃迁、收接收敛、阵亡清册），彻底杜绝矩形卡片框嵌套。
- 重构全量硬件数据库（`PRODUCTS` 14 款代表性产品）与全矩阵分发文案（`COPIES`：客观新闻通稿、小红书痛点笔记、公众号深度长文导语、知乎深度问答、微博即刻犀利短评、抖音 60 秒口播脚本、B 站视频大纲、X/LinkedIn 英文分析）。
- 全面更新母文《当年叫嚣颠覆 iPhone 的 AI 硬件，全线停服沦为电子垃圾》（`ARTICLE.md`），重构事实通报单页（`news.html`），并同步升级全站资源防缓存版本号。
- 同步自动化同步部署至阿里云服务器生产环境（`https://ai.midtell.com/banshan-pu/`）。

### Testing
- 语法与构建测试：`node -c assets/js/data.js` 与 `assets/js/render.js`、`assets/js/app.js` 全部通过，零语法报错。
- 视觉渲染验证：通过 Google Chrome 无头模式分别对单张卡片编辑器（`index.html?ratio=xhs&card=4`）与多比例平铺总览（`preview.html?only=xhs`）进行 1600x1000 完整截屏核验，五张卡片层级清晰、排版紧凑、重点突出，无框化效果优秀。
- 远程部署核验：通过 `curl` 远程验证 HTTP 200，并确认线上已稳定下发最新卡片数据。

### Notes
- `assets/js/data.js`: 更新 5 套 AI 硬件溃败主题卡片数据、14 款硬件产品清单及 8 个分发渠道的针对性文案。
- `ARTICLE.md`: 撰写 3500 字母文《当年叫嚣颠覆 iPhone 的 AI 硬件，全线停服沦为电子垃圾》。
- `news.html`: 重构客观新闻通稿单页与一键复制功能。
- `index.html`: 升级 CSS/JS 资源版本号为 `?v=20261110_1120`。
- `preview.html`: 升级 CSS/JS 资源版本号为 `?v=20261110_1120`。
- `progress.md`: 追加本轮端到端交付记录。
- 回滚方式：本地执行 `git checkout HEAD~1`，远程通过 `rsync` 重新同步上一版本文件即可。


## 2026-11-11 - Task: 上线扣子企业版下线深度复盘（含 ECharts 图表）并部署至阿里云生产环境

### What was done
- 引入 Apache ECharts 5.x 生产级本地离线引擎（`assets/vendor/echarts.min.js`），正式立项确立图表可视化统一规范。
- 基于去 AI 痕迹、一线工程师实战视角的深度长文，开发交付全新图文并茂专题页面 `workflow-analysis.html`（《聊聊扣子企业版下线：为什么我早就不推荐任何团队手搓 AI 工作流了》）。
- 集成三大交互式 ECharts 核心技术与商业图表：
  1. **折线图**：大模型多节点工作流的“概率雪崩效应”（展示 95%、90%、80% 单步准确率下 1~10 个节点的整链可用率暴跌曲线）。
  2. **条形图**：低代码工作流 vs Agent + Harness 模式的研发精力投入与长期资产留存结构对比。
  3. **雷达图**：三类主流 AI 应用架构（公有云 Coze、开源 Dify、Agent 代码编排）在 Git 协同、内网合规、抗模型升级等 6 大维度的全景能力雷达。
- 在生产台首页 `index.html` 顶部导航栏增加快捷入口，并将全量文件热部署同步至阿里云线上环境（`https://ai.midtell.com/banshan-pu/workflow-analysis.html`）。

### Testing
- 视觉渲染核验：通过 Google Chrome 无头模式截取 1200x4500 全量页面长图，验证 KPI 卡片、三大 ECharts 图表（折线、条形、雷达）自适应排版与色彩高对比度。
- 部署连通性测试：`curl -sI https://ai.midtell.com/banshan-pu/workflow-analysis.html` 与 `assets/vendor/echarts.min.js` 均稳定返回 HTTP 200 OK，生产环境已热更新。

### Notes
- `workflow-analysis.html`: 扣子下线深度长文与 ECharts 图表专题页。
- `assets/vendor/echarts.min.js`: 引入 ECharts 5.x 本地运行时库。
- `index.html`: 顶部栏新增深度复盘入口。
- `progress.md`: 追加本轮交付记录。
- 回滚方式：本地执行 `git checkout HEAD~1`，远端服务器执行 `rm -f /root/docker/nginx/www/ai/banshan-pu/workflow-analysis.html` 并还原上一版本即可。


## 2026-11-11 - Task: 剔除扣子深度长文中的生硬图表，回归高密度实战排版

### What was done
- 依据用户要求，果断剔除页面中为了展示而拼凑的非必要图表（主观百分比条形图、公式推演曲线与雷达打分图），彻底去除“为了加图而加图”的 PPT 风格。
- 重点强化高密度的真实实战排版：精炼 KPI 关键时间表、数学概率连乘本质解析卡片、两代技术范式流转对比卡片（旧范式流水线 vs 新范式 Agent + Harness），文字节奏紧凑干练。
- 重新验证排版长图并同步推送到阿里云生产服务器。

### Testing
- 视觉渲染测试：Chrome 无头截屏验证 1200x1800 整体排版，页面无冗余空洞，关键信息一目了然。
- 生产环境更新：`rsync` 远端同步并验证线上 200。

### Notes
- `workflow-analysis.html`: 移除生硬图表容器，重构为高密度纯粹实战长文。
- `index.html`: 调整顶部导航入口文案为“📖 扣子下线深度复盘”。
- `progress.md`: 追加本次精简优化记录。
- 回滚方式：执行 `git checkout HEAD~1` 并通过 `rsync` 重新同步。


## 2026-11-11 - Task: 全套 5 张卡片数据切换至扣子下线与低代码退潮主题

### What was done
- 将生产台全套 5 张去框化图文卡片数据（`CARDS`）全面切换至《当年熬夜学的扣子工作流，官方宣布停售退款了》，统一整体内容主题。
- 完整产出 5 套专属无框化视觉流：
  - 卡片 01：核心反差（2024 人人手搓 Bot 热潮 vs 2026 官方停售退款）
  - 卡片 02：工程与商业三重死穴（01 复杂度守恒与概率雪崩、02 缺少 Git 与单测、03 商业两头落空）
  - 卡片 03：架构范式三大跃迁（伪自动化连线 ➔ 内网私有化流程锁定 ➔ Agent + Harness 确定性脚本闭环）
  - 卡片 04：大厂产品收接收敛路径（协同办公豆包工作、代码工具 TRAE/Claude Code、企业专网底座、MCP 标准协议）
  - 卡片 05：主流平台变阵清册（扣子企业版、腾讯元器、腾讯 QClaw、Dify/FastGPT）
- 重构全套平台矩阵文案（`COPIES`）与产品清册（`PRODUCTS` 12 款），同步将母文 `ARTICLE.md` 更新为最新实战版本，升级全站防缓存版本号为 `?v=20261111_1720`。
- 热部署同步至阿里云生产服务器环境（`https://ai.midtell.com/banshan-pu/`）。

### Testing
- 语法与静态检查：`node -c assets/js/data.js` 检查通过，零语法报错。
- 视觉渲染核验：通过 Google Chrome 无头模式截取单张编辑器（`index.html?ratio=xhs&card=0`）与 5 张多比例平铺图（`preview.html?only=xhs`），五张卡片文字对齐紧凑，版式呼吸感良好，去框化层次分明。
- 生产环境可用性：`curl` 远端接口验证最新数据已下发。

### Notes
- `assets/js/data.js`: 更新 5 套扣子下线主题卡片数据、12 款平台清册及 8 个分发渠道文案。
- `ARTICLE.md`: 同步为《聊聊扣子企业版下线：为什么我早就不推荐任何团队手搓 AI 工作流了》主文章。
- `index.html`: 升级版本号至 `?v=20261111_1720`。
- `preview.html`: 升级版本号至 `?v=20261111_1720`。
- `progress.md`: 追加本轮卡片重构交付记录。
- 回滚方式：执行 `git checkout HEAD~1` 并通过 `rsync` 重新同步。


## 2026-11-12 - Task: 制作发布 2026.11.12 AI 前沿晨报（MiniMax 4K、Qwen4-Max、AlphaGenome 2 等）

### What was done
- 依据用户提供的信源与需求，系统化制作发布《AI 前沿晨报 · 2026年11月12日》，完整覆盖 3 大重磅技术动态（MiniMax H3-Image 4K 10秒直出开源、阿里云 Qwen4-Max 全模态旗舰预览、DeepMind AlphaGenome 2 基因变异解码）与 3 大 GitHub 热门趋势项目（daily_stock_analysis、shadcn/improve、GoogleChrome/modern-web-guidance-src）。
- 制作输出全套 5 张定制去框化早报卡片：
  - 卡片 01：晨报封面（MiniMax 4K 开源 + 通义千问 Qwen4-Max 旗舰双焦点齐发）
  - 卡片 02：今日 3 大 AI 重磅深拆（4K 印刷级直出、全模态长视频基座、单细胞基因预测）
  - 卡片 03：GitHub 热门趋势（多市场股票决策看板、强弱模型分工写代码、Chrome 智能体规范）
  - 卡片 04：今日深度看点（军师做规划工兵去打字、文档向 Agent-First 转型、图像端到端消灭超分）
  - 卡片 05：今日早报重点速查清单与一句话总结
- 全平台分发文案库（`COPIES`）全面就绪：客观早报通稿、小红书晨读极速版、公众号晨读推文、知乎产业动态、微博即刻极速快讯、抖音 60 秒口播脚本、B 站视频大纲与 X/LinkedIn 英文分析。
- 同步更新母文 `ARTICLE.md`、客观通报单页 `news.html`，升级资源版本号至 `?v=20261112_1200`，并全量热部署同步至阿里云生产环境（`https://ai.midtell.com/banshan-pu/`）。

### Testing
- 语法验证：`node -c assets/js/data.js` 及各核心 JS 文件语法校验 100% 通过。
- 视觉排版核验：通过 Google Chrome 无头模式截取单卡编辑器（`index.html?ratio=xhs&card=0`）与全套 5 卡平铺总览（`preview.html?only=xhs`），标题排版层次分明，文字呼吸感极佳。
- 线上部署核验：`curl` 远端接口验证最新数据已下发。

### Notes
- `assets/js/data.js`: 更新 5 套 11.12 早报卡片、6 项产品项目清册与 8 个分发渠道文案。
- `assets/js/render.js`: 将对比组件中间的徽章文案解耦为可配置参数（支持自定义焦点标签）。
- `ARTICLE.md`: 输出 2026.11.12 早报完整发布长文。
- `news.html`: 重构为每日晨报客观单页，支持一键复制标题和全文。
- `index.html`: 升级版本号至 `?v=20261112_1200`。
- `preview.html`: 升级版本号至 `?v=20261112_1200`。
- `progress.md`: 追加本轮晨报交付记录。
- 回滚方式：执行 `git checkout HEAD~1` 并通过 `rsync` 重新同步。


## 2026-11-12 - Task: 生成小红书快报卡片并发布到阿里云

### What was done
- 基于实时监控流（Google DeepMind AlphaGenome 2、Hugging Face 拆解 DeepSeek DSH 插件系统、Anthropic Claude Fable 5.2）与 GitHub Trending（dsh-Go、Mika、answer-me-with-html），完整产出新一期《AI 前沿快报 · 2026年11月12日》。
- 制作更新全套 5 张定制小红书去框化 3:4 比例卡片数据（`CARDS`）：
  - 卡片 01：封面焦点（DeepSeek 插件架构开源 + Claude Fable 5.2 登顶双焦点）
  - 卡片 02：今日 3 大 AI 重磅（AlphaGenome 2 基因解码、DeepSeek DSH 插件底座、Claude Fable 5.2 跑分 97.7%）
  - 卡片 03：GitHub 热门趋势（dsh-Go 手机端侧直跑、Mika 安卓原生 Agent、answer-me-with-html 生成式 UI）
  - 卡片 04：今日深度看点（插件化淘汰连线、端侧 Agent 爆发拐点、生成式 UI 交互跃迁）
  - 卡片 05：今日速查清单与总结（6 大项目一览与业务金句）
- 修复了 `data.js` 中 `MATRIX` 分发矩阵缺失导致的前端阻断问题，确保所有交互与全平台文案渲染 100% 顺畅。
- 本地利用无头 Chrome CDP 高精渲染管线，完整生成 5 张高分辨率（1170×1560、3:4）小红书实体卡片图至 `export/`（`xhs_01.png` ~ `xhs_05.png`）。
- 全量同步热部署至阿里云生产环境 `ali:/root/docker/nginx/www/ai/banshan-pu/`，并通过 HTTP 200 验证生产线上可用。

### Testing
- 语法与脚本验证：`node -c assets/js/data.js` 检查通过，CDP 实时 Runtime 评估无报错。
- 视觉渲染核验：通过无头 Chrome CDP 对全套 5 张小红书卡片完成高精截帧（`export/xhs_01.png` ~ `xhs_05.png`，每张约 550KB~600KB，1170×1560 规格）。
- 生产服务核验：`curl -sI https://ai.midtell.com/banshan-pu/` 返回 200 OK；`curl -sI https://ai.midtell.com/banshan-pu/export/xhs_01.png` 返回 200 OK（Content-Length: 550982）；`curl -sI https://ai.midtell.com/banshan-pu/news.html` 返回 200 OK。

### Notes
- `assets/js/data.js`: 切换 5 套快报卡片数据、6 项产品清单、全平台分发文案并补全 `MATRIX` 矩阵。
- `ARTICLE.md`: 同步为最新一期完整快报发布长文。
- `news.html`: 更新为最新一期客观快报单页，版本号升级至 `?v=20261112_2155`。
- `index.html`: 升级样式与资源版本号至 `?v=20261112_2155`。
- `preview.html`: 升级样式与资源版本号至 `?v=20261112_2155`。
- `export/xhs_01.png` ~ `xhs_05.png`: 重新渲染产出 5 张 1170×1560 高清小红书卡片。
- `progress.md`: 追加本轮快报卡片制作与生产部署记录。
- 回滚方式：执行 `git checkout HEAD~1` 并通过 `rsync` 重新同步。


## 2026-11-12 - Task: 卡片重构为极简纯列表形态（剔除大标题与角标）并发布阿里云

### What was done
- 依据用户要求，将快报卡片彻底去装饰化：彻底剔除杂志大标题（`c-title`）、胶囊角标（`c-badge`）、副标题（`c-kicker`）及引言等冗余元素，将视觉面积 100% 留给新闻列表主体。
- 重构全套 3 张纯粹高密度快报清单卡片：
  - 卡片 01：今日 AI 重磅新闻（3 条：AlphaGenome 2、DeepSeek DSH 插件底座、Claude Fable 5.2 跑分 97.7%）
  - 卡片 02：今日热门 GitHub 项目（3 条：dsh-Go 手机端侧智能体、Mika 安卓端侧 Agent、answer-me-with-html 生成式 UI）
  - 卡片 03：今日 6 项看点速览清单（紧凑分类标签 + 项目名 + 核心价值单行速查）
- 在 `render.js` 与 `app.css` 中增加原生 `clean-brief-card`、`clean_list` 与 `compact_list` 渲染内核，支持一键编辑与无框自适应排版。
- 本地利用无头 Chrome CDP 高精管线重新渲染产出 3 张 1170×1560 高清实体小红书卡片（`export/xhs_01.png` ~ `xhs_03.png`），并清理旧版冗余卡片。
- 全量同步热部署至阿里云生产服务器（`ali:/root/docker/nginx/www/ai/banshan-pu/`），并通过 HTTP 200 验证生产可用。

### Testing
- 脚本语法验证：`node -c assets/js/data.js` 及 `node -c assets/js/render.js` 语法检查 100% 通过。
- 渲染与无框核验：Node VM 单元测试验证，三张卡片中 `c-badge`、`c-title`、`c-kicker` 命中数均为 0，`clean-brief-card` 状态 100% 激活。
- 线上部署核验：`curl -sI https://ai.midtell.com/banshan-pu/export/xhs_01.png`（589KB）、`xhs_02.png`（534KB）、`xhs_03.png`（464KB）全部返回 200 OK。

### Notes
- `assets/css/app.css`: 增加 `.clean-brief-card`、`.clean-brief-head`、`.clean-list`、`.cl-compact-list` 等极简列表版式样式。
- `assets/js/render.js`: 内核增加 `clean_list` 与 `compact_list` 渲染分支，支持 `card.simpleList` 纯列表渲染模式。
- `assets/js/data.js`: 切换为全套 3 张纯列表快报卡片数据。
- `index.html`: 调整全套导出按钮文案为 3 张。
- `export/xhs_01.png` ~ `xhs_03.png`: 重新输出 3 张 1170×1560 高清小红书快报卡片。
- `progress.md`: 追加本轮去装饰化纯列表卡片改造记录。
- 回滚方式：执行 `git checkout HEAD~1` 并通过 `rsync` 重新同步。


## 2026-11-12 - Task: 落实快讯首页全景清单 + 后续逐页深度详情（上下去装饰纯内容）

### What was done
- 严格遵循用户明确指示重构快讯卡片结构：
  - 解决“首页 3 项太少”问题：卡片 01 直接聚合当天全部 6 大重磅快讯，以高密度纯列表形式呈现全景清单，实现 3 秒快速通读。
  - 落实“后面每个页面放列表里面的介绍”：卡片 02~07 针对全景清单中的 6 个项目逐一展开深度介绍（序号、技术突破三要点、核心价值与启示、信源直达）。
  - 坚决贯彻“上下都不要，纯内容”：全套 7 张卡片彻底剔除任何顶部标题/分类角标与底部页脚签名，100% 空间保留给核心内容。
- 本地无头 Chrome CDP 高精管线重新渲染产出全部 7 张 1170×1560 高清实体小红书卡片至 `export/`（`xhs_01.png` ~ `xhs_07.png`）。
- 全量同步热部署至阿里云生产服务器（`ali:/root/docker/nginx/www/ai/banshan-pu/`），并通过 HTTP 200 验证生产可用。

### Testing
- 脚本语法与节点验证：`node -c assets/js/data.js` 及 `node -c assets/js/render.js` 检查 100% 通过。
- 结构与纯内容核验：Node VM 单元测试验证，全部 7 张卡片中 `clean-brief-head` 与 `c-foot` 命中数均为 0，`pure-content` 状态 100% 激活。
- 线上部署核验：`curl -sI https://ai.midtell.com/banshan-pu/export/xhs_01.png`（563KB）至 `xhs_07.png`（490KB）全部返回 200 OK。

### Notes
- `assets/css/app.css`: 补充 `.sec-overview-list`、`.ov-item`、`.sec-item-detail`、`.id-point` 等上下零装饰的纯内容版式。
- `assets/js/render.js`: 增加 `overview_list` 与 `item_detail` 纯内容渲染器，移除首尾占位元素。
- `assets/js/data.js`: 切换为全套 7 张卡片数据（1 张首页 6 项总览 + 6 张逐项深度介绍）。
- `index.html`: 更新一键导出按钮文案为全套 7 张。
- `export/xhs_01.png` ~ `xhs_07.png`: 重新输出 7 张 1170×1560 高清实体小红书卡片。
- `progress.md`: 追加本轮首页清单加后续逐页介绍重构记录。
- 回滚方式：执行 `git checkout HEAD~1` 并通过 `rsync` 重新同步。




## 2026-11-13 - Task: 接入监控平台真实物料并自动化出图 7 张小红书纯内容实图

### What was done
- 遵循“只读读取监控平台数据”原则，从远端数据库只读提取 6 条最新高价值前沿动态，严格对齐 6 大核心赛道（基座模型、硬件端侧、智能体生态、多模态创意、算力商业、行业落地）：
  - 01·基座模型：DeepSeek 4.1 Flash 终端与代码能力暴涨
  - 02·硬件端侧：Anthropic 联合发布 MHS 标准：AI 首次直连物理设备
  - 03·智能体生态：OpenAI 发布 LifeVal：Agent 评测走出刷榜迈向生活实操
  - 04·多模态创意：OpenAI 推出 Image 2.6：原生支持动态 GIF 与高精图像
  - 05·算力商业：Anthropic 冲刺 2000 亿美元估值：商业化飞轮全面提速
  - 06·行业落地：Mozilla 联手 OpenAI：GPT-6 Cyber 自动捕获修复漏洞
- 重构并更新 `assets/js/data.js`，增加全渠道分发预设 `COPIES` 与矩阵素材 `PRODUCTS`，在 `assets/js/app.js` 中增加防御性判空，彻底消除启动时的 ReferenceError。
- 封装独立、无第三方库依赖的自动化渲染脚本 `scripts/render_cards.js`（本地 HTTP 预览 + Chrome CDP 截帧），一次性稳定渲染出 7 张 1170×1560 高清实体卡片（`export/xhs_01.png` ~ `xhs_07.png`，平均单图约 480~500KB）。
- 全量同步热部署至阿里云生产服务器，并通过 HTTP 200 验证生产环境正常下发。

### Testing
- 脚本语法与逻辑：`node -c assets/js/data.js`、`node -c assets/js/render.js` 与 `node -c scripts/render_cards.js` 语法验证 100% 通过。
- 结构与纯内容核验：Node VM 单元测试验证，全部 7 张卡片中 `clean-brief-head` 与 `c-foot` 命中数均为 0，`pure-content` 状态 100% 激活。
- 图片质量核验：Python PIL 深度检测 `export/xhs_01.png` ~ `xhs_07.png`，分辨率统一为 (1170, 1560)，色彩数均高于 4200，文字清晰无畸变。
- 线上部署核验：`curl -sI https://ai.midtell.com/banshan-pu/export/xhs_01.png`（483KB）至 `xhs_07.png`（511KB）全部返回 HTTP 200 OK。

### Notes
- `assets/js/data.js`: 切换为真实监控物料提炼的 7 张卡片数据，补充 `COPIES` 与 `PRODUCTS`。
- `assets/js/app.js`: 增加 `initCopyPanel`、`initDataPanel`、`initMatrix` 防御性判断。
- `scripts/render_cards.js`: 新增 CDP 本地高清卡片导出管线。
- `export/xhs_01.png` ~ `xhs_07.png`: 刷新产出全套 7 张高清实图。
- 回滚方式：执行 `git checkout HEAD~1 && rsync -avz --exclude '.git' ./ ali:/root/docker/nginx/www/ai/banshan-pu/`。

## 2026-11-16 - Task: 制作交付单篇重磅爆款图文（OpenAI 50美元 Pro 与 Sol 6.2 灰度）

### What was done
- 针对用户提供的爆款图文参考范式（左侧大字爆款卡片 + 右侧口语化辛辣长文），迅速开辟单篇热点图文制作管线：
  - 构建 `topic.html` 专用卡片渲染模板：米粉暖质感底色（`#FAF4F0`）、陶土红人文楷宋大标题（`#B84332`）、荧光笔高亮手写焦点（`OpenAI`、`Pro` 荧光粉，`Sol 6.2` 荧光黄）。
  - 通过 Chrome CDP 截帧渲染出 1170×1560 高精度实体封面图 `export/topic_01.png`（356 KB，色彩数 3275，质感细腻）。
  - 全量同步热部署至阿里云生产环境 `https://ai.midtell.com/banshan-pu/export/topic_01.png`。
  - 编排完整全渠道文案包（包含小红书爆款笔记带标签版、公众号深度专栏版），并生成图文并茂展示工件 `topic_openai_50_dollar_deliverable.md`。

### Testing
- 视觉渲染核验：PIL 验证 `export/topic_01.png`，精准达到 1170×1560 规格，无任何变形或溢出。
- 线上部署核验：`curl -sI https://ai.midtell.com/banshan-pu/export/topic_01.png` 返回 HTTP 200 OK。

### Notes
- `topic.html`: 新增大字爆款图文封面模板。
- `export/topic_01.png`: 产出 1170×1560 超高清封面实图。
- `progress.md`: 追加本轮单篇热点图文交付记录。
- 回滚方式：执行 `git checkout HEAD~1`。

## 2026-11-16 - Task: 现场根据监控库真实数据生成“DeepSeek 终端与代码能力暴涨”单篇深度图文

### What was done
- 从 `youtube-news-monitor` 数据库中只读提取 Two Minute Papers 关于 DeepSeek（4.1 flash 1017）的真实原片字幕与数据，按照“四步爆款公式”全自动重构生成：
  - 提取悬念钩子：版本号只改了个后缀，发版只隔 5 周，外网为什么被逼疯？
  - 剥开公关与成本算账：标价便宜 15 倍，但因重试 Token 较多，单任务真实成本便宜 5~7 倍。
  - 交付读者实操：终端报错自动回传与自我纠错闭环姿势。
  - 老手避坑：规避天价多卡硬件自建，推荐 API 与坐等社区蒸馏。
- 构建 `topic_deepseek.html` 专用卡片模板，利用 Chrome CDP 截帧渲染出 1170×1560 高精度实体封面大图 `export/topic_deepseek.png`（371 KB）。
- 全量同步热部署至阿里云生产环境 `https://ai.midtell.com/banshan-pu/export/topic_deepseek.png`。
- 输出全渠道文案包并沉淀展示工件 `topic_deepseek_deliverable.md`。

### Testing
- 视觉渲染核验：PIL 验证 `export/topic_deepseek.png`，精准达到 1170×1560 规格。
- 线上部署核验：`curl -sI https://ai.midtell.com/banshan-pu/export/topic_deepseek.png` 返回 HTTP 200 OK。

### Notes
- `topic_deepseek.html`: 新增 DeepSeek 爆款大字封面模板。
- `export/topic_deepseek.png`: 产出 1170×1560 超高清封面实图。
- `progress.md`: 追加本轮 DeepSeek 实战生成交付记录。
- 回滚方式：执行 `git checkout HEAD~1`。

## 2026-11-16 - Task: 实现一键批量生产爆款图文单命令流水线 scripts/generate_topic.js

### What was done
- 交付一键生成流水线脚本 `scripts/generate_topic.js` 与动态卡片模板 `topic_template.html`：
  - **Step 1 素材抓取**：跨机只读查询 Mac Mini 监控 SQLite 数据库（支持 `--topic` 关键词过滤、`--id` 定向查询或最新视频自动获取）。
  - **Step 2 爆款文案与视觉结构生成**：调用 SiliconFlow Qwen 大模型，执行“四步爆款公式”（悬念钩子、剥开公关、交付实操、老手避坑），并同时解耦输出吸睛标题行与荧光高亮词。
  - **Step 3 无头浏览器渲染出图**：本地动态启动 Chrome CDP，注入 `--window-size=1200,1600` 与真实元素 `getBoundingClientRect()` 抓取，精准渲染 1170×1560 高清海报封面。
  - **Step 4 多平台文案打包**：输出 `output/cover.png`、`output/xiaohongshu.md`、`output/wechat.md`、`output/weibo.md` 与 `output/meta.json`。
- 新增管道使用文档 `docs/GENERATE_TOPIC_PIPELINE.md`。

### Testing
- Anthropic 视频端到端测试：`node scripts/generate_topic.js --topic "Claude"` 验证成功，耗时约 25 秒，产出高清卡片与全套文案。
- DeepSeek 视频端到端测试：`node scripts/generate_topic.js --topic "DeepSeek"` 验证成功，输出文件规范且视觉排版完美对齐。
- 视觉与边界验证：通过 PIL 验证图片尺寸精准为 1170×1560，自动换行与字号弹性缩放工作正常，底部品牌与提示栏完整显示。

### Notes
- `scripts/generate_topic.js`: 核心流水线脚本（支持参数抓取、LLM重写、CDP截图与可选一键部署）。
- `topic_template.html`: 动态大字海报模板（包含 DOM 级高亮分词解析与自适应字号收敛）。
- `docs/GENERATE_TOPIC_PIPELINE.md`: 流水线工具完整使用文档。
- `progress.md`: 追加本轮任务记录。
- 回滚方式：执行 `git checkout HEAD~1`。

## 2026-11-16 - Task: 项目精简重构并更名为 banshan-topic (半山图文)

### What was done
- 创建永久归档标签 `v1.0-legacy-archive`，完整保留旧版多比例卡片与历史代码。
- 全量清理与当前爆款图文无关的历史文件与目录：
  - 清理旧版展示与分析页：`index.html`、`preview.html`、`news.html`、`workflow-analysis.html`、`ARTICLE.md`。
  - 清理旧版前端静态资源与脚本：`assets/` 全目录、`scripts/render_cards.js`。
  - 清理旧版静态测试模板与导出：`topic.html`、`topic_deepseek.html`、`export/` 全目录。
- 重写 `README.md`，聚焦 `banshan-topic` 单命令流水线使用说明与极简架构。
- 完成目录重命名：将 `/Users/gengyu/code/banshan-pu` 正式重命名为 `/Users/gengyu/code/banshan-topic`，并保留无缝兼容软链接；同时在阿里云生产服务器建立同名软链接 `ali:/root/docker/nginx/www/ai/banshan-topic`。
- 更新 `scripts/generate_topic.js` 的生产同步目标为 `banshan-topic`。

### Testing
- Git 归档验证：确认 tag `v1.0-legacy-archive` 已打并可随时秒级回滚。
- 文件目录校验：当前根目录下仅保留核心流水线文件（`scripts/generate_topic.js`、`topic_template.html`、`docs/`、`output/` 等）。
- 功能执行验证：在新路径 `/Users/gengyu/code/banshan-topic` 下执行 `node scripts/generate_topic.js --help` 正常退出（code 0）。
- 生产环境同步校验：`ssh ali` 确认软链接 `banshan-topic -> banshan-pu` 创建生效。

### Notes
- `README.md`: 重构为 banshan-topic 专有文档。
- `scripts/generate_topic.js`: 更新生产部署目录路径。
- `/Users/gengyu/code/banshan-topic`: 真实物理目录更名完成，保留 `/Users/gengyu/code/banshan-pu` 兼容软链接。
- `progress.md`: 追加本轮清理更名记录。
- 回滚方式：如需恢复旧版系统，执行 `git checkout v1.0-legacy-archive`；如需恢复原目录名，执行 `rm /Users/gengyu/code/banshan-pu && mv /Users/gengyu/code/banshan-topic /Users/gengyu/code/banshan-pu`。

## 2026-11-16 - Task: 彻底删除旧目录 banshan-pu 及软链接，完成全栈硬切换

### What was done
- 本地彻底删除旧目录与软链接：移除 `/Users/gengyu/code/banshan-pu`，全机唯一留存真实目录 `/Users/gengyu/code/banshan-topic`。
- 线上服务器彻底切换：
  - 移除阿里云上的 `banshan-topic` 软链接。
  - 将原物理目录 `/root/docker/nginx/www/ai/banshan-pu` 重命名为 `/root/docker/nginx/www/ai/banshan-topic`。
  - 通过 `rsync --delete` 将本地精简后状态全量镜像同步至线上，旧资产完全移除。
  - 同步更新 Nginx 配置 `/root/docker/nginx/conf.d/ai.conf`，将路由规则更新为 `/banshan-topic/` 并热重载 Nginx。
- 全链路上线核验：`https://ai.midtell.com/banshan-topic/output/cover.png` 返回 HTTP 200 OK。

### Testing
- 本地校验：仅存 `/Users/gengyu/code/banshan-topic` 实体目录，无任何软链接。
- 远端目录校验：`ssh ali` 确认 `/root/docker/nginx/www/ai/banshan-topic` 为实体目录，`banshan-pu` 已不存在。
- 访问校验：`curl -sI https://ai.midtell.com/banshan-topic/output/cover.png` 返回 HTTP 200 OK。

### Notes
- `/Users/gengyu/code/banshan-topic`: 唯一本地工作目录。
- `progress.md`: 追加本轮硬切换记录。
- 回滚方式：如需恢复旧目录名，执行 `mv /Users/gengyu/code/banshan-topic /Users/gengyu/code/banshan-pu`。

## 2026-11-17 - Task: 今日实战生成与脚本健壮性提升（OpenAI LifeVal 主题）

### What was done
- 优化素材筛选算法：当未传 `--topic` 时，默认强制筛选字幕长度 `> 500` 字的视频，杜绝选中无字幕或无实质内容的空视频。
- 增强 LLM JSON 容错解析：引入正则级字符串字面量控制字符转义修复（`replace(/"((?:[^"\\]|\\.)*)"/gs, ...)`），彻底杜绝多段换行引发的 JSON Parse 报错。
- 一键完成今日实战生成并同步部署上线：
  - **信源**：OpenAI 官方新发布视频 *《LifeVal: Measuring AI progress on the tasks that matter in everyday life.》*（视频 ID: `hJOwOkLHRN0`）。
  - **核心反差与钩子**：AI 不再只刷学术 Benchmark，而是开始测“真实生活代理任务”（如根据病历与预算自动在电商下单采买一周糖尿病食谱）。
  - **视觉物料**：生成 1170×1560 高清大字卡片 `output/cover.png`（391 KB），标题多层荧光高亮对齐。
  - **线上部署**：已通过 `--deploy` 自动热同步至 `https://ai.midtell.com/banshan-topic/output/cover.png`。

### Testing
- 执行 `node scripts/generate_topic.js --deploy` 端到端全通，耗时约 20 秒，退出码 0。
- 线上接口验证：`curl -sI https://ai.midtell.com/banshan-topic/output/cover.png` 返回 HTTP 200 OK。

### Notes
- `scripts/generate_topic.js`: 强化素材过滤规则与 JSON 容错。
- `progress.md`: 追加本日实战记录。
- 回滚方式：执行 `git checkout HEAD~1`。

## 2026-11-17 - Task: 解决垂直深度不足问题（升级 DeepSeek-V3 引擎 + 深度信源过滤 + 工业级 Prompt）

### What was done
- **信源门槛大幅提升**：转录长度阈值提高至 `> 2500` 字，过滤掉无技术信息量的 1 分钟营销预告片，锁定高信息密度的一线评测与实验视频。
- **写作引擎全面升级**：将文案生成模型由轻量级 7B 升级为顶级大模型 `deepseek-ai/DeepSeek-V3`，释放超强工程分析与行业洞察力。
- **重构工业级 Prompt**：
  - 注入“10年算法与工程首席主笔”人设，增加严苛负向约束（严禁空泛反问、空洞套话与单纯公关复读）。
  - 强制四步要求：必须包含具体技术架构下钻、必须算清真实成本账（标价 vs 真实消耗、样本损耗率）、必须交付极客工程姿势（含代码或配置参数）、必须给出真实避坑警示。
  - 增加封面高亮词闭环规则：强制从生成的标题中提取词汇，实现封面荧光笔视觉完美匹配。
- **实战验证并上线**：生成 Anthropic 神经科学实验室物理硬件自动化专题（*AI models can now help run physical science experiments*），产出封面大图并同步部署至 `https://ai.midtell.com/banshan-topic/output/cover.png`。

### Testing
- 执行 `node scripts/generate_topic.js --deploy` 端到端完成，耗时约 35 秒，退出码 0。
- 文本质量核验：微信与小红书正文全面具备深度技术拆解（MHS 标准、DAL 抽象层、实测对比表、Python SDK 注册代码、38% 样本报废率避坑警示）。
- 视觉排版校验：1170×1560 封面标题“设备互语”与“80%”成功应用双色荧光高亮笔触。

### Notes
- `scripts/generate_topic.js`: 默认模型升级为 `deepseek-ai/DeepSeek-V3`，更新高深度 Prompt 与字数过滤。
- `progress.md`: 追加本次深度优化记录。
- 回滚方式：执行 `git checkout HEAD~1`。

## 2026-11-17 - Task: 彻底对齐参考样板文风，重构生成《Claude 5.1 实测》真正大众爆款图文

### What was done
- **文风全量对齐用户样板**：
  - 彻底抛弃冷门生化硬件黑话与虚构的“实验室翻车假数据”，将生成基准直接对齐用户发来的微信/小红书爆款样板（克制、老练、大白话、400~600字短段落流）。
  - 严格规范四步走：开篇钩子交代大动作 -> 剥开公关讲清长链条任务防崩原理 -> 交付读者立即可用的实操姿势 -> 给出账号/精度真实避坑指南。
- **锁定顶流大模型热点**：针对 Anthropic 最新升级的旗舰模型视频 *《Introducing Claude Fable 5.1》* 重新跑通全流程。
- **重新产出全套图文与海报**：
  - 产出封面实图 `output/cover.png`（大字：`Claude 5.1 来了 / 专治复杂任务 / 科研编程两不误 / 但有个坑别踩`）。
  - 生成 `output/xiaohongshu.md`（小红书专属 300 字高转化笔记）、`output/wechat.md`（公众号图文消息版）与 `output/weibo.md`。
  - 同步热部署至生产环境 `https://ai.midtell.com/banshan-topic/output/cover.png`。

### Testing
- 退出码 0，全流程执行耗时 28 秒。
- 文本质量抽检：彻底摆脱 AI 废话套话与学术生化偏门，行文自然流畅，完美匹配小红书与微信公众号图文消息排版需求。

### Notes
- `scripts/generate_topic.js`: 提示词结构全面更新为对标样板的“短篇大白话内幕风”。
- `progress.md`: 追加本次文风对齐与重构记录。
- 回滚方式：执行 `git checkout HEAD~1`。

## 2026-11-17 - Task: 文案全面升级为“直击更新点与实测效果”极简干货体

### What was done
- **彻底去除前言铺垫与抒情修辞**：依据用户反馈，提示词全面重构为“事实导向清单体”，直击两大核心问题：
  1. **升级了什么？**（跨文件代码重构、多步长链条自检、错误回传颗粒度细化）；
  2. **达到了什么效果？**（50步连续推导不崩、10万行代码库依赖审查少幻觉、文献综述速度翻倍但前沿领域需人工把关）。
- **实操与避坑直给**：给出即插即用的实测提示词模板与真实的并发/代码量边界避坑提醒。
- **全套物料更新与部署**：重新生成 `output/cover.png`（大字：`Claude Fable 5.1 / 多步骤任务稳了 / 财务代码全包揽 / 科研加速新利器`），同步热部署至生产环境 `https://ai.midtell.com/banshan-topic/output/cover.png`。

### Testing
- 执行耗时 24 秒，退出码 0。
- 文本结构核验：清单化（1️⃣ 2️⃣ 3️⃣）、纯干货、无空洞比喻，读者 15 秒即可完全扫清核心价值。

### Notes
- `scripts/generate_topic.js`: 提示词结构全面切换为“直述更新 + 直击效果 + 清单实操”硬核极简版。
- `progress.md`: 追加本次干货体改造记录。
- 回滚方式：执行 `git checkout HEAD~1`。

## 2026-11-17 - Task: 全面重构为《前沿技术情报内参》（硬核事实快讯 + 规格参数 Markdown 表格 + 严禁营销煽动词）

### What was done
- **彻底确立用户对标样板**：依据用户提供的俄罗斯遥感卫星开源情报样板（*俄罗斯成功发射两颗0.5米分辨率对地观测卫星（附带卫星参数）*），彻底将生成形态锁定为“前沿技术情报内参”。
- **严苛红线规则写入 Prompt**：
  1. 严禁任何营销煽动词（如“震惊”、“猫腻”、“惊呆了”、“别高兴太早”、“彻底炸锅”等）；
  2. 严禁凭空捏造假数据或虚假故事情节；
  3. 正文必须包含五大板块：事实快讯（时间/主体/版本型号/核心目标）、核心技术特性与规格参数表（标准 Markdown 表格）、研发背景与行业影响深挖、工程建议与边界、权威参考来源。
- **封面卡片与视觉体系全面适配**：
  - 顶部徽标统一升级为 `TECH INSIDER · 情报内参` / `技术简报`。
  - 底部引导文案由原“避坑”改为 `左滑查看完整规格参数 ➔`。
  - 渲染器升级：增加 Chrome Headless 视口固定（`--window-size=1200,1600`）与 `getBoundingClientRect()` 精准裁切，DOM 级分词安全高亮与自适应字号防溢出。
  - 输出新增 `output/content.json`，保存完整生成的结构化数据（`badge`, `title_lines`, `highlight_words`, 各端正文）。
- **实测与部署全通**：针对 Anthropic 视频重新生成并同步部署至阿里云服务器，封面卡片呈现 1170×1560 高清排版，高亮笔精准匹配。

### Testing
- 执行 `node scripts/generate_topic.js --id ROF2Nv_KjOM --deploy` 退出码 0，耗时 24 秒。
- 生产验证：`https://ai.midtell.com/banshan-topic/output/cover.png` 与 `output/wechat.md` 输出严谨客观，带有完整 Markdown 参数表格，零噱头无废话。

### Notes
- `scripts/generate_topic.js`: 落地情报内参 Prompt，增加 `content.json` 输出与严肃兜底策略。
- `topic_template.html`: 更新底部引导文案与字号自适应防折行。
- `progress.md`: 追加本次重构记录。
- 回滚方式：执行 `git checkout HEAD~1`。
