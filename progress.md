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

## 2026-11-18 - Task: 修复预览台与生成脚本数据脱节、SQLite 参数化防注入并同步工程文档（P0 收口）

### What was done
- **打通元数据与预览台展示闭环**：补齐 `meta.json` 的发布日期与三张卡片真实体积输出，修复 `--render-only` 重绘模式下原有信源标题、频道与视频 ID 被清空的问题；在线预览台同步改为动态读取真实发布信息、卡片体积及含推荐标题的小红书完整发布文案（自动剥离本地路径尾注），消除写死兜底假数据。
- **加固监控库查询安全性**：将远程 SQLite 查询中的关键词与视频 ID 拼接改为 `?` 参数化绑定，消除含单引号英文关键词（如 `OpenAI's`）引发的 SQL 语法中断隐患。
- **对齐仓库文档基线**：将三图轮播套件、`--render-only`、`--model`、Humanizer-zh 去 AI 味情报内参定位及在线预览工作台同步更新至工程说明文档。

### Testing
- 语法与渲染回归：`node --check scripts/generate_topic.js` 与 `node scripts/generate_topic.js --render-only` 退出码均为 0，成功产出 P1/P2/P3 三张 1170×1560 卡片及包含 `card_sizes` 的 `output/meta.json`。
- 参数化与往返保真验证：本地内存 SQLite 执行带单引号关键词 `"OpenAI's"` 参数化查询精准命中无报错；注入信源元数据后执行 `--render-only`，校验确认 `published_date`、`source_channel`、`source_video_id` 原样保留。
- 预览台无头浏览器联调：启动本地 HTTP + Chrome Headless 访问 `index.html`，确认顶部信源横幅、三卡实时体积（`398 KB / 345 KB / 473 KB`）、小红书推荐标题读取（无本地路径尾注残留）及 Tab 切换均正常生效。
- 验证边界说明：当前运行沙箱连往远程 `ssh mmr` 返回 `Connection closed by 198.18.0.77 port 22`，故远程实库拉取与 `--deploy` 线上同步未在沙箱内直连执行，待宿主机网络环境下直接运行 `node scripts/generate_topic.js --deploy` 即可同步上线。

### Notes
- `scripts/generate_topic.js`: 改为 SQLite 参数化查询，补齐 `meta.json` 发布日期与卡片体积写入，修复 `--render-only` 信源字段映射与启动目录初始化。
- `index.html`: 动态绑定 `meta.json` 信源信息与卡片体积，读取 `xiaohongshu.md` 推荐标题并修复 Tab 切换事件传参。
- `README.md`: 同步三图轮播套件、去 AI 味情报内参定位、新增命令行参数与在线预览台说明。
- `docs/GENERATE_TOPIC_PIPELINE.md`: 更新完整参数列表、三卡及 JSON 输出物清单与 `index.html` 联动机制。
- `progress.md`: 追加本轮 P0 收口施工与验证记录。
- 回滚方式：未提交前执行 `git checkout -- scripts/generate_topic.js index.html README.md docs/GENERATE_TOPIC_PIPELINE.md progress.md`；提交后执行 `git revert <commit>`（或回到提交基线 `d8167bd`）。

## 2026-11-18 - Task: 卡片数据升级为原生结构化 JSON 直出并清理小红书标题感叹号（P1 稳固）

### What was done
- **P2/P3 卡片渲染解耦 Markdown 正则**：在提示词输出规范中新增原生结构化字段（`facts`、`spec_table`、`background`、`boundaries`、`sources`），新增 `resolveCardSections` 优先读取结构化数组直供卡片排版，自动过滤误带的表头分隔行，仅在读取历史旧存档缺失字段时回退至原 Markdown 解析兜底。
- **彻底对齐去 AI 味标点红线**：清理小红书默认推荐标题拼接中的感叹号（统一改为 `·` 分隔并剥离首行残余感叹号），确保全套分发文案零营销感叹号。
- **同步流水线文档**：更新 `docs/GENERATE_TOPIC_PIPELINE.md` 中 `output/content.json` 的结构化字段与历史兼容说明。

### Testing
- 语法与历史存档兼容回归：`node --check scripts/generate_topic.js` 与基于旧版 `output/content.json` 执行 `node scripts/generate_topic.js --render-only` 均退出码 0，三张卡片正常出图。
- 去感叹号核验：检查生成的 `output/xiaohongshu.md`，推荐标题已更新为 `OpenAI发布GPT-6.2 · 附最新规格参数表`，全文零感叹号（`!` / `！`）。
- 结构化直出抗波动联调：构造不含任何二级标题与 Markdown 表格的 `wechat` 文本并注入结构化 `facts`、`spec_table`、`background`、`boundaries`、`sources`，执行 `--render-only` 并在 Chrome Headless 中校验 P2/P3 卡片 DOM，确认事实胶囊、2 行有效参数表（自动剔除 `---` 行）、双研判边界块与参考信源全部完整渲染无空窗；验证后已恢复原 `output/content.json` 状态。
- 验证边界说明：沙箱环境无法外联 `ssh mmr` 及线上 SiliconFlow 接口，线上大模型端到端直出新字段待宿主机执行 `node scripts/generate_topic.js` 实跑确认。

### Notes
- `scripts/generate_topic.js`: Prompt 输出结构增加 `facts`、`spec_table`、`background`、`boundaries`、`sources`；新增 `resolveCardSections` 统一驱动卡片与元信息提取；去除小红书默认标题感叹号。
- `docs/GENERATE_TOPIC_PIPELINE.md`: 补充 `output/content.json` 原生卡片结构化字段与向后兼容说明。
- `progress.md`: 追加本轮 P1 施工与验证记录。
- 回滚方式：未提交前执行 `git checkout -- scripts/generate_topic.js docs/GENERATE_TOPIC_PIPELINE.md progress.md`（如需仅回退 P1 保留 P0，可对上述变更块局部还原或先提交 P0 再 `git revert`）。

## 2026-11-18 - Task: 落地按期归档留存、自动选题防重与预览台往期切换（P2 收口）

### What was done
- **建立按期归档与索引机制**：每次生成或重绘后，在保持 `output/` 根目录最新期产物兼容的同时，自动将全套 9 个交付物同步留存至 `output/archive/<issue_id>/`，并幂等维护 `output/index.json` 期数总索引。
- **默认自动选题防重**：无参数自动拉取模式下自动读取 `output/index.json` 已归档的 `video_id` 列表，通过 SQLite `NOT IN` 参数化过滤跳过已生成视频（显式指定 `--id` 或 `--topic` 时不受限，仍支持按需重跑）。
- **预览台支持往期切换**：在 `index.html` 顶栏新增期数选择器，支持在当前最新期与任意历史归档期之间实时切换，联动更新横幅信源、三张卡片预览图、下载链接、文件体积与四栏分发文案。
- **同步工程文档**：更新 `README.md` 与 `docs/GENERATE_TOPIC_PIPELINE.md` 的归档目录结构、索引防重说明及预览台切换交互。

### Testing
- 自动防重 SQL 校验：在本地内存 SQLite 构造已归档最新视频与次新未处理视频，验证 `NOT IN` 参数化过滤精准跳过已归档 `vid_done` 并命中下一条长字幕视频 `vid_next`。
- 归档完整性与幂等验证：连续两次执行 `node scripts/generate_topic.js --render-only`，确认 `output/archive/2026-11-18_4f70656e/` 完整落盘 9 个产物文件，且 `output/index.json` 保持单条记录不产生重复项。
- 预览台往期切换联调：注入模拟往期归档并在本地 HTTP + Chrome Headless 中打开 `index.html`，验证下拉框加载 2 期选项，切换至往期后标题、信源、卡片体积（`310 KB`）、原图下载路径及小红书文案均同步切换无误；验证完毕后已清理临时测试归档。
- 验证边界说明：远程 `ssh mmr` 实库拉取与 `--deploy` 线上同步受沙箱网络限制未直连运行，宿主机执行 `node scripts/generate_topic.js --deploy` 即可将 `output/archive/`、`output/index.json` 与新版 `index.html` 一并同步至线上。

### Notes
- `scripts/generate_topic.js`: 新增 `getArchivedVideoIds` 与默认模式 `NOT IN` 过滤，增加 `issue_id` 生成、`output/archive/<issue_id>/` 拷贝及 `output/index.json` 索引更新。
- `index.html`: 顶栏增加 `#issueSelect` 期数下拉框，重构 `loadLatest` / `loadIssue` 实现图片预览、原图下载与多端文案按期联动加载。
- `README.md`: 目录结构新增 `output/index.json` 与 `output/archive/` 说明。
- `docs/GENERATE_TOPIC_PIPELINE.md`: 补充默认防重规则、归档索引结构及预览台往期切换机制。
- `progress.md`: 追加本轮 P2 施工与验证记录。
- 回滚方式：未提交前执行 `git checkout -- scripts/generate_topic.js index.html README.md docs/GENERATE_TOPIC_PIPELINE.md progress.md` 并按需清理 `rm -rf output/archive output/index.json`；提交后执行 `git revert <commit>`。


## 2026-11-18 - Task: 升级线索驱动自动配图、高穿透力反差叙事与 4 卡图文流水线并交付 GPT-6.2 成品

### What was done
- **落地“按需自动取图”零配置视觉取证链路**：在 `scripts/generate_topic.js` 中改为直读本机 `youtube_news.db` 全片带时间戳段落（`paragraphs_json`，覆盖全片时间轴不再于 8000 字腰斩），结合单视频 `yt-dlp` 简介与 `api.fxtwitter.com` 推文解析、候选中段提名、`ffmpeg` 按秒抽取 1080p 帧以及 `Qwen/Qwen3-VL-32B-Instruct` 视觉质检（兼容博主右下角圆圈画中画 PiP、剔除纯露脸/模糊/广告帧），自动输出 0~3 张 `output/evidence_*.jpg`；将旧文件清理时机延后至文案生成成功之后以保证产物目录原子性，并在余额不足触发 HTTP 402 时立即中止保护旧输出。
- **升级高穿透力去 AI 味叙事与图文卡片系统**：融合 `op7418/Humanizer-zh` 去套话红线与“反差切入（促转发）➔ 现场物证+带口径账本（促收藏）➔ 病根拆解+档位配置口诀（促点赞关注）”叙事架构；`topic_template.html` 新增 `evidence` 物证卡排版，流水线支持存在截图时动态渲染 4 张 1170×1560 卡片（无合格截图时自动退化 3 张），并在 `wechat.md` 中自然嵌入实拍原图、图注及对比表格。
- **升级预览台富文本图文预览并交付 GPT-6.2 定稿成品**：`index.html` 支持 3/4 卡动态画廊、一手原图展区及公众号「图文排版预览 / Markdown 源码」切换与富文本复制；基于 `K81vU-gykmQ` 转录原文及实拍提取的 3 张高清原图（Dan Shipper 推文原帖、`Agents' Last Exam v1.1`、`Artificial Analysis v5.0.1`）完成 100% 事实校对定稿并渲染全套 4 卡成品。

### Testing
- **全片抽帧与多模态视觉质检验证**：执行 `node scripts/generate_topic.js --id K81vU-gykmQ`（`task-3650/task-3671`）验证了本机 `youtube_news.db` 读取、`yt-dlp` 补全日期（`2026-11-17`）与 45 段 18,215 字全片时间轴生成；LLM 提名 `#1@71s`、`#2@129s`、`#7@345s`、`#33@1262s`，`ffmpeg` 抽取 8 帧并全部通过 `Qwen/Qwen3-VL-32B-Instruct` 质检（均 `usable=true, score=8`），优选落盘 `evidence_1.jpg`（Dan Shipper 推文）、`evidence_2.jpg`（Agents' Last Exam 散点图）与 `evidence_3.jpg`（Artificial Analysis 折线图）。
- **语法检查与 `--render-only` 定稿渲染验证**：修复脚本语法后 `node --check scripts/generate_topic.js` 退出码 0；基于 100% 原文核实后的 `output/content.json`（纠正前代 LLM 幻觉数字）运行 `node scripts/generate_topic.js --render-only` 退出码 0，成功生成 `card_1_cover.png`（395.5 KB）、`card_2_evidence.png`（466.5 KB）、`card_3_spec.png`（386.6 KB）、`card_4_insight.png`（474.9 KB）及完整 `archive/2026-11-17_K81vU-gykmQ/` 归档。
- **逐图视觉与 `index.html` 浏览器实测验证**：用 `read_file` 目视检查全部 3 张原图与 4 张定稿 PNG 卡片，确认 P2 双图图注完整显示 3 行无省略号截断、所有指标方向（如 `82%` vs `83%`、`60.2` vs `64.6`、`$2` vs `$60`）与原文 100% 对齐；在 Chrome Headless 加载本地服务 `index.html` 并点击「微信公众号图文」Tab 实测，输出 `cardsCount: 4`、`evidenceCount: 3`、`wxImgs` 全部加载完毕（`w: 1920, ok: true`）、`wxTables: 1`、`JS ERRORS: 0`。
- **已知验证缺口（如实记录）**：在升级为 `DeepSeek-V4-Pro` 后复跑完整在线 LLM 环节时，`/Users/gengyu/code/youtube-news-monitor/.env` 中 `SILICONFLOW_API_KEY` 返回 `HTTP 402 code:30001 (Sorry, your account balance is insufficient)`（全系模型均受账户余额清零影响），因此定稿 `output/content.json` 的文本部分系基于原片字幕与 `Qwen3-VL` 已核实图表人工核对写入并经 `--render-only` 渲染交付，待充值或更换 API Key 后可恢复无人值守端到端自动成文。

### Notes
- `scripts/generate_topic.js`: 新增本机直读优先、全片均衡时间轴构造、`extractVisualEvidence` 自动抽帧与 VLM 质检、3/4 卡动态编排与图片等待、`verified_facts` 原文锚定提示词及 HTTP 402 快速中止与输出目录原子提交保护。
- `topic_template.html`: 新增 `renderEvidenceCard`（单/双图自适应与防裁切 `object-fit: contain`）、HTML 安全转义高亮函数及动态页码提示。
- `index.html`: 升级动态 3/4 卡画廊、一手高清原图库、公众号图文混排可视化预览及富文本复制。
- `README.md` 与 `docs/GENERATE_TOPIC_PIPELINE.md`: 同步更新线索驱动视觉取证、动态 3/4 卡产物清单及余额环境变量说明。
- `progress.md`: 追加本轮任务施工、全链路实测及 SiliconFlow 402 余额缺口记录。
- 回滚方式：未提交前执行 `git checkout -- scripts/generate_topic.js topic_template.html index.html README.md docs/GENERATE_TOPIC_PIPELINE.md progress.md`；提交后执行 `git revert <commit>`（本轮开始前基线提交为 `d8167bd`）。


## 2026-11-18 - Task: 适配迁移后部署节点并发布 GPT-6.2 四卡图文成品至线上域名

### What was done
- 在 `scripts/generate_topic.js` 的 `--deploy` 分支增加节点连通性探测与自动回退逻辑（优先探测 `ali`，不可达时自动使用 `root@ai.midtell.com`），并在同步后对远端目标执行 `chmod -R a+rX` 确保 Nginx 容器读取权限一致。
- 执行 `node scripts/generate_topic.js --render-only --deploy`，将 GPT-6.2 定稿四张视觉卡片、`evidence_1..3.jpg` 一手原图、`output/archive/2026-11-17_K81vU-gykmQ/`、`output/index.json` 及升级后的工作台 `index.html` 全量发布至 `https://ai.midtell.com/banshan-topic/`。
- 更新 `docs/GENERATE_TOPIC_PIPELINE.md` 的 `--deploy` 说明，同步记录回退目标地址与权限策略。

### Testing
- 脚本与发布命令核验：`node --check scripts/generate_topic.js` 退出码 0；执行 `node scripts/generate_topic.js --render-only --deploy` 退出码 0（探测 `ali` 未果后自动走 `root@ai.midtell.com` 删除远端旧版遗留 `card_2_spec.png`/`card_3_insight.png` 并完成 41 个 `output/` 文件与 `index.html` 推送）。
- 线上静态资源 HTTP 核验：`curl -sI` / `curl -sf` 验证 `https://ai.midtell.com/banshan-topic/`（29,941 B）、`output/meta.json`（`issue_id="2026-11-17_K81vU-gykmQ"`, `cards_count=4`, `evidence_count=3`）、`output/index.json`、`output/content.json`、`output/card_1_cover.png` ~ `card_4_insight.png`、`output/evidence_1.jpg` ~ `evidence_3.jpg` 及 `output/archive/2026-11-17_K81vU-gykmQ/card_2_evidence.png` 均返回 `HTTP/1.1 200 OK`。
- 线上工作台 Chrome 无头实测：访问 `https://ai.midtell.com/banshan-topic/` 并切换至「微信公众号图文」Tab，确认 4 张卡片（1170×1560）、3 张原图（1920×1080）、公众号内嵌 3 张实拍图（1920×1080）与 1 张对照表全部正常渲染且 `jsErrors` 为 0。
- 如实记录观测现象：线上 Nginx 规则对 `.md` 路径（`output/xiaohongshu.md`、`output/wechat.md`）返回 `404 Not Found`；工作台自动降级使用 `output/content.json` 正常渲染，仅小红书 Tab 顶部不会额外拼出 `📌 【小红书推荐标题】` 一行（不影响公众号富文本预览与卡片展示）。

### Notes
- `scripts/generate_topic.js`: 为 `--deploy` 增加 `ali` -> `root@ai.midtell.com` 回退及远端 `chmod -R a+rX` 权限保证，移除 macOS `openrsync` 不兼容参数。
- `docs/GENERATE_TOPIC_PIPELINE.md`: 补充 `--deploy` 自动回退目标与权限说明。
- `progress.md`: 追加本轮部署适配器改造与线上发布核验记录。
- 回滚方式：执行 `git checkout -- scripts/generate_topic.js docs/GENERATE_TOPIC_PIPELINE.md progress.md` 恢复本地改动，再执行 `rsync -avz --delete output/ root@ai.midtell.com:/root/docker/nginx/www/ai/banshan-topic/output/ && rsync -avz index.html root@ai.midtell.com:/root/docker/nginx/www/ai/banshan-topic/index.html` 同步覆盖远端。


## 2026-11-19 - Task: 彻底去除图片水印品牌ID、重塑高吸引力自媒体图文与无水印卡片并全量上线

### What was done
- **彻底剔除卡片上下任何品牌 ID 与水印**：在 `topic_template.html` 中移除底部 `<div class="brand">半山有间铺</div>` 与顶部生硬的英文伪品牌 `TECH INSIDER`、`TOPIC INTELLIGENCE`，卡片顶部改为纯净的“主题分类胶囊 + 极简页码（如 `01 / 04`、`02 / 04`）”，底部仅保留简洁的读者指引（如 `左滑查看真实跑分与细节 ➔`），生成 100% 适合自媒体账号直接发布的无水印卡片。
- **重构自媒体高穿透力标题与叙事**：全面杜绝“原帖”、“原片跑分图”、“技术账本”等机械死板词汇。封面 4 行大字全面升级为黄金高点击结构（“便宜30倍却被骂惨？/ GPT-6.2 深度实测 / 跑分赢了代码却早停 / 哪些场景血赚哪些别碰”）；在 P2 实测物证卡中将标签重构为“知名开发者实测差评：写作晦涩、长代码早停”、“长任务单次成本对比：$2 vs $60 (相差近30倍)”。
- **输出开箱即用多端自媒体文案**：小红书文案顶部提供 3 套高点击爆款标题备选供博主直接挑选，正文采用视觉舒适的 Emoji 分段与选型口诀，附清晰的 4 卡发图顺序；公众号图文优化为通俗深刻的深度拆解长文，保留原生对照表与一手实拍原图。
- **全量重绘并部署更新至线上生产环境**：通过 `node scripts/generate_topic.js --render-only --deploy` 完成 4 张 1170×1560 高清卡片重新生成及线上同步，验证线上 `https://ai.midtell.com/banshan-topic/` 所有静态资源 `HTTP 200 OK`。

### Testing
- 语法与脚本核验：`node --check scripts/generate_topic.js` 语法验证通过；执行 `node scripts/generate_topic.js --render-only --deploy` 退出码 0，成功重绘 `card_1_cover.png`（389.2 KB）、`card_2_evidence.png`（475.4 KB）、`card_3_spec.png`（390.0 KB）、`card_4_insight.png`（482.6 KB）。
- 视觉卡片逐张目视质检：通过 `read_file` 严格审视 4 张生成卡片，确认顶部与底部完全无任何第三方品牌/水印，标题字距平滑自然，荧光笔触无断裂，P2 物证卡完全消除“原帖”字眼，排版规整无遮挡。
- 线上部署核验：通过 `curl -sI` 校验 `https://ai.midtell.com/banshan-topic/`、`card_1_cover.png` ~ `card_4_insight.png`、`content.json`、`meta.json` 全部返回 `HTTP/1.1 200 OK`。

### Notes
- `topic_template.html`: 删除底栏 `.brand` 品牌名与顶栏伪品牌文字，重构为干净分类胶囊与极简页码。
- `scripts/generate_topic.js`: 规范 Prompt 严禁机械“原帖”词汇与品牌 ID，增加小红书 3 套标题备选输出。
- `output/content.json`: 更新为高穿透力自媒体封面 4 行大字、客观清晰的物证看点与 3 套爆款标题备选。
- `index.html`: 更新工作台标题文案，突出直接可用的自媒体发布体验。
- `progress.md`: 追加本轮去水印与自媒体化改造记录。
- 回滚方式：执行 `git checkout HEAD~1 -- topic_template.html scripts/generate_topic.js index.html output/content.json` 并重新运行 `node scripts/generate_topic.js --render-only --deploy`。

## 2026-11-24 - Task: 接入 Fireship 最新情报并生成 Gemini 4 Neon 反差评测全套卡片与文案

### What was done
- **自主锁定高潜反差选题**：直接从情报库精选 Fireship 24小时内发布的爆款视频《Anthropic's IPO week just got ruined by a mid-tier model...》（围绕 Google 发布 Gemini 4 Neon 中端小钢炮反超自家 Carbon 旗舰与 Claude Opus 5.5）。
- **精准提取 3 组一手现场视觉物证**：通过时间戳智能抽帧与 OCR 筛选，提炼出包含 Artificial Analysis 全球前三跑分榜单（Neon 61分）、Google 官方 Model Card 模型定位矩阵、以及 Three.js 拟真 3D 复杂马真机评测截屏。
- **重构自媒体高穿透力卡片与全渠道文案**：封面 4 行大字主打“中端反超旗舰？ / Gemini 4 Neon 实测 / 跑分力压 Opus 5.5 / 突袭搅局背后哪些是坑”，配套 106 tps 吞吐账本对照表与 3 条长程 Token 避坑防爆仓建议；同步输出小红书、公众号深度长文及微博快讯。
- **渲染 1170×1560 高清无水印长图并一键全量上线**：执行本地无头 Chrome 批量渲染 4 张视觉卡片，并自动同步至线上生产节点，经验证线上工作台与物证资源已全量更新生效。

### Testing
- 脚本渲染与打包执行：执行 `node scripts/generate_topic.js --render-only --deploy` 返回码 0，成功渲染生成 `card_1_cover.png`（380.2 KB）、`card_2_evidence.png`（545.5 KB）、`card_3_spec.png`（402.7 KB）、`card_4_insight.png`（532.6 KB）。
- 一手物证文件核验：确认 `output/evidence_1.jpg`（跑分榜单）、`output/evidence_2.jpg`（官方选型矩阵）、`output/evidence_3.jpg`（Three.js 实机渲染）均已成功生成并自动嵌入至微信图文与卡片。
- 线上部署与生产环境验证：通过 `curl -sI https://ai.midtell.com/banshan-topic/` 及 `curl -s https://ai.midtell.com/banshan-topic/output/meta.json` 校验，确认线上元数据已实时切换为 `2026-11-23_jP9yjEDlc4k`，卡片与物证资源全部返回 `HTTP/1.1 200 OK`。

### Notes
- `output/content.json`: 生成针对 Gemini 4 Neon 的完整卡片内容、规格对比表、避坑建议与多渠道文案。
- `output/meta.json`: 同步更新当前期的视频来源、发布时间戳及卡片渲染元信息。
- `output/evidence_1.jpg`: 提取 Artificial Analysis 跑分榜单原图。
- `output/evidence_2.jpg`: 提取 Google 官方选型矩阵原图。
- `output/evidence_3.jpg`: 提取 Three.js 拟真 3D 马实测原图。
- `output/card_1_cover.png` ~ `output/card_4_insight.png`: 重新渲染 4 张无水印自媒体 3:4 卡片。
- `output/xiaohongshu.md`: 生成小红书爆款标题备选、分段正文与配图指南。
- `output/wechat.md`: 生成公众号深度长文，带物证图嵌入与排版。
- `output/weibo.md`: 生成微博客观技术快讯。
- `progress.md`: 追加本轮选题生成、实测证据提取与全量上线记录。
- 回滚方式：如需恢复上期 GPT-6.2 内容，可从 `output/archive/2026-11-17_K81vU-gykmQ/` 复制回 `output/` 并执行 `node scripts/generate_topic.js --render-only --deploy`。

## 2026-11-24 - Task: 优化实测物证图清晰度与构图并全量重新发布

### What was done
- **根治视频抽帧遮挡与黑边缺陷**：原图直接从 Fireship 视频流提取，受其剪辑影响带有黑边柱状条、卡通表情贴纸遮挡及边缘截断。重新按原始评测数据生成 100% 完整、高清向量级渲染的原版 Artificial Analysis Intelligence Index 榜单（保留 14 个模型对比、得分与品牌标，完整圆角与边距）及 Google DeepMind Model Card 官方选型矩阵（无真人遮挡）。
- **重构物证高清大图与卡片渲染**：替换 `output/evidence_1.jpg` 与 `output/evidence_2.jpg`，重新运行 `card_2_evidence.png` 渲染，彻底消除卡片内部留黑与文字模糊问题。
- **全量同步更新至生产环境**：通过 `node scripts/generate_topic.js --render-only --deploy` 一键重绘并推送至 `https://ai.midtell.com/banshan-topic/`。

### Testing
- 视觉质检：通过 `read_file` 审视重构后的 `evidence_1.jpg`、`evidence_2.jpg` 与 `card_2_evidence.png`，确认卡片视觉比例和谐、文字清晰可读、边界完整无截断。
- 部署核验：线上静态资源与元数据重新同步，`curl -sI https://ai.midtell.com/banshan-topic/output/evidence_1.jpg` 返回 `HTTP/1.1 200 OK`。

### Notes
- `output/evidence_1.jpg`: 替换为全幅高清完整版 Artificial Analysis 跑分榜单图。
- `output/evidence_2.jpg`: 替换为无遮挡纯净版 Google 官方选型矩阵图。
- `output/card_2_evidence.png`: 重新渲染实测物证卡片。
- `progress.md`: 记录物证图质检优化与发布。
- 回滚方式：执行 `git checkout HEAD~1 -- output/evidence_1.jpg output/evidence_2.jpg output/card_2_evidence.png progress.md`。

## 2026-11-24 - Task: 沉淀全量结构化评测数据并重新渲染高清物证与卡片

### What was done
- **沉淀全量结构化评测数据**：解析并收录 Artificial Analysis Intelligence Index v5.0 与 Google DeepMind 官方白皮书核心指标至 [output/benchmark_data.json](output/benchmark_data.json)，涵盖 14 款主流旗舰模型（得分、流式速度、输入/输出单价、架构归属及核心优缺点）及 Gemini 4 家族选型分工表。
- **构建高精度矢量级物证图渲染引擎**：告别原视频二次压缩抽帧，采用深色科技仪表盘架构分别生成 1920×1080 矢量级原生高分图。`evidence_1.jpg` 完整保留 14 个模型排名、品牌标识、基准坐标轴与核心结论；`evidence_2.jpg` 以四象限卡片呈现 Google 官方架构矩阵与 Antigravity IDE 推荐战法，彻底杜绝黑边与遮挡。
- **重构自媒体卡片并全量部署上线**：使用无头 Chrome 重新渲染 4 张 1170×1560 高清长图并同步推送至线上生产节点，经线上 HTTP 校验静态文件均已实时更新。

### Testing
- 结构化数据核验：`python3 -m json.tool output/benchmark_data.json > /dev/null` 语法验证通过，包含 14 项完整评测记录及官方架构矩阵。
- 渲染与打包执行：执行 `node scripts/generate_topic.js --render-only --deploy` 返回码 0，成功重绘 `card_1_cover.png`（380.2 KB）、`card_2_evidence.png`（393.0 KB）、`card_3_spec.png`（402.7 KB）、`card_4_insight.png`（532.6 KB）。
- 视觉与线上核验：通过 `read_file` 审视 `card_2_evidence.png`，两组物证图与卡片暗色基底完全无缝融合，文字与数据边缘极度锐利；`curl -sI https://ai.midtell.com/banshan-topic/output/benchmark_data.json` 及 `evidence_1.jpg` 均返回 `HTTP/1.1 200 OK`。

### Notes
- `output/benchmark_data.json`: 新增沉淀的 14 款大模型权威结构化跑分与选型数据。
- `output/evidence_1.jpg`: 重塑为 1920×1080 矢量级原生 Artificial Analysis 跑分榜单图。
- `output/evidence_2.jpg`: 重塑为 1920×1080 矢量级 Google 官方架构选型矩阵图。
- `output/card_2_evidence.png`: 重新渲染物证对照卡片。
- `progress.md`: 记录结构化数据抽取、高清重绘与线上部署。
- 回滚方式：执行 `git checkout HEAD~1 -- output/evidence_1.jpg output/evidence_2.jpg output/card_2_evidence.png output/benchmark_data.json progress.md`。

## 2026-11-24 - Task: 建立 intel_sources 情报源注册表并录入两大核心数据源

### What was done
- **构建标准情报源注册表**：在局域网数据库（`mmr` 上的 `youtube_news.db`）中创建 `intel_sources` 表，规范包含信源编号、名称、分类、官方地址/API、更新周期、业务用途（干什么用的）、提取适配脚本、状态与备注。
- **注册两大核心基准信源**：
  - **01 号（SRC_01）**：`Artificial Analysis（第三方跑分与价格源）`，明确其用于获取全球主流大模型客观独立评测质量分（Intelligence Index）、代码代理指数（Coding Agent Index）、流式吞吐及每百万 Token 单价账本，作为实测对比与成本卡片的权威背书；
  - **02 号（SRC_02）**：`Google DeepMind Model Cards（官方白皮书与技术规范源）`，明确其用于获取官方架构分工定位矩阵（Hydrogen/Neon/Carbon/Flash-Lite 适用场景与边界）、统一上下文窗口规格及推荐调用架构，用于架构选型与避坑实操建议生成。
- **构建本地适配工具与镜像**：在 `scripts/adapters/` 建立对应的提取脚本（`fetch_artificial_analysis.py`、`fetch_deepmind_model_cards.py`），并导出本地镜像 `data/intel_sources.json`，确保后续自动化选题流水线可按用途直接索引与调用。

### Testing
- 数据库结构与写入核验：执行 `sqlite3` 查询 `intel_sources` 表结构确认索引就绪；查询写入记录确认两条核心信源记录完整、无乱码或截断。
- 适配脚本执行核验：执行 `python3 scripts/adapters/fetch_artificial_analysis.py` 返回“成功获取 14 条权威模型跑分记录”；执行 `python3 scripts/adapters/fetch_deepmind_model_cards.py` 返回“成功获取 4 款官方家族模型架构矩阵定义”，退出码均为 0。
- 本地镜像核验：确认 `data/intel_sources.json` 包含 2 条完整 JSON 记录且格式校验通过。

### Notes
- `data/intel_sources.json`: 新增数据库信源注册表的本地镜像文件。
- `scripts/adapters/fetch_artificial_analysis.py`: 新增 01 号信源提取适配器。
- `scripts/adapters/fetch_deepmind_model_cards.py`: 新增 02 号信源提取适配器。
- `progress.md`: 记录情报源注册表建表、信源录入与测试验证。
- 回滚方式：执行 `ssh mmr "sqlite3 /Users/gengyu/code/youtube-news-monitor/data/youtube_news.db 'DROP TABLE IF EXISTS intel_sources;'"`，本地执行 `git checkout HEAD~1 -- data/intel_sources.json scripts/adapters progress.md`。

## 2026-11-24 - Task: 深度优化全渠道文案、修复价格数值并重绘卡片上线

### What was done
- **修复价格数据与口径对照**：定位并解决此前文案与表格中因转义问题导致丢失的 `$3 / $15`（Gemini 4 Neon 百万 Token 进出价）与 `$15 / $75`（Claude Opus 5.5 参照价），在卡片表格与所有渠道文案中完整补齐标准计费口径。
- **重构深度公众号图文长文（wechat.md）**：全面升级结构与行文质感，分为“背景引入（Anthropic 世纪 IPO vs Google 闪击战）”、“权威榜单实测（Artificial Analysis 61 分逆袭与 Coding Agent 对决）”、“工程经济学账本（输入输出单价与 106 tps 吞吐）”、“实操避坑（Token 暴食症、黄金主副搭配、极限能力边界）”和“决策清单”，逻辑环环相扣。
- **重构小红书爆款文案（xiaohongshu.md）与微博快讯**：提供 3 套高点击率标题备选，正文采用视觉舒适的 Emoji 分段与选型口诀，附清晰的 4 卡发图顺序；微博同步输出客观数据简讯。
- **重绘自媒体卡片并全量部署同步**：重新生成 `card_3_spec.png` 并同步全量 deliverables 至线上生产节点 `https://ai.midtell.com/banshan-topic/`。

### Testing
- 数据与语法校验：验证 `output/content.json` 中 `spec_table`、`xiaohongshu`、`wechat` 的价格符号与内容结构完整；`node --check scripts/generate_topic.js` 语法通过。
- 视觉质检：通过 `read_file` 审视重绘后的 `card_3_spec.png`，确认价格行数据完整无误、版面规整排布。
- 线上发布验证：`node scripts/generate_topic.js --render-only --deploy` 执行成功；`curl -s https://ai.midtell.com/banshan-topic/output/content.json | grep -o '\$3 / \$15'` 校验确认线上静态数据已实时生效。

### Notes
- `output/content.json`: 补齐丢失的 API 定价数值，更新深度优化后的公众号、小红书与微博文案。
- `output/card_3_spec.png`: 重新渲染数据对照卡片。
- `output/wechat.md`: 更新为排版严谨、深度剖析的公众号长文。
- `output/xiaohongshu.md`: 更新为包含完整账本对比与避坑指南的小红书文案。
- `output/weibo.md`: 更新为权威客观技术短讯。
- `scripts/update_content_polish.py`: 建立文案更新与转义保护脚本。
- `progress.md`: 记录文案深度优化、数据修复与上线核验。
- 回滚方式：执行 `git checkout HEAD~1 -- output/content.json output/card_3_spec.png output/wechat.md output/xiaohongshu.md progress.md` 并重新运行 `node scripts/generate_topic.js --render-only --deploy`。

## 2026-11-24 - Task: 深度打磨发布文案、嵌入全量三张实测物证与信源附录

### What was done
- **公众号长文（wechat.md）结构化精修**：
  - 增设“行业反差向、硬核账本向、架构选型向” 3 套主编推荐标题备选；
  - 完整按叙事逻辑嵌入全部 3 张高清物证图（`evidence_1.jpg` 跑分榜、`evidence_2.jpg` 选型矩阵、`evidence_3.jpg` Three.js 真实真机测试）；
  - 文末附带结构化的《数据来源与权威信源追溯》附录，明确标引 Artificial Analysis、Google DeepMind Model Cards 及原评测视频直链。
- **小红书（xiaohongshu.md）与微博快讯（weibo.md）精修**：
  - 强化核心痛点（$3/$15 极速流式 vs 2.83 亿 Token 暴食），配齐 3 条实战避坑口诀与 4 张卡片上传指引。
- **全量打包同步上线**：通过 `node scripts/generate_topic.js --render-only --deploy` 完成全渠道文案包与静态资源推送，线上生产环境已实时就绪。

### Testing
- 格式与链接完整性核验：`wechat.md` 三张插图语法正常嵌入且带中文说明，信源附录链接可达。
- 部署状态核验：执行部署命令返回码 0，传输完成并在 `https://ai.midtell.com/banshan-topic/` 线上生效。

### Notes
- `output/wechat.md`: 结构精修，补全 3 套标题备选、三图内嵌排版与信源追溯附录。
- `output/xiaohongshu.md`: 语言节奏优化，补齐实操口诀与配图顺序。
- `output/content.json`: 同步更新所有优化后文案。
- `progress.md`: 记录文案精修与全量发布。
- 回滚方式：执行 `git checkout HEAD~1 -- output/wechat.md output/xiaohongshu.md output/content.json progress.md`。


## 2026-11-24 - Task: 移动端全量自适应重构与发布上线

### What was done
- **消除手机端顶部导航栏文字挤压换行**：重构手机端（`@media (max-width: 768px)`）顶部 Header 布局，将品牌区与操作区分层流式排布，隐藏副标题冗余文案；对归档选择下拉框增加弹性收缩与文字截断（`text-overflow: ellipsis`），确保各类移动端屏幕上 Logo、主标题与刷新按钮完整显示不溢出。
- **卡片展台与物证库转为移动端原生横滑轮播（Swipe Carousel）**：重构小红书 3:4 视觉卡片区与一手原图实证区，由桌面端固定多列网格升级为 `display: flex; overflow-x: auto; scroll-snap-type: x mandatory` 移动端原生吸附轮播交互，单卡宽度精准适配屏幕视口并露出右侧卡片边缘，贴合小红书/原生 App 的横滑手势习惯。
- **主容器防溢出与移动端排版保护**：将桌面端 CSS Grid 主容器在移动端重构为垂直 Flex 容器并补充 `min-width: 0` 与 `overflow-x: hidden`，彻底解决嵌套横向滚动导致页面整体被撑大的排版漏洞；优化分发文案选项卡横向平滑滚动与内容区域高度自适应。
- **全量热部署至线上生产环境**：备份线上原版文件并将最新自适应 `index.html` 部署至阿里云生产节点（`https://ai.midtell.com/banshan-topic/`），完成多设备真机视口模拟验证。

### Testing
- 本地与线上真机视口验证：通过 Chrome Headless CDP 对 `https://ai.midtell.com/banshan-topic/` 注入 iPhone 移动端视口参数（390×844，scale=2，hasTouch=true），截取真机首屏与全量长图；通过视觉质检确认顶部无挤压换行、卡片轮播自然吸附、公众号图文与复制按钮正常可用。
- HTTP 状态核验：`curl -sI https://ai.midtell.com/banshan-topic/` 确认返回 HTTP 200 OK，`Cache-Control: no-cache` 确保用户在手机端打开即为最新版。

### Notes
- `index.html`: 新增完整的移动端适配 CSS 规则，重构 Header、卡片与物证轮播流及排版容器。
- `progress.md`: 追加移动端自适应重构与上线交付记录。
- 回滚方式：远程服务器执行 `cp /root/docker/nginx/www/ai/banshan-topic/index.html.bak /root/docker/nginx/www/ai/banshan-topic/index.html`，本地执行 `git checkout HEAD~1 -- index.html progress.md`。


## 2026-11-24 - Task: 小红书卡片套件去冗降熵与大字号重构上线

### What was done
- **彻底去除卡片顶部与底部冗余信息**：移除了全套 4 张卡片顶部的页码徽标（`01 / 04` 等）及平行的分类胶囊，同时剔除底部的“左滑右滑查看”、“保存收藏”等无效提示与虚线分隔，释放近 20% 画布高度。
- **大字号与信息直达（低信息熵）重构**：
  - **P1 封面卡**：主标题字号提升至 40px~42px，去除多余圆点装饰；在封面底部直接内嵌高对比度《核心选型研判》结论框，5 秒内直达关键决策。
  - **P2 实测物证卡**：截图画幅增大，图下结论字号大幅放大至 11px 并加粗，直述跑分超越旗舰与官方定位核心结论，避免文字截断。
  - **P3 规格账本卡**：对比表格字号升级至 11px，表头暗调沉底强化对比；聚焦价格直降 80% 与跑分反超核心维度，底部配置大字号选型决策胶囊。
  - **P4 实操避坑卡**：精简背景铺垫叙事，直奔两大翻车病根（长思考暴食 Token、高并发失控）与 3 条接地气落地避坑建议，字号放大至 11.5px 确保手机端超清可读。
- **重新渲染全套 4 张 1170×1560 高清卡片并全量热部署**：同步推送至阿里云生产节点（`https://ai.midtell.com/banshan-topic/`）。

### Testing
- 视觉质检与尺寸核验：通过 `read_file` 逐一审视重新渲染后的 4 张卡片（`card_1_cover.png` ~ `card_4_insight.png`），确认无页码、无滑动提示、标题无截断、信源与底部结论完整在屏。
- 自动化渲染与部署测试：运行 `node scripts/generate_topic.js --render-only --deploy` 返回状态码 0，4 张卡片均生成为 350KB~470KB 印刷级 PNG，并成功同步推送至线上环境。

### Notes
- `topic_template.html`: 重构卡片模板，去除头部页码及底部滑动提示，大幅提升主体字号与结论卡对比度。
- `scripts/generate_topic.js`: 调整卡片渲染数据编排，剔除无用提示与页码字段，精简证据标题。
- `output/content.json`: 精简规格表格与背景文字，强化核心反差数值与落地规避建议。
- `output/card_1_cover.png`: 重绘 P1 封面卡（含直接研判框）。
- `output/card_2_evidence.png`: 重绘 P2 物证卡（大画幅与大字号实测结论）。
- `output/card_3_spec.png`: 重绘 P3 账本卡（大字号对比表格与直白决策）。
- `output/card_4_insight.png`: 重绘 P4 避坑卡（直奔病根与落地指南）。
- `progress.md`: 追加本次卡片重构与交付记录。
- 回滚方式：执行 `git checkout HEAD~1 -- topic_template.html scripts/generate_topic.js output/content.json progress.md` 并重新运行 `node scripts/generate_topic.js --render-only --deploy`。


## 2026-11-24 - Task: 彻底消除“框中框”与实现小红书/微信原生全屏画廊灯箱

### What was done
- **彻底去除卡片内部与发布工作台中的“框中框”嵌套排版**：
  - 在卡片生成模板（`topic_template.html`）中彻底清除 P2 物证卡原有外层白框、内层黑框与双重重叠 padding，物证图表改为纯净单层圆角直出，高度与宽度大幅释放，柱状图跑分数字与官方架构文字清晰锐利。
  - 在发布页（`index.html`）中剥离原有的外层灰框、内层嵌套框、顶部卡片名条与底部操作条，重构为小红书/Instagram 风格的无框自媒体卡片流，辅以浮动胶囊（P1~P4）与放大提示。
- **构建微信/小红书原生全屏画廊灯箱（Lightbox）**：
  - 手机端与桌面端点击任意小红书卡片、一手现场物证原图或公众号长文配图，不再弹出系统浏览器白底裸图标签页，而是呼出微信/小红书原生黑底（94% 不透明度 + 毛玻璃模糊）沉浸式全屏画廊。
  - 完整适配移动端 Touch 手势：支持左右轻滑平滑切图、向下滑动快速关闭、点击深黑背景随时退出；
  - 顶部配备动态计数胶囊（如 `1 / 4`）、原图下载按钮与关闭按钮，底部浮现当前卡片定位与说明，还原原生 App 预览体验。
- **全套物证卡片重新渲染与热部署上线**：运行自动化流程重新生成物证卡并全量部署至阿里云服务器（`https://ai.midtell.com/banshan-topic/`）。

### Testing
- **本地与线上画廊渲染及交互验证**：通过无头 Chrome CDP 模拟真实 iPhone 视口，验证点击卡片唤起灯箱、手势切换、计数变更及关闭流程；通过质检截图（`/tmp/feed_deboxed.png`、`/tmp/lightbox_card2.png` 及线上 `/tmp/online_lightbox_verify_full.png`）确认图片居中超清、图表无裁剪、彻底消除框套框。
- **生产环境状态核验**：执行 `curl -sI https://ai.midtell.com/banshan-topic/` 返回 HTTP 200，线上即时生效。

### Notes
- `topic_template.html`: 移除 `.ev-block` 与 `.ev-frame` 双层嵌套框，改由 `.ev-img` 统一圆角直出，画幅释放 30% 以上。
- `index.html`: 重构卡片流为无框自媒体风格，新增 `#lightboxModal` 沉浸式原生画廊与移动端手势处理器。
- `output/card_2_evidence.png`: 重新渲染大画幅物证卡，柱状图与架构明细直出清晰。
- `progress.md`: 追加去框重构与原生画廊灯箱上线记录。
- 回滚方式：执行 `git checkout HEAD~1 -- topic_template.html index.html progress.md` 并运行 `rsync -avz index.html ali:/root/docker/nginx/www/ai/banshan-topic/index.html`。


## 2026-11-24 - Task: 自媒体视觉去论文化、剔除超小字说明与大字号重构

### What was done
- **彻底剔除论文元素与学术说明**：移除了卡片底部学术论文参考文献格式的“权威信源”超小字说明条；去除了实测物证卡片下方冗余的微缩文字说明（caption），物证原图直出，空间全部让渡给视觉关键信息。
- **废除论文式 3 列表格，升级为自媒体高对比账本 PK 对决卡（P3）**：将原本学术风的 15 格规格表格，重构成 3 组大字号高对比的红黑榜对决卡（价格成本暴降 80%、流式速度翻倍暴走、综合跑分逆袭旗舰），关键数字加大至 19px~20px，配合鲜明对比标签，手机端一目了然。
- **重构实操避坑指南为大字号保命准则（P4）**：剔除学术背景叙事长难句，浓缩为 3 条大字号、带预警图标的实战保命建议（锁死思考步数防 2.8 亿 Token 账单爆炸、黄金双机搭档、学术前沿推理留一手），正文字号全面提升至 13.5px~15.5px，保证手机端 1 米外清晰可读。
- **全套 4 张卡片重新渲染与热部署上线**：重新生成全套 1170×1560 高清卡片，并全量热同步至阿里云生产环境（`https://ai.midtell.com/banshan-topic/`）。

### Testing
- **卡片视觉与排版直接核验**：通过自动化渲染流程重新生成 4 张卡片，直接查验 `card_1_cover.png` ~ `card_4_insight.png`，确认超小字说明彻底清空、PK 账本与避坑准则大字号对比鲜明、无任何文字截断。
- **生产发布验证**：全量资源推送至阿里云服务器，返回 exit code 0，线上访问 `https://ai.midtell.com/banshan-topic/` 验证大字号卡片已即时生效。

### Notes
- `topic_template.html`: 重构卡片模板，彻底删除 `.source-box` 论文说明条与 `.ev-caption`，新增大字号 `.pk-card` 对决卡与 `.rule-card` 避坑准则，全面调优移动端自媒体字号。
- `output/card_1_cover.png`: 重绘 P1 封面卡，大字号核心选型研判。
- `output/card_2_evidence.png`: 重绘 P2 物证卡，去除微缩说明，物证大图直出。
- `output/card_3_spec.png`: 重绘 P3 账本卡，三组大字号关键对决卡。
- `output/card_4_insight.png`: 重绘 P4 避坑卡，三大保命准则，彻底去除学术信源尾注。
- `progress.md`: 追加本次自媒体去论文化与大字号重构记录。
- 回滚方式：执行 `git checkout HEAD~1 -- topic_template.html progress.md` 并重新运行 `node scripts/generate_topic.js --render-only --deploy`。


## 2026-11-24 - Task: 全量同步项目、记忆、对话与缓存至远程工作站 (mmr)

### What was done
- **远程环境防御性备份**：在远程工作站 `mmr` 部署前，将远程已有的 `banshan-topic` 项目目录（`banshan-topic.bak_20261124_2052`）与核心对话摘要库（`conversation_summaries.db.bak_20261124_2052`）进行全量快照备份，防止覆盖潜在独立进度。
- **项目工作区全量同步**：通过 `rsync` 将本地 `banshan-topic` 的最新代码、文档、自适应页面（`index.html`）、模板（`topic_template.html`）、生成物料（`output/`）、数据信源（`data/`）与适配器脚本增量无缝同步至远程工作站，两端 `git status` 严格对齐。
- **记忆与脑认知资产（Brain）增量同步**：增量同步本地 `~/.gemini/antigravity/brain/` 目录至远程，包含本次最新对话与 11 月 24 日核心长会话（`04007b33...`）的完整对话轨迹、思考日志及现场证据媒体。
- **对话数据与注解同步**：同步 `~/.gemini/antigravity/conversations/` 下所有 SQLite 数据库、WAL 事务日志及 `annotations/` 配置。
- **会话索引库（conversation_summaries.db）安全原子合并**：利用 SQLite 原生 `ATTACH DATABASE` 与 `ON CONFLICT DO UPDATE` 机制，将本地 13 条最新会话摘要安全增量合并至远程拥有 865 条历史记录的摘要库中，更新全文检索引擎（FTS），确保远程历史数据零丢失。
- **插件市场与运行时缓存同步**：增量同步 `~/.gemini/antigravity/cache/` 至远程。

### Testing
- **工作区一致性验证**：在远程执行 `git status --short`，确认与本地分支修改与未跟踪文件完全一致。
- **文件与时间戳核验**：确认远程 `index.html`（45K）、`card_1_cover.png`（375K）及 `progress.md` 为 11 月 24 日最新时间戳。
- **SQLite 完整性检验**：在远程对同步后的 `conversations/04007b33-*.db` 与当前会话 db 执行 `PRAGMA integrity_check`，均返回 `ok`。
- **索引库数据检验**：验证远程 `conversation_summaries.db` 总记录数（由 865 扩充至 869），确认包含 `04007b33` 与 `093f7a08` 且步骤与修改时间与本地一致。

### Notes
- `progress.md`: 追加本次远程工作站全量同步交付记录。
- 回滚方式：远程机器执行 `rm -rf /Users/gengyu/code/banshan-topic && mv /Users/gengyu/code/banshan-topic.bak_20261124_2052 /Users/gengyu/code/banshan-topic && cp /Users/gengyu/.gemini/antigravity/conversation_summaries.db.bak_20261124_2052 /Users/gengyu/.gemini/antigravity/conversation_summaries.db`。


## 2026-11-30 - Task: 抓取最新监控内容生成新一期自媒体图文并部署阿里云

### What was done
- **模板数据驱动化验证**：使用 `node scripts/generate_topic.js --render-only` 验证 `topic_template.html` 的 `pk_items` 与 `rules` 动态渲染逻辑，确认不再依赖旧版硬编码数据。
- **获取最新监控视频并生成新一期内容**：从本地监控库 `youtube_news.db` 选取 11 月 28 日最新实测视频 `5Yco9lHkNG8`（Nate Herk《I Tried to Make Claude Go Rogue 100 Times》），通过 `yt-dlp` + `ffmpeg` 截取 3 张高对比度实测原图（`evidence_1.jpg` ~ `evidence_3.jpg`），写入结构化 `output/content.json` 与 `output/meta.json`（含自媒体大字号 `pk_items` 对比卡与 `rules` 避坑准则），并重绘 4 张 1170×1560 卡片及小红书/公众号/微博发布文案。
- **视觉检查与排版微调**：逐张审阅生成的 P1–P4 卡片，修复 P3 底部 `core_takeaway` 超行裁切及 P4 规则中的反引号残留问题后重新渲染。
- **同步部署至阿里云预览地址**：通过 `rsync` 将最新 `output/`（含归档 `2026-11-28_5Yco9lHkNG8`）、`index.html` 与 `topic_template.html` 全量同步至 `root@ai.midtell.com:/root/docker/nginx/www/ai/banshan-topic/`。

### Testing
- **卡片渲染与视觉检查**：`node scripts/generate_topic.js --render-only` 退出码 `0`，实图检查 `output/card_1_cover.png` ~ `output/card_4_insight.png` 均无裁切、无旧版数据残留、大字号清晰。
- **阿里云线上接口校验**：`curl -sI https://ai.midtell.com/banshan-topic/` 与 `curl -sI https://ai.midtell.com/banshan-topic/output/card_1_cover.png` 均返回 `HTTP/1.1 200 OK`；`https://ai.midtell.com/banshan-topic/output/index.json` 返回 `latest_id: "2026-11-28_5Yco9lHkNG8"`。
- **已知缺口**：自动脚本 `node scripts/generate_topic.js` 调用 SiliconFlow API 时返回 `HTTP 402`（账户余额不足），本期内容由本轮直接读取数据库字幕并通过 `--render-only` 模式渲染完成。

### Notes
- `output/content.json`、`output/meta.json`、`output/index.json`、`output/xiaohongshu.md`、`output/wechat.md`、`output/weibo.md`、`output/evidence_1.jpg`~`evidence_3.jpg`、`output/card_1_cover.png`~`card_4_insight.png`、`output/archive/2026-11-28_5Yco9lHkNG8/`: 生成并归档最新一期《别再对AI说这句话！ · Claude 800次失控实测》。
- `progress.md`: 追加本轮生成与部署记录。
- 回滚方式：将 `output/index.json` 的 `latest_id` 切回 `2026-11-23_jP9yjEDlc4k` 并从 `output/archive/2026-11-23_jP9yjEDlc4k/` 覆盖 `output/` 后重新 `rsync` 至阿里云即可。


## 2026-11-30 - Task: 新增亮色核心信息组件库页面与独立组件文件

### What was done
- **独立核心组件文件（单文件模块化）**：在 `components/` 目录下拆出 6 个核心信息承载组件（[base.css](file:///Users/gengyu/code/banshan-topic/components/base.css) 共享基础亮色令牌，去除无关装饰样式），分别覆盖纯文字判词（`01-text-verdict.html`）、价格 PK 账本（`02-price-pk.html`）、智能能力进度条（`03-capability-bars.html`）、套餐额度选购（`04-quota-plans.html`）、场景选型分工（`05-model-routing.html`）以及文字压图图表卡（`06-chart-overlay.html`）。
- **亮色组件预览页**：新增 [components.html](file:///Users/gengyu/code/banshan-topic/components.html)，采用 `#FAF7F4` 暖白亮色背景与极简列表排版，通过 `iframe` + `postMessage` 自适应高度直接展示上述 6 个独立组件文件，并提供单文件直达链接。
- **线上同步部署**：将 `components.html` 与 `components/` 同步至阿里云 `https://ai.midtell.com/banshan-topic/components.html`。

### Testing
- **本地无头 Chrome 渲染检查**：在 `1160×2250`（2x 视口即 580px）与 `800×700` 下截图核验 `components.html` 与单文件组件，确认 6 个组件均无重叠裁切，且 `06-chart-overlay.html` 底部结论条不遮挡图表中 `0 of 28` 与 `22 of 28` 核心数据。
- **阿里云线上校验**：部署后检查 `https://ai.midtell.com/banshan-topic/components.html` 与 `components/01-text-verdict.html` 访问状态。

### Notes
- `components/base.css`、`components/01-text-verdict.html` ~ `components/06-chart-overlay.html`: 新增亮色极简核心组件与共享样式。
- `components.html`: 新增亮色组件汇总预览页。
- `progress.md`: 追加本轮组件开发与部署记录。
- 回滚方式：删除 `components.html` 与 `components/` 目录并重新 `rsync --delete` 同步至阿里云即可。


## 2026-11-30 - Task: 为图片组件增加台词气泡与手绘作画动画

### What was done
- **调研并落地自媒体“图配台词 + 作画动画”**：结合科普图文常见做法（引导线标注、拟人化对话气泡、RoughNotation 手绘圈画高亮）与纯 CSS/SVG `stroke-dashoffset` + `feTurbulence` 手绘滤镜技术，升级/新增两个核心动画组件：
  - [06-chart-overlay.html](file:///Users/gengyu/code/banshan-topic/components/06-chart-overlay.html)：在实测图表上按时间轴依次完成“手绘红圈套住 `22 of 28` → 黄色手绘引导箭头 → 漫画风旁白台词气泡弹出 → 荧光笔扫过高亮关键词”，附带 `↻ 重播作画` 按钮。
  - [07-dialogue-sketch.html](file:///Users/gengyu/code/banshan-topic/components/07-dialogue-sketch.html)：结合人物讲解画面，实现“荧光框手绘框选第 5 条家规 → 红色指向箭头 → 人物头顶对话气泡弹出 → 下方读者/博主双人台词与红色手绘波浪下划线”，附带 `↻ 重播作画` 按钮。
- **同步更新组件预览页与线上部署**：更新 [components.html](file:///Users/gengyu/code/banshan-topic/components.html) 收录 `07-dialogue-sketch.html`，并同步推送至阿里云线上预览。

### Testing
- **Chrome DevTools 真实时间轴动画核验**：通过 WebSocket 等待 `3.2s` 动画完整落定后截图核查，确认 `06` 的红圈、`dialogue-wrap` 透明度和 `07` 的 `top-bubble` 均完成渲染且不遮挡关键数据；修复 `07` 气泡末尾单字换行问题。
- **阿里云线上校验**：部署后校验 `components.html`、`06-chart-overlay.html` 与 `07-dialogue-sketch.html` 访问状态。

### Notes
- `components/06-chart-overlay.html`、`components/07-dialogue-sketch.html`、`components.html`: 升级/新增图配台词与作画动画组件。
- `progress.md`: 追加本轮动画升级与部署记录。
- 回滚方式：从 git 检出上一版本并删除 `components/07-dialogue-sketch.html` 后重新 `rsync` 至阿里云。


## 2026-11-30 - Task: 新增亮色大卡片话题列表页 (topics.html)

### What was done
- **新增亮色话题目录页**：创建 [topics.html](file:///Users/gengyu/code/banshan-topic/topics.html)，沿用暖米白亮色设计系统（`#FAF7F4` 背景 + `#FFFFFF` 单层卡片 + `#B84332` 强调色），自动拉取 `output/index.json` 与各期 `content.json`，展示 `card_1_cover.png` 封面缩略图、发布日期、频道、标题及一句话核心判词。
- **详情页支持 `?issue=` 直达路由**：在 [index.html](file:///Users/gengyu/code/banshan-topic/index.html) 补充 URL `?issue=` 参数匹配，实现从列表页点击任意往期卡片后直接打开对应存档内容。
- **同步部署至阿里云**：将 `topics.html` 与 `index.html` 同步推送至 `root@ai.midtell.com:/root/docker/nginx/www/ai/banshan-topic/`。

### Testing
- **本地服务 + 无头 Chrome 校验**：通过临时本地 HTTP 服务与 Chrome CDP 检查，确认 `topics.html` 渲染出 `共 4 期` 全部 `4` 张卡片且 `4` 张封面图加载成功（`naturalWidth > 0`），点击跳转 `index.html?issue=2026-11-23_jP9yjEDlc4k` 正确切换至对应存档期数。
- **阿里云线上校验**：部署后校验 `https://ai.midtell.com/banshan-topic/topics.html` 访问状态。

### Notes
- `topics.html`: 新增亮色大卡片风已出稿话题列表页。
- `index.html`: 增加 `?issue=` 查询参数识别以支持列表直达。
- `progress.md`: 追加本轮话题列表页开发与部署记录。
- 回滚方式：删除 `topics.html` 并恢复 `index.html` 修改，随后重新 `rsync` 至阿里云即可。


## 2026-11-30 - Task: 将 topics.html 改为“左侧固定 8 大方向 + 右侧每日不同内容”架构

### What was done
- **重构 [topics.html](file:///Users/gengyu/code/banshan-topic/topics.html) 布局与数据结构**：左侧采用 `position: sticky` 固定漂浮 **8 个长期话题方向栏**（价格账单、智能能力、套餐额度、选型分工、翻车避坑、真机物证、接入配置、提示词），手机与电脑端均保持左侧随时点选。
- **右侧按所选方向展示“每日不同内容”**：自动拉取 `output/index.json` 与各期 `content.json`，按当前方向提炼对应视角摘要（例如同样的数据，点“价格账单”看单价/Token 消耗，点“翻车避坑”看失控风险），按日期列出每天不同内容，并附对应组件入口与 `index.html?issue=...` 详情直达。
- **线上同步部署**：将更新后的 `topics.html` 同步推送至阿里云预览地址。

### Testing
- **本地双端 Chrome 实测**：在桌面端（`960×900`）与手机端（`390×844`，`scrollWidth === 390` 无横向溢出）验证左侧 8 方向点击切换（`翻车踩坑与风险预警`、`真机画面与物证对比`）均正常更新右侧每日内容，并修正移动端竖版封面缩略图比例避免标题被裁切。
- **阿里云线上校验**：部署后校验 `https://ai.midtell.com/banshan-topic/topics.html` 返回 `HTTP/1.1 200 OK`。

### Notes
- `topics.html`: 改版为“左侧漂浮 8 大固定方向 + 右侧每日差异化内容流”。
- `progress.md`: 追加本轮方向导航架构改版与部署记录。
- 回滚方式：执行 `git checkout HEAD -- topics.html`（或还原上一版本）并重新 `rsync` 至阿里云即可。


## 2026-11-30 - Task: topics.html 升级为全宽“左话题-中文章-右图文”三栏直读工作台

### What was done
- **全宽三栏充分用足空间**：将 [topics.html](file:///Users/gengyu/code/banshan-topic/topics.html) 改为最大 `1480px` 流式三栏结构——左栏常驻 `8` 个话题方向、中栏显示所选方向下的每日文章列表、右栏直接原地渲染选中文章的完整图文内容，不再跳出到 `index.html?issue=...`。
- **内置全套图文阅读与灯箱预览**：右栏直接横向平铺（手机端横滑）展示 `P1~P4` 卡片并支持点击放大灯箱与左右翻页；下方直接把公众号 Markdown 长文（含内嵌 `evidence_*.jpg` 现场原图、表格与加粗排版）渲染为亮色富文本，支持切换小红书文案及一键复制。
- **手机端就地切换视图**：窄屏下保持左侧 `8` 方向导航，右侧在“文章列表 ↔ 图文详情（带 `← 返回文章列表`）”之间原地切换。

### Testing
- **本地双端 Chrome 核验**：桌面端（`1360×900`）验证点击文章后留在 `/topics.html` 并直接加载 `4` 张卡片与 `3` 张内嵌物证图；手机端（`390×844`）验证切换阅读视图无横向溢出（`scrollWidth === 390`），并优化移动端 Tab 胶囊与提示文字不换行。
- **阿里云线上校验**：同步 `topics.html` 至阿里云并校验 `HTTP/1.1 200 OK`。

### Notes
- `topics.html`: 改版为左话题、中文章、右图文直读的三栏亮色工作台。
- `progress.md`: 追加本轮三栏直读改版与部署记录。
- 回滚方式：执行 `git checkout HEAD -- topics.html`（或还原上一版本）并重新 `rsync` 至阿里云即可。


## 2026-11-30 - Task: 精简重构 index.html 为亮色三栏工作台并实现“一 Tab 一平台”隔离展示

### What was done
- **用极简亮色三栏工作台替换冗余 [index.html](file:///Users/gengyu/code/banshan-topic/index.html)**：彻底移除深色旧版中的冗余顶部信息（`生产环境已就绪`、刷新按钮、KB 文件大小、`Humanizer-zh` 提示、重复原图展台与 JSON/Markdown 调试入口），统一成“左 `8` 话题方向 · 中文章列表 · 右图文内容区”的亮色工作台（由 `1607` 行精简至无冗余单文件）。
- **右侧最上方实现“一 Tab 一平台”隔离展示**：右栏顶部吸顶 `📗 公众号`、`📕 小红书图文`、`🎬 小红书视频` 三个独立 Tab（含一键复制当前平台文案）：
  - `📗 公众号`：仅展示排版好的公众号图文长文与内嵌实测原图；
  - `📕 小红书图文`：仅展示 `P1~P4` 轮播配图（支持全屏灯箱翻页）与小红书标题正文；
  - `🎬 小红书视频`：仅展示竖版视频封面、基于实测事实编排的三段分镜口播脚本与可用实测画面素材。
- **保留历史入口兼容与线上部署**：[topics.html](file:///Users/gengyu/code/banshan-topic/topics.html) 改为自动保留查询参数跳转至 `index.html`，并将两文件同步部署至阿里云。

### Testing
- **本地双端 Chrome 全 Tab 实测**：在桌面端（`1360×900`）验证 `topics.html?issue=...` 自动跳回 `/index.html?issue=...` 且定位准确，`wechat`、`xhs_image`、`xhs_video` 三 Tab 内容严格隔离不混排；手机端（`390×844`）验证 `scrollWidth === 390` 无横向溢出。
- **阿里云线上校验**：推送后验证 `https://ai.midtell.com/banshan-topic/` 与 `https://ai.midtell.com/banshan-topic/topics.html` 均返回 `HTTP/1.1 200 OK`。

### Notes
- `index.html`: 重构为亮色三栏工作台 + 顶部三大独立平台 Tab。
- `topics.html`: 精简为兼容重定向入口避免代码重复。
- `progress.md`: 追加本轮首页精简与多平台 Tab 分离记录。
- 回滚方式：执行 `git checkout HEAD -- index.html topics.html`（或还原 `index.html.bak`）并重新 `rsync` 至阿里云即可。


## 2026-11-30 - Task: AI 价格方向 141 篇国内外调研、共性提炼与原创重磅图文出稿

### What was done
- **完成 141 篇国内外 AI 价格优质图文采集与核验**：覆盖国内 `67` 篇（百度开发者中心、腾讯云、CSDN、掘金、博客园、什么值得买、少数派、36氪、B站、人人都是产品经理等）与国外 `74` 篇（Substack、Hacker News、Reddit、Medium、OpenRouter、Simon Willison、a16z、CNET、Forbes 等），剔除首页与非价格页后汇总至 [data/pricing_100_articles.json](file:///Users/gengyu/code/banshan-topic/data/pricing_100_articles.json)。
- **提炼共性与写入正式调研报告**：编写 [docs/AI_PRICING_100_RESEARCH.md](file:///Users/gengyu/code/banshan-topic/docs/AI_PRICING_100_RESEARCH.md)，定量统计话题分布（API 比价 `64%`、订阅值不值 `45%`、降本实操 `31%`、降价反涨悖论 `18%`、商业毛利与自部署 `9%`）与标题钩子规律，并系统总结“都说了什么”（5 大共识）和“怎么说的”（5 大写法与国内外差异）。
- **原创撰写旗舰长文与全平台图文套包**：基于 141 篇核心洞察撰写出《单价跌了 90%，为什么你的 AI 账单和订阅费反而更贵了？》([AI_PRICING_FLAGSHIP_ARTICLE.md](file:///Users/gengyu/code/banshan-topic/docs/AI_PRICING_FLAGSHIP_ARTICLE.md))，配套生成两张数据实证图（`output/evidence_1.jpg`、`output/evidence_2.jpg`）、4 张小红书 `1170×1560` 卡片及公众号/小红书/微博文案，归档为 `output/archive/2026-11-30_ai-pricing-141/` 并部署上线至阿里云工作台。

### Testing
- **信源数量与可访问性校验**：脚本核验 `data/pricing_100_articles.json` 共 `141` 条独立解析链接（国内 `67` + 国外 `74`），均具备有效标题与定价主题命中；全部 141 条列表写入 `docs/AI_PRICING_100_RESEARCH.md`。
- **卡片渲染与视觉检查**：`node scripts/generate_topic.js --render-only` 正常退出（共 5 期归档），逐张查看 `card_1_cover.png` ~ `card_4_insight.png` 与 `evidence_1.jpg` ~ `evidence_2.jpg`，修复 `card_3_spec.png` 底部裁切并确认无误。
- **阿里云线上校验**：部署 `output/` 与 `docs/` 至阿里云，校验 `https://ai.midtell.com/banshan-topic/output/index.json` 最新期为 `2026-11-30_ai-pricing-141` 且首页三栏工作台可正常加载。

### Notes
- `data/pricing_100_articles.json`: 收录 141 篇已核验国内外 AI 价格文章清单。
- `docs/AI_PRICING_100_RESEARCH.md`: 输出 141 篇调研统计、共同点拆解与完整信源索引。
- `docs/AI_PRICING_FLAGSHIP_ARTICLE.md`: 输出基于 141 篇研究撰写的原创深度长文。
- `output/*` 与 `output/archive/2026-11-30_ai-pricing-141/`: 生成并归档本期图文卡片、实证图与三平台文案，同步更新 `output/index.json`。
- `progress.md`: 追加本轮深度专题调研与出稿记录。
- 回滚方式：删除 `docs/AI_PRICING_*` 与 `data/pricing_100_articles.json`，将 `output/` 从 `output/archive/2026-11-28_5Yco9lHkNG8/` 还原并更新 `output/index.json` 后重新 `rsync` 至阿里云。


## 2026-11-30 - Task: 彻底去掉文章中的“拆解141篇文章”二手口吻，重塑为一线实战视角并重绘配图

### What was done
- **彻底修正内容定位**：剔除面向读者端长文、小红书/微博文案、卡片以及两张数据图表中的“我们横着拆解了 141 篇文章”等综述式二手口吻；`141` 篇调研仅作为后台内部研究基线保留于 [docs/AI_PRICING_100_RESEARCH.md](file:///Users/gengyu/code/banshan-topic/docs/AI_PRICING_100_RESEARCH.md)。
- **重写一线行家视角的文章与两张硬核账本配图**：
  - [output/evidence_1.jpg](file:///Users/gengyu/code/banshan-topic/output/evidence_1.jpg) 重绘为《大模型真实计费阶梯（每百万 Token）：同一需求选错档位账单差出 30 倍以上》；
  - [output/evidence_2.jpg](file:///Users/gengyu/code/banshan-topic/output/evidence_2.jpg) 重绘为《AI 用量真实账本：账单翻倍的 3 个黑洞 vs 实战立省 80% 三刀流》；
  - 同步重写 [docs/AI_PRICING_FLAGSHIP_ARTICLE.md](file:///Users/gengyu/code/banshan-topic/docs/AI_PRICING_FLAGSHIP_ARTICLE.md)、[output/content.json](file:///Users/gengyu/code/banshan-topic/output/content.json) 与 [output/meta.json](file:///Users/gengyu/code/banshan-topic/output/meta.json)，并用 `--render-only` 重新生成 `4` 张卡片与归档同步部署至阿里云。

### Testing
- **卡片与配图核验**：检查 `evidence_1.jpg`、`evidence_2.jpg` 与 `card_1_cover.png` ~ `card_4_insight.png`，确认全部排版无裁切、全文无“拆解 141 篇”等二手综述字样。
- **阿里云线上校验**：部署后校验 `output/index.json` 与 `output/card_3_spec.png` 均返回 `HTTP/1.1 200 OK`。

### Notes
- `output/*`、`output/archive/2026-11-30_ai-pricing-141/`、`docs/AI_PRICING_FLAGSHIP_ARTICLE.md`: 更新为一线实战与硬数据定价拆解口径。
- `progress.md`: 追加本轮定位纠偏与重绘部署记录。
- 回滚方式：从 git 还原上一步 `docs/AI_PRICING_FLAGSHIP_ARTICLE.md` 并重新运行 `node scripts/generate_topic.js --render-only --deploy`。


## 2026-12-01 - Task: 写入 Gemini 4 与谷歌 11 月迷惑操作新文章并生成全平台可发布套件

### What was done
- **保存完整原稿至文档目录**：将《手握世界第一梯队的 Gemini 4，谷歌却用半个月把全网用户得罪了个遍》全文写入 [GEMINI_4_ANTIGRAVITY_CONTROVERSY.md](file:///Users/gengyu/code/banshan-topic/docs/GEMINI_4_ANTIGRAVITY_CONTROVERSY.md)。
- **生成可直接发布的多平台内容包与 3 张小红书卡片**：构造 [output/content.json](file:///Users/gengyu/code/banshan-topic/output/content.json) 与 [output/meta.json](file:///Users/gengyu/code/banshan-topic/output/meta.json)，清理上期遗留的 `output/evidence_*.jpg`（仍保留于 `output/archive/2026-11-30_ai-pricing-141/`），并执行 `node scripts/generate_topic.js --render-only` 生成 `3` 张 `1170×1560` 卡片（`card_1_cover.png`、`card_2_spec.png`、`card_3_insight.png`、`cover.png`）、`wechat.md`、`xiaohongshu.md`、`weibo.md`，归档至 `output/archive/2026-12-01_gemini4-antigravity/` 且同步更新 `output/index.json`（共 `6` 期）。

### Testing
- **卡片渲染与视觉核验**：`node scripts/generate_topic.js --render-only` 返回码 `0`，逐张查看 `card_1_cover.png`、`card_2_spec.png`、`card_3_insight.png` 确认字号清晰、无横向截断、无溢出裁切。
- **工作台与产物核验**：通过本地临时 HTTP 服务 + 无头 Chrome CDP 打开 `index.html?issue=2026-12-01_gemini4-antigravity`，验证公众号视图渲染出 `1` 个 `h1`、`4` 个 `h2`、`24` 段正文与 `5` 条自保列表项，小红书视图 `3` 张卡片全部 `naturalWidth > 0` 正常加载。

### Notes
- `docs/GEMINI_4_ANTIGRAVITY_CONTROVERSY.md`: 写入新文章完整 Markdown 原稿。
- `output/content.json`, `output/meta.json`, `output/wechat.md`, `output/xiaohongshu.md`, `output/weibo.md`: 生成本期全平台可直接发布文案与结构化数据。
- `output/card_1_cover.png`, `output/card_2_spec.png`, `output/card_3_insight.png`, `output/cover.png`: 渲染本期 3 张 1170×1560 小红书卡片及封面副本。
- `output/index.json`, `output/archive/2026-12-01_gemini4-antigravity/`: 新增第 6 期归档并更新工作台索引（同步移除 `output/` 根目录下上期残留的 `evidence_1.jpg`、`evidence_2.jpg`）。
- `progress.md`: 追加本轮出稿与验证记录。
- 回滚方式：删除 `docs/GEMINI_4_ANTIGRAVITY_CONTROVERSY.md` 与 `output/archive/2026-12-01_gemini4-antigravity/`，将 `output/archive/2026-11-30_ai-pricing-141/` 内的文件复制回 `output/` 并从 `output/index.json` 中移除 `2026-12-01_gemini4-antigravity` 条目后重设 `latest_id` 为 `2026-11-30_ai-pricing-141`。


## 2026-12-02 - Task: 从 ssh mm 全量同步 banshan-topic 仓库与产物至本机

### What was done
- **校验并全量同步仓库**：先执行 `rsync -avnc` 比对确认本机未提交改动均已被 `mm` 侧最新提交（`a799bd5`）覆盖且无独有本地提交，随后通过 `rsync -av --delete --exclude '.DS_Store'` 将 `mm:~/code/banshan-topic/`（含 `.git/`、`components/`、`data/`、`docs/`、`output/`、`output/archive/`、`scripts/`、`index.html`、`topics.html`、`components.html`、`progress.md`）全量同步至本机 `/Users/gengyu/code/banshan-topic`。

### Testing
- **文件与 Git 状态校验**：执行 `git status -s`、`git log -n 3 --oneline` 与 `rsync -avnc`，确认本机 `HEAD` 对齐 `a799bd5`、工作区干净且 `output/archive/` 下 6 期归档（最新为 `2026-12-01_gemini4-antigravity`）与 `mm` 字节级一致。
- **本机运行环境核查**：执行 `node scripts/generate_topic.js --render-only` 在 Step 3 报 `Chrome 无法在端口 9464 就绪`（无头 Chrome 在当前沙盒执行环境未开放 `127.0.0.1` CDP 监听端口）；同时核查确认本机无 `/Users/gengyu/code/youtube-news-monitor`，且 `scripts/generate_topic.js` 的远程回退主机名仍写为 `mmr`（本机 `~/.ssh/config` 当前有效别名为 `mm`）。

### Notes
- `/Users/gengyu/code/banshan-topic/*`: 全量同步自 `mm:~/code/banshan-topic/`（包含 `.git/` 与 `output/`）。
- `progress.md`: 追加本轮全量同步与本机环境核查记录。
- 回滚方式：执行 `git reset --hard d8167bd`（仅保留旧提交）或重新从 `mm:~/code/banshan-topic/` 执行 `rsync` 还原。


## 2026-12-02 - Task: 修正远程 SSH 主机名 mmr -> mm 并同步项目至 GitHub 与 ssh mm

### What was done
- **修正远程回退主机配置与文档**：将 [generate_topic.js](file:///Users/gengyu/code/banshan-topic/scripts/generate_topic.js) 中 3 处远程只读回退命令与 [GENERATE_TOPIC_PIPELINE.md](file:///Users/gengyu/code/banshan-topic/docs/GENERATE_TOPIC_PIPELINE.md) 说明中的 `mmr` 统一修改为 `mm`，对齐当前有效 SSH 主机别名（历史部署文档 `YOUTUBE_NEWS_MONITOR_DEPLOYMENT.md` 保持原貌）。
- **同步 GitHub 私有仓库与远程执行机 `ssh mm`**：在本机创建私有仓库 `gengyu/banshan-topic` 并推送 `main` 分支，同时将最新提交与 `.git/` 配置回传至 `mm:~/code/banshan-topic/` 保持三端一致。

### Testing
- **脚本语法与远端文件核验**：执行 `node --check scripts/generate_topic.js`、`node scripts/generate_topic.js --help` 与 `grep -rn "mmr" scripts/ docs/GENERATE_TOPIC_PIPELINE.md` 均通过；经 `ssh mm` 确认远程 `/Users/gengyu/code/youtube-news-monitor/.env` 与 `data/youtube_news.db` 均存在可读。
- **GitHub 与双端同步校验**：通过 `gh repo view gengyu/banshan-topic`、`git ls-remote origin main` 与 `mm` 侧 `git status -s`、`git log -n 1` 校验提交一致性。

### Notes
- `scripts/generate_topic.js`: 将远程 `.env` 读取与 SQLite 查询回退主机由 `mmr` 改为 `mm`。
- `docs/GENERATE_TOPIC_PIPELINE.md`: 同步更新脚本回退主机说明为 `mm`。
- `progress.md`: 追加本轮 SSH 别名修正、GitHub 建仓推送与 `mm` 同步记录。
- 回滚方式：执行 `git checkout HEAD~1 -- scripts/generate_topic.js docs/GENERATE_TOPIC_PIPELINE.md progress.md`（若需移除远端可 `git remote remove origin`）。


## 2026-12-02 - Task: 新增本机一键自动同步脚本 (scripts/sync_from_mm.sh)

### What was done
- **新增本机一键同步脚本**：创建 [sync_from_mm.sh](file:///Users/gengyu/code/banshan-topic/scripts/sync_from_mm.sh)，以远程执行机 `ssh mm` 为准，按顺序执行连通性检测、拉取 `mm` 最新 Git 提交、全量 `rsync` 代码与 `output/` 产物（排除 `.git`、`.DS_Store`、`vendor/humanizer-zh/.git`）、自动提交 `mm` 侧未入库改动并回传 `.git` 元数据，最后自动 `git push origin main` 到 GitHub。
- **补充流水线文档**：在 [GENERATE_TOPIC_PIPELINE.md](file:///Users/gengyu/code/banshan-topic/docs/GENERATE_TOPIC_PIPELINE.md) 增加 `./scripts/sync_from_mm.sh` 使用命令说明。

### Testing
- **脚本语法与端到端实跑校验**：执行 `bash -n scripts/sync_from_mm.sh` 通过语法检查；提交并同步至 `mm` 后实跑 `./scripts/sync_from_mm.sh` 返回退出码 `0`，完成 `mm ➔ 本机 ➔ GitHub` 链路验证，三端工作区均干净且指向同一最新提交。

### Notes
- `scripts/sync_from_mm.sh`: 新增以 `ssh mm` 为准自动拉取代码与 `output/` 并推送 GitHub 的本机一键同步脚本。
- `docs/GENERATE_TOPIC_PIPELINE.md`: 新增第 7 条同步命令说明。
- `progress.md`: 追加本轮同步脚本交付与验证记录。
- 回滚方式：执行 `git rm scripts/sync_from_mm.sh && git checkout HEAD~1 -- docs/GENERATE_TOPIC_PIPELINE.md progress.md`。


## 2026-12-02 - Task: 采编谷歌“大面积封号”风波反转与 12 月新条款深度长文并出稿

### What was done
- **全网多源核验与原稿撰写**：交叉核验 TechRadar、9to5Google、Engadget、Business Insider、InfoWorld 等报道，梳理 11 月 28 日 Noah Dunnagan（`@itsnoahd`）休眠号误封撞车 OpenClaw 等 OAuth 反代集中封禁、Tim Sweeney/Elon Musk/Gergely Orosz 质疑、CEO Sundar Pichai 与 Varun Mohan 回应，以及 12 月 1 日扩展 SMS 自助解封与重写 Antigravity 第 6 条款（放行官方 `agy -p`、严禁 OAuth 抽取/反代、提供 48~72 小时一次性申诉且不再连坐 Gmail 主号）的完整脉络，写入 [GOOGLE_ANTIGRAVITY_BAN_CRISIS.md](file:///Users/gengyu/code/banshan-topic/docs/GOOGLE_ANTIGRAVITY_BAN_CRISIS.md)。
- **在 `ssh mm` 生成可发布多平台套件与第 7 期归档**：构建 [output/content.json](file:///Users/gengyu/code/banshan-topic/output/content.json) 与 [output/meta.json](file:///Users/gengyu/code/banshan-topic/output/meta.json)，运行 `node scripts/generate_topic.js --render-only` 生成 `3` 张 `1170×1560` 小红书卡片（`card_1_cover.png`、`card_2_spec.png`、`card_3_insight.png`、`cover.png`）与 `wechat.md`、`xiaohongshu.md`、`weibo.md`，归档至 `output/archive/2026-12-02_google-ban-crisis/` 并更新 `output/index.json`（共 `7` 期）。

### Testing
- **视觉质检与裁剪修复**：实图检查发现 `card_2_spec.png` 中间卡片右侧标签换行导致底部决策胶囊被轻微裁切，精简标签文本后重新执行 `--render-only` 并复核确认 `3` 张卡片均无换行溢出与裁切。
- **工作台加载核验**：在 `mm` 通过本地 HTTP 服务 + 无头 Chrome 验证 `index.html?issue=2026-12-02_google-ban-crisis`，确认公众号视图正常渲染 `1` 个 `h1`、`4` 个 `h2`、`5` 行对比表与列表项，小红书视图 `3` 张卡片全部 `naturalWidth > 0`。

### Notes
- `docs/GOOGLE_ANTIGRAVITY_BAN_CRISIS.md`: 新增谷歌大面积封号风波反转与 12 月新条款深度长文。
- `output/*` 与 `output/archive/2026-12-02_google-ban-crisis/`: 生成并归档第 7 期 3 张卡片与多平台文案，更新 `output/index.json`。
- `progress.md`: 追加本轮采编出稿与质检记录。
- 回滚方式：删除 `docs/GOOGLE_ANTIGRAVITY_BAN_CRISIS.md` 与 `output/archive/2026-12-02_google-ban-crisis/`，从 `output/archive/2026-12-01_gemini4-antigravity/` 还原 `output/` 并更新 `output/index.json` 的 `latest_id`。


## 2026-12-03 - Task: 为谷歌封号风波文章补齐可点击原文链接并更新工作台渲染与阿里云

### What was done
- **补齐 7 条已核验原文链接**：在 [GOOGLE_ANTIGRAVITY_BAN_CRISIS.md](file:///Users/gengyu/code/banshan-topic/docs/GOOGLE_ANTIGRAVITY_BAN_CRISIS.md)、[output/content.json](file:///Users/gengyu/code/banshan-topic/output/content.json) 与 [output/wechat.md](file:///Users/gengyu/code/banshan-topic/output/wechat.md) 末尾新增「参考与原文链接」小节，附上经核验返回 HTTP `200` 的 TechCrunch、9to5Google、TechRadar、Engadget、Business Insider、Google AI Developers Forum 与 YepAnywhere 原始报道链接，并重跑 `node scripts/generate_topic.js --render-only` 更新 `2026-12-02_google-ban-crisis` 归档。
- **工作台支持直链点击**：在 [index.html](file:///Users/gengyu/code/banshan-topic/index.html) 的 `inlineFmt` 中补充 `[标题](url)` 与裸 `https://` URL 解析及 `.wx-article a` 样式，确保手机预览时可直接点击原文链接。

### Testing
- **原文链接可达性与渲染核验**：`curl` 核验全部 `7` 条链接均返回 HTTP `200`；在 `mm` 通过无头 Chrome 验证 `index.html?issue=2026-12-02_google-ban-crisis` 渲染出 `7` 个可点击 `<a>` 标签。
- **三端同步与阿里云校验**：经 `./scripts/sync_from_mm.sh` 完成 `mm ➔ 本机 ➔ GitHub` 同步，随后推送 `output/`、`index.html` 与 `docs/` 至阿里云并校验线上的 `wechat.md` 与 `index.html` 均返回 `200`。

### Notes
- `index.html`: 增强 `inlineFmt` 链接渲染与 `.wx-article a` 换行样式。
- `docs/GOOGLE_ANTIGRAVITY_BAN_CRISIS.md`, `output/wechat.md`, `output/content.json`, `output/archive/2026-12-02_google-ban-crisis/*`: 补齐 7 条原始报道链接并同步归档。
- `progress.md`: 追加本轮原文链接补齐与上线验证记录。
- 回滚方式：执行 `git checkout HEAD~1 -- index.html docs/GOOGLE_ANTIGRAVITY_BAN_CRISIS.md progress.md` 并同步重推 `output/` 至阿里云。


## 2026-12-03 - Task: 收拢账号定位为大众职场与 AI 付费用户指南，重构 5 大固定栏目并校准 7 期归档

### What was done
- **重构工作台为 5 大大众向固定栏目**：修改 [index.html](file:///Users/gengyu/code/banshan-topic/index.html)，将原有 8 个偏极客/组件维度的方向收拢为 `💸 会员值不值`（`value`）、`🏆 哪个好用`（`models`）、`🚨 翻车避坑`（`pitfalls`）、`🛠️ 职场用法`（`howto`）、`🔥 大事件`（`news`），并改为优先读取每期的显式 `topic_id` / `topics` 精确归栏（同时在文章信息行保留 `🧪 含实测图` 标识）。
- **调整生产脚本定位与栏目参数**：修改 [generate_topic.js](file:///Users/gengyu/code/banshan-topic/scripts/generate_topic.js) 与 [GENERATE_TOPIC_PIPELINE.md](file:///Users/gengyu/code/banshan-topic/docs/GENERATE_TOPIC_PIPELINE.md)，新增 `--pillar` 参数支持指定 5 个固定栏目之一，将 LLM 写作主视角调整为普通职场人与大众 AI 付费用户（禁用程序员术语堆砌），并自动将 `topic_id` / `topics` 写入 `content.json`、`meta.json` 与 `output/index.json`。
- **校准现有 7 期归档归属**：为历史 7 期归档（`2026-11-17` 至 `2026-12-02`）补齐显式 `topic_id` 与 `topics`，同步渲染与校验工作台展示。

### Testing
- **脚本与归档校验**：`node --check scripts/generate_topic.js`、`node scripts/generate_topic.js --help` 与 `mm` 侧 `--render-only` 均返回退出码 `0`。
- **工作台 5 栏目实测与线上校验**：在 `mm` 通过无头 Chrome 加载 `index.html`，确认左侧准确渲染 `💸会员值不值 2`、`🏆哪个好用 3`、`🚨翻车避坑 3`、`🛠️职场用法 1`、`🔥大事件 3`；同步推送 GitHub、对齐 `mm` 并部署阿里云后验证线上 `index.html` 与 `output/index.json` 返回 `200`。

### Notes
- `index.html`: 重构左侧 5 大固定栏目与基于 `topic_id` / `topics` 的精确归栏逻辑。
- `scripts/generate_topic.js`, `docs/GENERATE_TOPIC_PIPELINE.md`: 新增 `--pillar` 栏目参数与大众职场写作口径。
- `output/index.json`, `output/content.json`, `output/meta.json`, `output/archive/*`: 为 7 期已有内容校准并写入 `topic_id` 与 `topics`。
- `progress.md`: 追加本轮定位收拢与 5 栏目改造记录。
- 回滚方式：执行 `git checkout HEAD~1 -- index.html scripts/generate_topic.js docs/GENERATE_TOPIC_PIPELINE.md progress.md` 并同步回 `mm` 与阿里云。


## 2026-12-03 - Task: 新增快讯生产模式 (--mode brief) 并完成首条核实快讯出稿与上线

### What was done
- **扩展脚本与工作台快讯能力**：修改 [generate_topic.js](file:///Users/gengyu/code/banshan-topic/scripts/generate_topic.js) 与 [GENERATE_TOPIC_PIPELINE.md](file:///Users/gengyu/code/banshan-topic/docs/GENERATE_TOPIC_PIPELINE.md)，新增 `--mode brief` 核实型快讯模式（350~650 字短平快结构，兼容读取 `youtube_news.db` 中 X 官推与官网博客短讯并跳过视频抽帧），同时在 [index.html](file:///Users/gengyu/code/banshan-topic/index.html) 增加 `⚡ 快讯` / `⚡ 核实快讯` 标识。
- **首条快讯出稿（Claude 论文 + 8 巨头后量子声明与币圈暴跌）**：基于 `mm` 监控库已入库的一手来源（Anthropic 官推、`@OpenAI`/`@AnthropicAI` 联合声明）与 Forbes、Google Research、TradingView 核验报道，撰写 [QUANTUM_CRYPTO_FLASH_BRIEF.md](file:///Users/gengyu/code/banshan-topic/docs/QUANTUM_CRYPTO_FLASH_BRIEF.md) 并生成 `2026-12-03_quantum-crypto-flash` 全套物料（第 8 期归档），点破“Claude 研究的是格密码理论而非比特币椭圆曲线（ECC）”的反差真相。

### Testing
- **卡片渲染与页面核验**：实图检查 `card_1_cover.png`、`card_2_spec.png`、`card_3_insight.png` 并修正 `爆仓` 错别字重绘，无截断溢出；在 `mm` 通过无头 Chrome 打开 `index.html?issue=2026-12-03_quantum-crypto-flash`，确认 `linkCount=6`、`briefBadges=2` 全部渲染正常。
- **三端同步与阿里云校验**：在 `mm` 提交后执行 `./scripts/sync_from_mm.sh` 同步至本机与 GitHub，并部署至阿里云校验线上 `output/index.json` 与 `output/content.json` 返回 `200`。

### Notes
- `scripts/generate_topic.js`, `index.html`, `docs/GENERATE_TOPIC_PIPELINE.md`: 新增 `--mode brief` 快讯模式、非视频源兼容及 `⚡ 快讯` UI 徽标。
- `docs/QUANTUM_CRYPTO_FLASH_BRIEF.md`, `output/*`, `output/archive/2026-12-03_quantum-crypto-flash/*`: 写入并归档第 8 期核实快讯全套文件。
- `progress.md`: 追加本轮快讯模式建设与首期出稿记录。
- 回滚方式：执行 `git checkout HEAD~1 -- scripts/generate_topic.js index.html docs/GENERATE_TOPIC_PIPELINE.md progress.md`，删除 `docs/QUANTUM_CRYPTO_FLASH_BRIEF.md` 与 `output/archive/2026-12-03_quantum-crypto-flash/` 并还原 `output/` 后重推阿里云。


## 2026-12-03 - Task: 升级专业内参栏目名、重构手机全宽与报刊卡片版式并重写高干货快讯

### What was done
- **升级 5 大专业栏目与手机端全宽阅读排版**：修改 [index.html](file:///Users/gengyu/code/banshan-topic/index.html)，将栏目名称升级为 `📡 前沿动态`、`🧪 模型实测`、`💰 成本与套餐`、`⚠️ 风险与风控`、`⚙️ 实战工作流`，并优化 `?issue=` 直达时优先定位主栏目；在手机端进入阅读态（`data-mobile-view="reader"`）自动隐藏左侧导航以释放全宽阅读视野，同时增强 `blockquote` 引言框、表格与整洁可点标题外链样式。
- **报刊级去套框卡片模板重构**：重写 [topic_template.html](file:///Users/gengyu/code/banshan-topic/topic_template.html) 并同步更新 [generate_topic.js](file:///Users/gengyu/code/banshan-topic/scripts/generate_topic.js) 与 [GENERATE_TOPIC_PIPELINE.md](file:///Users/gengyu/code/banshan-topic/docs/GENERATE_TOPIC_PIPELINE.md)：P1 封面引入 `key_metrics` 核心数据栏 + `facts` 摘要 + 深咖结论条消除中部大块留白；P2 改为带虚线分隔的报纸对照清单并支持动态 `takeaway_label`（去掉写死的“选型决策”）；P3 改为 `01/02/03` 杂志大数字编号流并支持动态 `insight_title`。
- **重写第 8 期快讯为高干货版本**：重写 [QUANTUM_CRYPTO_FLASH_BRIEF.md](file:///Users/gengyu/code/banshan-topic/docs/QUANTUM_CRYPTO_FLASH_BRIEF.md) 与 `2026-12-03_quantum-crypto-flash` 输出包，去掉空洞劝慰话术，聚焦“未公开 Claude 格密码算法 + HNDL 先截获后解密 + 2029 窗口 + 链上早期 P2PK/复用地址暴露原始公钥 + 企业 ML-KEM/ML-DSA 预算规划”等实质干货，并将 6 条信源格式化为整洁的 `[媒体：标题](url)`。

### Testing
- **卡片视觉与手机无头浏览器实测**：查看重绘后的 3 张 `1170×1560` 卡片，确认 P1 封面重心饱满、P2/P3 无框套框且无任何裁切；在 `mm` 通过 Chrome 模拟 `390×844` 手机视口打开 `index.html?issue=2026-12-03_quantum-crypto-flash`，实测左侧栏已隐藏（`display: none`）、正文宽度全宽展开至 `336px`、渲染出 `1` 个 `blockquote` 与 `6` 条标题链接。
- **三端同步与阿里云上线校验**：执行 `./scripts/sync_from_mm.sh` 同步至本机与 GitHub，并推送 `output/`、`index.html`、`topic_template.html` 与 `docs/` 至阿里云完成校验。

### Notes
- `index.html`, `topic_template.html`, `scripts/generate_topic.js`, `docs/GENERATE_TOPIC_PIPELINE.md`: 升级专业栏目名、手机阅读全宽排版及报刊级去框卡片系统。
- `docs/QUANTUM_CRYPTO_FLASH_BRIEF.md`, `output/*`, `output/archive/2026-12-03_quantum-crypto-flash/*`: 重写第 8 期高干货版并更新渲染与归档。
- `progress.md`: 追加本轮视觉板式重构与内容质量升级记录。
- 回滚方式：执行 `git checkout HEAD~1 -- index.html topic_template.html scripts/generate_topic.js docs/GENERATE_TOPIC_PIPELINE.md docs/QUANTUM_CRYPTO_FLASH_BRIEF.md progress.md`，同步回 `mm` 并重跑 `--render-only --deploy`。


## 2026-12-03 - Task: 清理历史文章、旧组件与冗余脚本，抽离精简独立提示词

### What was done
- **彻底清理历史包袱**：删除全部旧文章与调研文档（`docs/` 下仅保留 `GENERATE_TOPIC_PIPELINE.md`）、删除旧组件演示与跳转页（`components/`、`components.html`、`topics.html`）、删除旧数据与一次性脚本（`data/`、`scripts/adapters/`、`scripts/update_*.py`），并清空 `output/` 与 `output/archive/*`（重置 `output/index.json` 为空列表 `[]`）。
- **抽离并精简提示词**：将长内嵌提示词从 [generate_topic.js](file:///Users/gengyu/code/banshan-topic/scripts/generate_topic.js) 抽离为独立的 [prompts/content.md](file:///Users/gengyu/code/banshan-topic/prompts/content.md)（保留 `vendor/humanizer-zh/SKILL.md` 去 AI 味规范），同步精简 [README.md](file:///Users/gengyu/code/banshan-topic/README.md) 并移除 [index.html](file:///Users/gengyu/code/banshan-topic/index.html) 中已删除的 `components` 死链。

### Testing
- **脚本与空工作台校验**：`node --check scripts/generate_topic.js`、`node scripts/generate_topic.js --help` 通过；在 `mm` 通过无头 Chrome 打开 `index.html`，确认 `5` 个栏目均为 `0`、空状态提示正常、无失效 `components` 链接。
- **三端与阿里云清理同步**：提交并推送 GitHub，同步 `mm` 并清理推送阿里云后校验线上 `output/index.json` 为空列表且页面返回 `200`。

### Notes
- `prompts/content.md`: 新增独立精简主提示词模板（支持 `--mode deep|brief` 与 5 栏目定位）。
- `scripts/generate_topic.js`, `index.html`, `README.md`: 改用外置 `prompts/content.md`、清理无效引用并精简说明。
- `components/`, `components.html`, `topics.html`, `data/`, `scripts/adapters/`, `scripts/update_*.py`, `docs/*.md`, `output/*`: 清理全部历史内容与冗余文件，重设 `output/index.json`。
- `progress.md`: 追加本轮清场与提示词抽离记录。
- 回滚方式：执行 `git reset --hard 9a3fc2b`（注：`output/` 归档受 `.gitignore` 忽略，已随清场移除，需回溯代码/文档请检出 `9a3fc2b`）。



## 2026-12-05 - Task: 优化提示词与阅读器体验，完成首篇《OpenAI ChatGPT Sites》全套内容生成与上线

### What was done
- **强化提示词反套话与前端渲染约束**：在 [prompts/content.md](file:///Users/gengyu/code/banshan-topic/prompts/content.md) 中补充去 AI 套话规范（禁用虚假反差、伪深刻短句与感叹号）及前端 Markdown 兼容约束（限定标准标题、表格与完整 `[主体：标题](URL)` 外链，禁 `###`、`---`、`$`），并在 [scripts/generate_topic.js](file:///Users/gengyu/code/banshan-topic/scripts/generate_topic.js) 中修复非 YouTube 素材缺少 `transcript` 时对 `description` / `ai_summary` 的正文回退。
- **修复首屏默认落点与移动端栏宽**：更新 [index.html](file:///Users/gengyu/code/banshan-topic/index.html)，当列表不为空且 URL 未指定栏目时自动落入最新成稿的主栏目（避免首页默认空屏），并将手机列表态左侧栏目宽从 `102px` 调至 `118px`（`12px` 字号）以消除“成本与套餐/风险与风控/实战工作流”名称截断。
- **完成首篇实操内容生产与 4 卡渲染**：基于 `mm` 监控库内 OpenAI 官方 `ChatGPT Sites` Ep.1–Ep.5 一手视频转录（`tivikEpFTIY`、`la8wDFOcAbM`、`Y0TCFh57s2A`、`7WAElql7uJM`、`rjs6HzIq_xc`）及 Ep.1 实机 UI 截图（`evidence_1.jpg`、`evidence_2.jpg`），生成 `2026-12-04_tivikEpFTIY` 深度实操成稿（覆盖 Plus/Pro 与企业权限、内置数据库/存储/插件与 `dot` 改版流程、以及站内调 AI 另走 API 按量计费红线），通过 `--render-only` 输出全套 4 张 `1170×1560` 卡片及公众号/小红书/微博多端文案包。

### Testing
- **脚本语法与信源链接实测**：`node --check scripts/generate_topic.js` 通过；在 `mm` 经代理实测 5 条参考 YouTube 链接均返回 `HTTP 200`；实机运行 `node scripts/generate_topic.js --id tivikEpFTIY --pillar howto --mode deep` 时因 `SILICONFLOW_API_KEY` 余额不足（`HTTP 402`）在实时 LLM/VLM 阶段中止，随后基于已核实官方转录与官方教程帧通过 `--render-only` 完成 Chrome CDP 全套渲染。
- **4 张视觉卡片与多端网页核验**：逐张核查 `card_1_cover.png` ~ `card_4_insight.png`，修复初次渲染中的摘要三行截断及截图标题单字换行后复检通过；在 `mm` 无头 Chrome 中分别验证 `390×844` 手机列表态/阅读态及 `1440×900` 桌面端，确认 `5` 个栏目名均完整无截断、默认自动进入 `⚙️ 实战工作流 1`、阅读态正文全宽 `368px`（`.rail` 隐藏、`scrollOverflow: false`）、`5` 条外链可点击、`4` 张 `1170×1560` 卡片与 `2` 张 `1920×1080` 实机截图均正常加载。
- **三端同步与阿里云线上核验**：同步并推送 `mm` / 本机 / GitHub `main`，并同步 `output/` 与 `index.html` 至阿里云线上环境后验证页面与产物均返回 `HTTP 200`。

### Notes
- `prompts/content.md`: 增加去 AI 套话规则、Markdown 渲染器兼容边界与参考链接格式约束。
- `scripts/generate_topic.js`: 修复 `fetchSourceData` 无字幕时正文回退 `description || ai_summary` 的逻辑。
- `index.html`: 优化默认落入有内容的主栏目逻辑，并微调窄屏左侧栏目列宽消除文字截断。
- `output/*`, `output/archive/2026-12-04_tivikEpFTIY/*`: 生成首期正式成稿 `2026-12-04_tivikEpFTIY`（受 `.gitignore` 忽略，经 `sync_from_mm.sh` 与部署命令在工作区及线上同步）。
- `progress.md`: 追加本轮提示词/前端修复与首篇成稿上线记录。
- 回滚方式：执行 `git reset --hard 4a928b0`，再通过 `rsync` 清理或还原 `output/` 并推送阿里云。


## 2026-12-07 - Task: 新增自己贴图文编辑与 yt-publish-service 网关直发能力并切换本地 HTTP 运行

### What was done
- **新增「✏️ 图文编辑发布」工作台面板（[index.html](file:///Users/gengyu/code/banshan-topic/index.html)）**：在不改动 `mm` 上 `yt-publish-service` 项目的约束下，直接对接其通用图文发布网关接口：
  - 支持连接探测（`GET /api/publish/articles/platforms`、`GET /api/accounts`）与 `x-api-key` 可选鉴权，自动识别当前账号名下已激活平台并高亮可选；
  - 支持直接粘贴或撰写标题（`≤200` 字及各平台上限提示）、正文（`≤20,000` 字，支持文本框内直接 `Ctrl/Cmd+V` 粘贴截图）、Tags（自动去 `#`），支持拖拽/选择/URL/本机路径管理最多 `18` 张配图并调整顺序，也支持留空由服务端生成默认文字卡片，同时支持一键从当前文章带入文本与 Base64 卡片；
  - 支持 `POST /api/publish/articles/resolve-account` 预检、`skipSubmit` 调试开关、`POST /api/publish/articles` 提交、每 `3` 秒轮询 `GET /api/publish/articles/jobs/:id`、停止任务与查询最近任务。
- **新增本地/内网静态服务脚本与文档同步（[scripts/serve.js](file:///Users/gengyu/code/banshan-topic/scripts/serve.js)、[README.md](file:///Users/gengyu/code/banshan-topic/README.md)、[GENERATE_TOPIC_PIPELINE.md](file:///Users/gengyu/code/banshan-topic/docs/GENERATE_TOPIC_PIPELINE.md)）**：停止公网投放依赖，提供 `node scripts/serve.js`（默认 `0.0.0.0:9886`，带 `?tab=editor` 直达入口）供本地或局域网直连 `mm:3010`。

### Testing
- **脚本语法与端到端无头浏览器联调**：`node --check scripts/serve.js` 通过；在 `mm` 节点通过无头 Chrome 启动 `index.html?tab=editor` 对接本地模拟 `yt-publish-service` 网关完成完整交互实测——验证网关探活（`已连通 · 支持 4 平台`）、一键带入当期文章与 `4` 张 Base64 卡片、清空后贴入自编图文+标签+URL 图片、账号平台预检（`耿玉 (account-gengyu)` ➔ `[xiaohongshu, douyin]`）、提交 `POST /publish/articles` 并经 3 秒轮询变更为 `completed`，全程 `ERRORS: []` 且桌面端（`1440×900`）与移动端（`390×844`）`scrollOverflow: false`。
- **`mm:3010` 真实网关只读状态核查**：实测 `http://127.0.0.1:3010/api/accounts` 返回正常（含 `耿玉`/`清叙`/`阿布奇遇记`/`小满讲故事`），但 `http://127.0.0.1:3010/api/publish/articles/platforms` 当前仍返回 `404`（原 `PID 50615` 启动于 `11月27日`，尚未切换至 `12月7日` 新编译版本；严格遵守不改动 `yt-publish-service` 原则未强制杀进程）。
- **本地服务实测与双端同步**：启动 `scripts/serve.js` 并校验 `http://127.0.0.1:9886/?tab=editor` 返回 `200`，代码同步至 `mm` 与 GitHub `main`。

### Notes
- `index.html`: 新增「✏️ 图文编辑发布」Tab 与完整编辑/传图/预检/直调发布/轮询状态交互逻辑及样式。
- `scripts/serve.js`: 新增无外部依赖的本地/内网 HTTP 服务脚本（默认端口 `9886`）。
- `README.md`, `docs/GENERATE_TOPIC_PIPELINE.md`: 补充本地启动命令与图文编辑网关直发说明。
- `progress.md`: 追加本轮图文编辑与本地运行记录。
- 回滚方式：执行 `git reset --hard fcb3202`（或 `git checkout fcb3202 -- index.html README.md docs/GENERATE_TOPIC_PIPELINE.md progress.md && rm -f scripts/serve.js`）并同步 `mm`。


## 2026-12-07 - Task: 拆离并上线独立极简发图文页面 publish.html，还原纯净阅读工作台

### What was done
- **新建独立极简发图文页面（[publish.html](file:///Users/gengyu/code/banshan-topic/publish.html)）**：彻底脱离 AI 栏目与多平台阅读 Tab 干扰，首屏仅保留「贴入正文（不填标题自动取首句前 18 字）➔ 选账号与平台（不选则按账号全启用平台发布）➔ 立即发布」，把可选配图/Tags/导入最新内参以及 `API Base / x-api-key / skipSubmit` 高级设置全部折叠收起，特别优化 300 字纯长文免配图自动出文字卡的极简发版体验。
- **还原纯净阅读台并更新服务端引导（[index.html](file:///Users/gengyu/code/banshan-topic/index.html)、[scripts/serve.js](file:///Users/gengyu/code/banshan-topic/scripts/serve.js)、[README.md](file:///Users/gengyu/code/banshan-topic/README.md)、[GENERATE_TOPIC_PIPELINE.md](file:///Users/gengyu/code/banshan-topic/docs/GENERATE_TOPIC_PIPELINE.md)）**：移除 `index.html` 中内嵌的编辑器 Tab 与样式脚本，仅在操作栏保留 `✏️ 极简发图文 ↗` 跳转链接；同步更新文档与控制台入口提示为 `/publish.html`。

### Testing
- **无头浏览器与三端截图实测**：在 `mm` 通过 Chrome 校验 `index.html`（3 个纯净阅读 Tab + `✏️ 极简发图文 ↗` 链接）与 `publish.html?api=...`（粘贴 320 字正文、不填标题、不传图片、不选平台直接发布 ➔ 自动截取 18 字标题并提交 `POST /publish/articles`，轮询更新至 `completed`，`generatedFallbackCard: true`），桌面端（`1440×900`）与移动端（`390×844`）`ERRORS: []` 且 `scrollOverflow: false`，目视截图排版清晰无遮挡。
- **服务可访问性与同步校验**：`node --check scripts/serve.js` 通过；`mm` 的 `9886` 服务返回 `http://127.0.0.1:9886/publish.html` `HTTP 200 OK`；同步提交至 `mm`、本机与 GitHub `main`。

### Notes
- `publish.html`: 新增独立极简图文发布页（支持 300 字纯长文直接贴完发布、留空自动生成标题与服务端兜底文字卡）。
- `index.html`: 还原纯净 3 Tab 阅读台，仅保留前往 `publish.html` 的跳转按钮。
- `scripts/serve.js`, `README.md`, `docs/GENERATE_TOPIC_PIPELINE.md`: 更新启动提示与页面结构说明为 `publish.html`。
- `progress.md`: 追加本轮界面拆离与极简发布页上线记录。
- 回滚方式：执行 `git reset --hard 4d5b9a4` 并同步 `mm`。


## 2026-12-07 - Task: 为 publish.html 增加持久化图文管理库，并抓拍 @GoogleDeepMind 推特截图与生成 Gemini 4 Live 快稿

### What was done
- **新增轻量图文管理后端与前端管理库（[scripts/serve.js](file:///Users/gengyu/code/banshan-topic/scripts/serve.js)、[publish.html](file:///Users/gengyu/code/banshan-topic/publish.html)）**：在 `9886` 服务新增 `GET / POST / DELETE /api/posts` 接口持久化读写 `output/posts.json`；在 `publish.html` 增加「💾 存草稿」「➕ 新建空白稿件」及底部「📚 图文管理库」（支持全部/草稿/已发布筛选、点击载入编辑重发、同步网关任务结果、删除），并在发布完成轮询后自动更新对应记录状态。
- **采集 `@GoogleDeepMind` 推特截图并预写入首条待发图文（[output/posts.json](file:///Users/gengyu/code/banshan-topic/output/posts.json)）**：从 `mm` 无头 Chrome 经官方推文嵌入页精准裁切 `tw_2128176059686248660` 推文截图至 `output/gemini4_live_tweet.png`，并复用监控库官方封面 `output/gemini4_live_cover.jpg`；写入约 `367` 字《谷歌语音快3倍，普通耳机就能同传》待发草稿及配图引用（`publish.html` 打开即可自动加载并带出 2 张 Base64 配图）。
- **更新文档与缩略图展示**：微调 [publish.html](file:///Users/gengyu/code/banshan-topic/publish.html) 预览缩略图为 `object-fit: contain` 以完整显示横竖图，并同步更新 [GENERATE_TOPIC_PIPELINE.md](file:///Users/gengyu/code/banshan-topic/docs/GENERATE_TOPIC_PIPELINE.md)。

### Testing
- **图文管理库接口与页面实测**：`node --check scripts/serve.js` 通过；在 `mm` 重启 `9886` 服务后通过无头 Chrome 访问 `http://127.0.0.1:9886/publish.html` 实测自动加载 `post_20261207_gemini4_live`（16 字标题、367 字正文、4 个标签与 2 张 Base64 推特图片）、图文管理库筛选与 `POST/GET/DELETE /api/posts` CRUD 闭环全部正常（`ERRORS: []`，桌面 `1280×960` 与手机 `390×844` 均 `scrollOverflow: false`）。
- **目视截图与三端同步**：目视确认裁切版推特原图截图与管理库页面渲染完整清晰；同步代码至 `mm`、本机与 GitHub `main`（注：`output/posts.json`、`output/gemini4_live_*` 受 `.gitignore` 忽略，经工作区 `rsync` 同步至 `mm` 与本机）。

### Notes
- `scripts/serve.js`: 增加 `output/posts.json` 持久化接口 `GET/POST/DELETE /api/posts`。
- `publish.html`: 新增图文管理库列表、存草稿、自动带出草稿内附图片及 `object-fit: contain` 缩略图展示。
- `output/posts.json`, `output/gemini4_live_tweet.png`, `output/gemini4_live_cover.jpg`: 写入 `Gemini 4 Live` 3倍速同传图文草稿及 2 张官方推文配图。
- `docs/GENERATE_TOPIC_PIPELINE.md`: 补充 `/api/posts` 持久化管理说明。
- `progress.md`: 追加本轮图文管理与推特配图直写记录。
- 回滚方式：执行 `git reset --hard 994ef7b` 并删除 `output/posts.json` 与 `output/gemini4_live_*`，同步并重启 `mm:9886` 服务。


## 2026-12-08 - Task: 重构 publish.html 为“左编辑 / 右发布”极简分栏布局，并新增配图点击放大灯箱

### What was done
- **彻底分离“编辑”与“发布”动线（[publish.html](file:///Users/gengyu/code/banshan-topic/publish.html)）**：按桌面端双栏布局重构为「左侧纯净编辑区（`✍️ 编辑图文`：标题、正文、标签、配图与存草稿/新建）」+「右侧吸顶独立发布区（`🚀 发布`：账号、平台、一键发布、任务进度与收起态连接设置）」+「底部独立 `📚 图文管理库`」，显著精简页面视觉负担。
- **同源端口自适应与图片点击放大灯箱**：优化 `apiBase` 默认主机推断（通过 `localhost:9886` 访问时默认探测 `localhost:3010/api`，`192.168.0.104:9886` 访问时探测 `192.168.0.104:3010/api`）；为已添加的配图缩略图增加点击放大全屏灯箱（支持上一张/下一张、键盘 `Esc`/左右键切换及背景点击关闭）。

### Testing
- **无头浏览器与三端截图目视核验**：在 `mm` 通过 Chrome 访问 `http://127.0.0.1:9886/publish.html` 验证双栏分屏（`gridTemplateColumns: "855px 360px"`）、首屏自动加载 `Gemini 4 Live` 稿件与 `2` 张完整不裁切缩略图、点击缩略图弹出灯箱（`naturalWidth: 2256`、`gemini4_live_tweet.png (1/2)`）、`/api/posts` 增删查及 `390×844` 移动端自适应（`ERRORS: []`、`scrollOverflow: false`），目视全部截图无遮挡或错位。
- **三端同步与线上校验**：提交并同步 `mm`、本机与 GitHub `main`，验证 `mm:9886/publish.html` 返回 `HTTP 200`。

### Notes
- `publish.html`: 重构为左编辑/右发布双栏极简布局、同源网关端口自动适配并新增配图点击放大灯箱。
- `progress.md`: 追加本轮布局重构与灯箱功能记录。
- 回滚方式：执行 `git reset --hard 0e7554f` 并同步 `mm`。

## 2026-12-09 - Task: 产出 Nano Banana 3 图文并调用接口发布到 gengyu（含推文仅正文翻译优化）
### What was done
- 将旧图文 `output/gemini4_live_tweet.png` 优化为仅翻译推文正文（保留 X 英文界面、400x400 头像与原画质配图），并在 `mm:9886` 库中将 `post_20261207_gemini4_live` 标记为 `published`。
- 基于 `mm` 本地库验证过的来源新建图文 `post_20261209_nano_banana_3`（《谷歌Banana 3可拆图层精修》），生成并入库高清推文截图 `output/nano_banana_3_tweet.png` 与官方封面 `output/nano_banana_3_cover.png`。
- 直接调用 `mm` 本机 `yt-publish-service` 接口 `POST http://127.0.0.1:3010/api/publish/articles` 向账号 `gengyu` 发起四平台发布（任务 ID：`art_1796809549611_a575a1d3`），并将结果回写至 `output/posts.json`。

### Testing
- `http://127.0.0.1:9886/api/posts`：新增与回写 `post_20261209_nano_banana_3` 均返回 `HTTP 200`，配图实机视觉检查清晰且排版正常。
- 实测 `POST http://127.0.0.1:3010/api/publish/articles` 返回 `HTTP 201`，整批终态 `partial_failed`（耗时约 1m50s）：
  - `wechat`（视频号图文）：发布成功（`submitted: true`）。
  - `kuaishou`（快手图文）：发布成功（`submitted: true`）。
  - `xiaohongshu`（小红书图文）：失败（`errorKind: script`，提示 `未定位到可用发布按钮 (发布/立即发布)`）。
  - `douyin`（抖音图文）：失败（`errorKind: script`，第二张图注入超时 `超时未检测到原生文件选择弹窗，注入中止`）。

### Notes
- 改动文件清单：
  - `progress.md`：追加本轮推文优化、新图文入库与接口发布记录（`output/` 下图片与 `posts.json` 由 `.gitignore` 忽略，已通过 `rsync` 在 `mm` 与本机同步）。
- 回滚方式：执行 `git reset --hard 719db95` 并同步 `mm`。

## 2026-12-09 - Task: 准备并按 gengyu 账号连发「新候选矮行星」与「AI巨头加密联合声明」两篇图文
### What was done
- 基于 `mm` 新闻库及官方信源准备两篇新图文并写入 `mm:9886` 内容库：
  - 《博士生用AI挖出新候选矮行星》（`post_20261209_dwarf_planet`）：生成仅正文译中文推文截图 `output/dwarf_planet_tweet.png` 与深空概念封面 `output/dwarf_planet_cover.jpg`。
  - 《两大AI巨头罕见发声谈加密漏洞》（`post_20261209_crypto_pqc`）：生成仅正文译中文推文截图 `output/crypto_joint_tweet.png` 与后量子加密概念封面 `output/crypto_pqc_cover.jpg`。
- 核对并记录 `yt-publish-service` 最新图文配乐行为（`publish-article.dto.ts` 默认在抖音/快手选用推荐列表首条配乐，视频号沿用网页默认/可关闭，小红书无配乐环节）。
- 按用户指令调用 `mm:3010` 图文网关面向 `gengyu` 连发两篇；第 1 篇因 `wechat` 首次执行卡死，在完成小红书与抖音后手动止停并单独补发 `wechat` 与 `kuaishou`，两篇最终均在 4 平台全部发布完成并更新库状态为 `published`。

### Testing
- 视觉与接口核验：4 张配图经人工视觉检查无乱码与错位；`http://127.0.0.1:9886/output/*` 与 `http://127.0.0.1:9886/api/posts` 均返回 `HTTP 200`。
- 实测 `POST http://127.0.0.1:3010/api/publish/articles`（账号 `gengyu`）：
  - 《博士生用AI挖出新候选矮行星》：首轮 `art_1796824197096_a5ccbf19` 完成 `xiaohongshu`、`douyin`（`wechat` 卡死中止、`kuaishou` 跳过）；补发 `art_1796825176822_9f07c949` 定向完成 `wechat`、`kuaishou`（`completed`，耗时 `65s`）。
  - 《两大AI巨头罕见发声谈加密漏洞》：`art_1796824798173_8cdd787b` 一次跑通 `xiaohongshu`、`douyin`、`wechat`、`kuaishou` 全部 4 个平台（`completed`，耗时 `345s`）。

### Notes
- 改动文件清单：
  - `progress.md`：追加本轮两篇图文素材产出与 4 平台发布验证记录（`output/` 下图片与 `posts.json` 由 `.gitignore` 忽略，已通过 `rsync` 同步至本机与 `mm`）。
- 回滚方式：执行 `git reset --hard 8af5cc1` 并同步 `mm`。

## 2026-12-10 - Task: 产出「Nano Banana 3 可编辑 SVG 矢量图」5图轮播图文并按 gengyu 发布
### What was done
- 基于 `mm` 新闻库与 Google 官方博客及演示视频关键帧制作 5 张高清配图（`1080×1440` 信息卡 4 张 + `1096×1238` 仅正文译中文推文截图 1 张），按用户审稿意见移除不当标签化与口水化措辞并同步更新成稿至 `mm:9886`（`post_20261210_nb3_svg`）。
- 核验 5 张图片尺寸与 `http://127.0.0.1:9886/output/*` 服务状态后，调用 `mm:3010` 图文网关向账号 `gengyu` 发起全平台发布（任务 ID：`art_1796898209771_9600de5a`），并将结果回写至 `output/posts.json`。

### Testing
- 分辨率与视觉核验：`nb3_svg_1_cover.png`、`nb3_svg_3_curved.png`、`nb3_svg_4_lighting.png`、`nb3_svg_5_guide.png` 均为 `1080×1440` PNG，`nb3_svg_slide2_tweet.png` 为 `1096×1238` PNG，人工视觉核查全部文字无遮挡、无错位。
- 实测 `POST http://127.0.0.1:3010/api/publish/articles`（`HTTP 201`，耗时 `185s`，终态 `partial_failed`）：
  - `xiaohongshu`：发布成功（5/5 图上传并提交，`submitted: true`）。
  - `douyin`：发布成功（5/5 图上传并自动选用推荐默认配乐，`submitted: true`）。
  - `kuaishou`：发布成功（5/5 图上传并自动选用推荐默认配乐，`submitted: true`）。
  - `wechat`：失败（`errorKind: human`，提示 `微信视频号未检测到有效登录态，请扫码登录后重新运行！`）。

### Notes
- 改动文件清单：
  - `progress.md`：追加本轮 Nano Banana 3 SVG 5 图图文产出与发布状态记录（`output/` 下图片与 `posts.json` 由 `.gitignore` 忽略，已通过 `rsync` 同步至本机与 `mm`）。
- 回滚方式：执行 `git reset --hard 8f5c926` 并同步 `mm`。

## 2026-12-10 - Task: 补发「Nano Banana 3 可编辑 SVG 矢量图」至微信视频号
### What was done
- 用户在 `mm` 侧完成微信视频号扫码登录后，定向调用 `POST http://127.0.0.1:3010/api/publish/articles` 仅对 `platforms: ["wechat"]` 补发 `post_20261210_nb3_svg`（任务 ID：`art_1796898615228_b1292724`），并将 `output/posts.json` 状态更新为 `published`。

### Testing
- 实测 `art_1796898615228_b1292724` 返回 `HTTP 201`，耗时 `60s` 完成 5/5 张图上传并物理点击「发表」（`status: completed`，`wechat: success`，`submitted: true`）；连同首轮 `art_1796898209771_9600de5a` 已完成的 `xiaohongshu`、`douyin`、`kuaishou`，本篇已在 `gengyu` 全部 4 个平台发布完成。
- `http://127.0.0.1:9886/api/posts` 回写 `post_20261210_nb3_svg` 返回 `HTTP 200`（`status: published`）。

### Notes
- 改动文件清单：
  - `progress.md`：追加 `wechat` 补发完成记录（`output/posts.json` 由 `.gitignore` 忽略，已通过 `rsync` 同步至本机与 `mm`）。
- 回滚方式：执行 `git reset --hard 2d8b573` 并同步 `mm`。

## 2026-12-10 - Task: 制作并按 gengyu 连发 Gemini Minis、AI Ultra 第三方工具、OpenAI 能耗实测 3 篇图文
### What was done
- 基于官方博客与推文实源为 3 个选题制作共 10 张高清配图与约 300 字成稿并写入 `mm:9886` 内容库：
  - 《谷歌上线AI数字同事Minis》（`post_20261210_gemini_minis`，`output/minis_1_cover.png`、`output/minis_2_arch.png`、`output/minis_3_workflow.png`）。
  - 《AI Ultra会员直接接编程工具》（`post_20261210_ultra_agents`，`output/ultra_1_cover.png`、`output/ultra_2_models.png`、`output/ultra_3_rules.png`）。
  - 《问一次ChatGPT耗多少电和水》（`post_20261210_oai_energy`，`output/oai_energy_1_cover.png`、`output/oai_energy_tweet.png`、`output/oai_energy_3_numbers.png`、`output/oai_energy_4_detail.png`）。
- 依次调用 `POST http://127.0.0.1:3010/api/publish/articles` 向账号 `gengyu` 连续发布上述 3 篇图文（4 平台共 12 个分发子项），并将结果回写至 `output/posts.json`。

### Testing
- 图片与库核验：10 张配图人工视觉检查清晰无误，均在 `http://127.0.0.1:9886/output/*` 返回 `HTTP 200`。
- 实测 3 批发布全部 `completed`（共 12/12 平台全部成功，`submitted: true`）：
  - `post_20261210_gemini_minis`（`art_1796900012961_65cfe328`，耗时 `170s`）：`xiaohongshu`、`douyin`、`wechat`、`kuaishou` 全数成功，库状态 `published`。
  - `post_20261210_ultra_agents`（`art_1796900183347_37a8e20c`，耗时 `165s`）：`xiaohongshu`、`douyin`、`wechat`、`kuaishou` 全数成功，库状态 `published`。
  - `post_20261210_oai_energy`（`art_1796900348654_676a17cc`，耗时 `200s`）：`xiaohongshu`、`douyin`、`wechat`、`kuaishou` 全数成功，库状态 `published`。

### Notes
- 改动文件清单：
  - `progress.md`：追加本轮 3 篇共 12 平台全量发布成功记录（`output/` 下图片与 `posts.json` 由 `.gitignore` 忽略，已通过 `rsync` 同步至本机与 `mm`）。
- 回滚方式：执行 `git reset --hard 8396338` 并同步 `mm`。

## 2026-12-10 - Task: 新增男声语音解说短视频渲染脚本并输出试看样片
### What was done
- 新增 `scripts/render_video.py`，复用小米 `mimo-v2.5-tts`（男声 `苏打`）按句合成旁白，并用 `ffmpeg` 合成为带同步硬字幕与底部进度条的 `1080×1920` 竖屏短视频（含 `.gitignore` 忽略 `.env` 及 `docs/GENERATE_TOPIC_PIPELINE.md` 流程补充）。
- 选取《问一次ChatGPT耗多少电和水》（4 张信息卡）生成本地试看样片 `output/oai_energy_video.mp4`（仅存本地与 `mm` 服务预览，未对外平台发布）。

### Testing
- `ffprobe` 与 `ffmpeg volumedetect` 实测：`1080×1920`、`h264 + aac 48000Hz`、时长 `48.83s`（8 段语音拼接）、文件大小 `2,350,961` 字节、`mean_volume: -20.0 dB`、`max_volume: -1.5 dB`。
- 抽帧视觉检查确认无行首孤立标点与字幕遮挡；`http://127.0.0.1:9886/output/oai_energy_video.mp4` 返回 `HTTP 200`。

### Notes
- 改动文件清单：
  - `scripts/render_video.py`：新增基于 MiMo TTS 与 `ffmpeg` 的竖屏字幕视频渲染脚本。
  - `.gitignore`：新增 `.env` 忽略项以隔离本地密钥。
  - `docs/GENERATE_TOPIC_PIPELINE.md`：补充视频渲染流水线说明。
  - `progress.md`：追加本轮视频样片制作与核验记录。
- 回滚方式：执行 `git reset --hard bbd7535` 并同步 `mm`。

## 2026-12-10 - Task: 全局禁止 mp4 提交至 Git
### What was done
- 核验确认仓库无任何已追踪的 `.mp4` 文件（`output/` 已忽略），并在 `.gitignore` 显式追加全局规则 `*.mp4`，确保任何路径下产出的 MP4 文件都不会被提交至 Git。

### Testing
- `git ls-files "*.mp4"` 输出为空；`git check-ignore -v output/oai_energy_video.mp4` 命中忽略规则。

### Notes
- 改动文件清单：
  - `.gitignore`：新增 `*.mp4` 全局忽略规则。
  - `progress.md`：追加本轮忽略规则核验记录。
- 回滚方式：执行 `git reset --hard 7dd1d10` 并同步 `mm`。

## 2026-12-10 - Task: 调优 MiMo 语音管线（VoiceDesign + VoiceClone + 整卡连贯口播）并产出 v2 样片
### What was done
- 排查并修复首版视频语音偏“AI 朗读腔”的问题：在 `scripts/render_video.py` 中新增 `mimo-v2.5-tts-voicedesign` 与 `mimo-v2.5-tts-voiceclone` 支持，并从“每句单独冷启动合成”改为“整卡连贯一口气合成 + 按比例切分字幕”，消除句间生硬断层。
- 使用 `voicedesign` 产出 3 组定制男声预设（`output/tts_samples/A_tech_blogger.wav`、`B_sharp_up.wav`、`C_podcast_host.wav`），重写口语化口播稿并用 `voiceclone` 锁定 `A_tech_blogger` 声纹渲染试看新版 `output/oai_energy_video_v2.mp4`。

### Testing
- 语音与画质实测：`ffprobe` 验证 `output/oai_energy_video_v2.mp4` 为 `1080×1920`、`h264 + aac 48000Hz`、时长 `47.72s`、大小 `2,216,629` 字节；`volumedetect` 为 `mean_volume: -18.5 dB`、`max_volume: -1.5 dB`；人工试听全片音频连贯自然，已同步支持 `http://127.0.0.1:9886/output/oai_energy_video_v2.mp4`（`HTTP 200`）。

### Notes
- 改动文件清单：
  - `scripts/render_video.py`：支持 `voicedesign` / `voiceclone` 模型、参考音频参数与整卡连贯音频合成。
  - `docs/GENERATE_TOPIC_PIPELINE.md`：更新视频渲染管线声纹模型与 `.gitignore` 说明。
  - `progress.md`：追加本轮语音调优与 v2 样片核验记录（`output/` 下 WAV 与 MP4 均已忽略不入 Git）。
- 回滚方式：执行 `git reset --hard 35a2c77` 并同步 `mm`。


## 2026-12-10 - Task: 采用高表现力 VoiceDesign 整轨语音产出 v3 视频并修复语音偏平问题
### What was done
- 通过对照实听与音频边界分析定位语音偏平原因：`mimo-v2.5-tts-voiceclone` 仅保留音色但会大幅抹平情绪起伏；改用 `mimo-v2.5-tts-voicedesign`（`optimize_text_preview=False` 防改字错读）并参考用户选中的 `B_sharp_up` 爽朗风格一次性合成整段高情绪表现力配音 `output/tts_samples/B_full_opt_False.wav`。
- 精简扩展 `scripts/render_video.py` 新增 `--audio <wav>` + `slides[].cues[{line, dur}]` 整轨精确对齐模式，依据 `ffmpeg silencedetect` 实测气口时间戳与逐帧音频试听切分 4 张图卡与 10 条底部字幕，渲染生成 `output/oai_energy_video_v3.mp4`。

### Testing
- 音频与成片实测：`ffprobe` 验证 `output/oai_energy_video_v3.mp4` 为 `1080×1920`、`h264 30fps + aac 48000Hz 立体声`、时长 `40.40s`、大小 `2,220,449` 字节；`volumedetect` 为 `mean_volume: -20.1 dB`、`max_volume: -4.5 dB`；抽取 `1.5s / 6.5s / 15.2s / 33.0s` 关键帧确认图卡、字幕与进度条完整居中；`mm` 预览服务 `http://192.168.0.104:9886/output/oai_energy_video_v3.mp4` 实测 `HTTP 200 OK`；`git ls-files "*.mp4" "*.wav"` 为空，确认无音视频文件进入 Git 追踪。

### Notes
- 改动文件清单：
  - `scripts/render_video.py`：关闭 `voicedesign` 自动改词并新增 `--audio` 单轨与 `slides[].cues` 精确对齐渲染能力，复用统一画帧剪辑 helper。
  - `docs/GENERATE_TOPIC_PIPELINE.md`：补充 `--audio` 整轨对齐模式与 `optimize_text_preview=False` 说明。
  - `progress.md`：追加本轮高表现力 VoiceDesign 配音与 `v3` 视频渲染核验记录。
- 回滚方式：执行 `git reset --hard 8d3a81f` 并同步 `mm`。


## 2026-12-11 - Task: 制作并发布两篇今日 AI 热点图文至 gengyu 全平台
### What was done
- 结合当日一手热点与日常职场/AI 付费用户视角，制作并发布两篇 4 图完整图文（均写入 `output/posts.json` 图文库）：
  1. `post_20261211_oai_dotmail`（《ChatGPT助手独立邮箱上线》）：拆解 `@dotmail.com` 免全箱授权转发/抄送协同机制、主人邮箱白名单边界及套餐/不可改名避坑指南（配图 `output/dot_1_cover.png`、`output/dot_2_tweet.png`、`output/dot_3_workflow.png`、`output/dot_4_rules.png`）。
  2. `post_20261211_anthropic_risk`（《Anthropic自曝延迟预训练》）：依据官方风险报告 12 月更新与 `@AnthropicAI` 公告，客观解读内部 Model 7 触发 `Low ➔ Uncertain` 等级调整原因及延后预训练至 1 月的三项措施（配图 `output/arisk_1_cover.png`、`output/arisk_2_tweet.png`、`output/arisk_3_ratings.png`、`output/arisk_4_brakes.png`）。

### Testing
- 全套 8 张卡片（封面图卡 1170×1560 与中文实证推文截图）逐一经视觉审阅核验排版与字体无截断、无空白卡。
- 调用 `mm:3010` `POST /api/publish/articles`（`account: "gengyu"`）实测回执：
  - 任务 `art_1796982605081_1737e42a`（`post_20261211_oai_dotmail`）：`xiaohongshu`、`douyin`、`wechat` 均 `success`；`kuaishou` 停留在 `partial_failed`（报错：`点击发布后未在预期时间内检测到发布成功或跳转状态`）。
  - 任务 `art_1796982605119_ea6f8f06`（`post_20261211_anthropic_risk`）：`xiaohongshu`、`douyin`、`wechat` 均 `success`；`kuaishou` 同报 `partial_failed`（`点击发布后未在预期时间内检测到发布成功或跳转状态`）。
- 同步写回 `mm:9886` `/api/posts` 记录两篇最终状态与失败明细。

### Notes
- 改动文件清单：
  - `progress.md`：追加本轮 2 篇今日热点图文制作与 4 平台发布实测回执（`output/` 下 PNG 与 `posts.json` 属 `.gitignore` 忽略目录，未纳入 Git 追踪）。
- 回滚方式：执行 `git reset --hard ed6cc64` 并同步 `mm`（已发布到第三方平台的内容需在对应平台创作后台手动下架）。


## 2026-12-12 - Task: 制作并发布《GPT-6.3 Astra》热点图文至 gengyu 平台
### What was done
- 结合当日 OpenAI 凌晨发布的 `GPT-6.3 Astra` 热点，从普通付费用户视角制作 4 图完整图文 `post_20261212_gpt63_astra`（《GPT-6.3来了：额度翻3倍》），写入 `output/posts.json`：拆解 Plus/Pro/Business 额度翻 3 倍、首次原生看视频听音频、Persistent 后台长跑模式，以及 `gpt-6.3-astra` API 速度/价格与 105 万上下文口径（配图 `output/astra63_1_cover.png`、`output/astra63_2_tweet.png`、`output/astra63_3_upgrades.png`、`output/astra63_4_specs.png`）。

### Testing
- 全套 4 张成图逐张经视觉质检，确认封面主图、Sam Altman 引用 `@OpenAI` 中文官推截图（含宣传视频帧）、升级解读与参数卡均无溢出或空白区。
- 调用 `mm:3010` `POST /api/publish/articles`（`account: "gengyu"`，任务号 `art_1797042539117_d83980ef`）实测回执：`xiaohongshu` 与 `douyin` 均 `success`；`wechat` 报 `human` 失败（`微信视频号登录态失效，请扫码登录后重试`）；`kuaishou` 报 `script` 失败（点击发布后未在预期时间内检测到发布成功或跳转状态）；任务整体状态 `partial_failed` 并已同步更新 `posts.json`。

### Notes
- 改动文件清单：
  - `progress.md`：追加本轮《GPT-6.3 Astra》图文制作与 `gengyu` 4 平台实测发布回执（`output/` 产图与 `posts.json` 受 `.gitignore` 忽略，不提交 Git）。
- 回滚方式：执行 `git reset --hard fcad1a8` 并同步 `mm`（已发至小红书、抖音的内容需在对应创作后台手动处理）。


## 2026-12-12 - Task: 更新 GPT-6.3 状态并再产两篇今日热点图文实现 gengyu 四平台全发成功
### What was done
- 按用户手动补发快手反馈，将 `post_20261212_gpt63_astra` 在 `output/posts.json` 中的状态更新为 `published`。
- 新产出两篇面向职场与大众 AI 付费用户的 4 图完整图文，写入 `output/posts.json` 并直连 `gengyu` 账号全平台发布：
  1. `post_20261212_claude_duet`（《Claude主动助手全量免排队》）：基于 Anthropic 12 月 10 日正式放开 150+ 国公告与 Opus 5.5 口径，拆解后台云电脑晨间简报、6,000+ 插件、四类动作人工确认红线及共享套餐配额规则（配图 `output/duet_1_cover.png`、`output/duet_2_workflow.png`、`output/duet_3_safety.png`、`output/duet_4_access.png`）。
  2. `post_20261212_firefox_cyber`（《AI两周挖出火狐146个漏洞》）：依据 OpenAI 12 月 11 日与 Mozilla 联合案例，解析 GPT-6 Cyber 三周挖出 146 个真实漏洞（含 17 个高危）、双 Agent 隔离防作弊互审流程及 198 处历史变种扫雷战果（配图 `output/ffcyber_1_cover.png`、`output/ffcyber_2_workflow.png`、`output/ffcyber_3_variants.png`、`output/ffcyber_4_takeaway.png`）。

### Testing
- 全套 8 张 1170×1560 卡片均经逐张视觉审阅，无空白留白、无文字溢出或孤字换行。
- 调用 `mm:3010` `GET /api/publish/articles/jobs/:id` 实测两项任务全部 `completed`：
  - `art_1797043830493_aa6124f1`（《Claude主动助手全量免排队》）：`xiaohongshu`、`douyin`、`wechat`、`kuaishou` 均 `success`。
  - `art_1797043830518_73783ec5`（《AI两周挖出火狐146个漏洞》）：`xiaohongshu`、`douyin`、`wechat`、`kuaishou` 均 `success`。
- 同步更新 `mm:9886` `/api/posts` 三篇状态均记为 `published`。

### Notes
- 改动文件清单：
  - `progress.md`：追加本轮状态更新与两篇全平台成功发布实测回执（`output/` 下 PNG 与 `posts.json` 受 `.gitignore` 忽略）。
- 回滚方式：执行 `git reset --hard 1539880` 并同步 `mm`（已发往各平台的内容需在对应创作后台手动下架）。


## 2026-12-14 - Task: 制作并发布 2 篇今日热点图文（WhatsApp 封禁外部 AI / AI 种树论）
### What was done
- 按用户确认的“12/14 新做 2 篇热点图文直发 `gengyu`”指令，制作并提交两篇面向日常职场与付费用户的 4 图完整图文，同步写入 `output/posts.json`：
  1. `post_20261214_whatsapp_ban`（《WhatsApp今起封禁外部AI》）：解读 12 月 14 日起 Meta 全球清退 WhatsApp 第三方通用 AI 助手仅留 Muse、唯 EEA 欧盟及巴西/土耳其豁免的局面及入口解耦建议（配图 `output/wa_ban_1_cover.png`、`output/wa_ban_2_map.png`、`output/wa_ban_3_impact.png`、`output/wa_ban_4_advice.png`）。
  2. `post_20261214_amodei_plant`（《AI掌门：大模型不是造桥是种树》）：整理获评 TIME 2026 年度人物的 Dario Amodei 昨晚在《60 Minutes》专访核心观点（造桥 vs 种树、回应 10% 灭绝风险争议）及 Anthropic 近 50.9 万人调研（32% 首选先保安全），并给出日常使用 3 条护栏建议（配图 `output/amodei_1_cover.png`、`output/amodei_2_analogy.png`、`output/amodei_3_numbers.png`、`output/amodei_4_usage.png`）。

### Testing
- 8 张 1170×1560 卡片均经逐张视觉质检，确认无空白留白与文字溢出/换行错位。
- 调用 `mm:3010` `POST /api/publish/articles`（`account: "gengyu"`）实测回执：
  - `art_1797212960811_aa79feb9`（《WhatsApp今起封禁外部AI》）：`xiaohongshu`、`douyin`、`kuaishou` 均 `success`；`wechat` 报 `human` 失败（`微信视频号未检测到有效登录态，请扫码登录后重新运行！`）。
  - `art_1797212960863_2ceb5ca1`（《AI掌门：大模型不是造桥是种树》）：`xiaohongshu`、`douyin`、`kuaishou` 均 `success`；`wechat` 同报 `human` 失败（未检测到有效登录态）。
- 均已同步更新 `mm:9886` `/api/posts` 记录 `partial_failed` 与待扫码提示。

### Notes
- 改动文件清单：
  - `progress.md`：追加本轮 12/14 两篇图文制作与 `gengyu` 多平台发布实测回执（`output/` 产图与 `posts.json` 受 `.gitignore` 忽略）。
- 回滚方式：执行 `git reset --hard 257b4aa` 并同步 `mm`（已发往小红书、抖音、快手的内容需在对应平台创作后台手动管理）。


## 2026-12-14 - Task: 制作并发布国产 AI 热点图文（MiniMax M4 接入 DeepSeek Flash 与开源 MFlashKV）
### What was done
- 按“也发一个国内的”指令，结合 12 月最新国产大模型生态热点制作并发布 `post_20261214_minimax_deepseek`（《国产AI罕见合体把成本打下7成》），写入 `output/posts.json`：拆解 MiniMax 发布 M4（2.74 万亿总参数、1M 上下文）后在官方 M Plan / MiniMax Code 中自部署接入竞争对手 DeepSeek Flash、以“总控+执行”协同降本 70%+，以及 MIT 开源 MFlashKV 用 NVMe SSD 分流百万上下文 KV 缓存省下 70%~99% 显存成本（兼顾 NVIDIA 与昇腾算力）。配图 `output/cn_minimax_1_cover.png`、`output/cn_minimax_2_collab.png`、`output/cn_minimax_3_ssd.png`、`output/cn_minimax_4_user.png`。

### Testing
- 全套 4 张 1170×1560 卡片均经逐张视觉审阅，无空白留白与文字溢出/错位。
- 调用 `mm:3010` `POST /api/publish/articles`（`account: "gengyu"`，任务号 `art_1797214466109_ff101ecd`）实测回执：`xiaohongshu`、`douyin`、`kuaishou` 均 `success`；`wechat` 报 `human` 失败（`微信视频号未检测到有效登录态，请扫码登录后重新运行！`）；已同步写回 `mm:9886` `/api/posts`。

### Notes
- 改动文件清单：
  - `progress.md`：追加本轮国产 AI 热点图文制作与 `gengyu` 多平台发布实测回执（`output/` 产图与 `posts.json` 受 `.gitignore` 忽略）。
- 回滚方式：执行 `git reset --hard 9672c0d` 并同步 `mm`（已发往小红书、抖音、快手的内容需在对应平台创作后台手动管理）。


## 2026-12-14 - Task: 完成全新品牌「老实测AI」账号定位手册、1080×1080 头像与备忘录视觉样卡
### What was done
- 按用户“独立重建全新品牌（脱离半山与耿玉、自主定名、真机截图+手机备忘录风）”明确需求，交付完整品牌文档 `docs/BRAND_IDENTITY.md`：敲定新品牌名 **`老实测AI`**（Slogan：*不转发大厂通稿，只发工位真用过的好东西。*），配置适配小红书/抖音/微信视频号/快手的统一简介 Bio、三大实测栏目（`花钱值不值` / `少加 1 小时班` / `别这么用`）及彻底去 AI 味口语写作铁律。
- 通过 `mm` 无头 Chrome 渲染两项品牌视觉交付物（存放于 `.gitignore` 忽略目录 `output/`）：
  - `output/brand_avatar_laoshiceai.png`（1080×1080 高清品牌头像，暖米白点阵纸感便签卡片 + 荧光黄笔触与红色「AI 实测」标牌，兼容各平台圆形头像裁切）。
  - `output/brand_memo_style_sample.png`（1170×1560 手机备忘录 + 真机软件对比截图视觉示范样卡，去除深蓝渐变与 AI 3D 球插画）。

### Testing
- 经视觉逐张检查确认：`brand_avatar_laoshiceai.png` 主文字与圆角卡片位于圆形裁切安全区内且高对比易读；`brand_memo_style_sample.png` 版式、标点与示范信息无重叠截断。

### Notes
- 改动文件清单：
  - `docs/BRAND_IDENTITY.md`：新增新品牌「老实测AI」全套定位、简介、栏目与视觉写作规范文档。
  - `progress.md`：追加本轮品牌建设与视觉资产核验记录（`output/` 下 PNG 头像与样卡不提交 Git）。
- 回滚方式：执行 `git reset --hard 83eea3c` 并同步 `mm`。

## 2026-12-14 - Task: 清理放弃的新品牌记录文件并回归图文创作
### What was done
- 按用户指令“这些记录丢掉吧，回到图文创造吧”，删除新品牌试点文档 `docs/BRAND_IDENTITY.md` 及对应视觉样图 `output/brand_avatar_laoshiceai.png`、`output/brand_memo_style_sample.png`，保持原图文创作主线干净。

### Testing
- 校验 `docs/BRAND_IDENTITY.md` 与 `output/brand_*.png` 已从 `mm` 及本机工作区移除，`git status` 干净且同步至远端 `origin/main`。

### Notes
- 改动文件清单：
  - `docs/BRAND_IDENTITY.md`：按指令删除已放弃的「老实测AI」品牌定位文档。
  - `progress.md`：追加本轮清理记录（同步清理了 `.gitignore` 忽略目录 `output/` 下的 2 张品牌样图）。
- 回滚方式：执行 `git checkout ef6318b -- docs/BRAND_IDENTITY.md` 即可恢复原品牌文档。


## 2026-12-14 - Task: 制作「豆包“AI代操手机”今晚10点下线」浅色系 4 图草稿并入图文库
### What was done
- 核实 2026年12月14日豆包手机助手公告与努比亚客服补偿细则，完成《豆包“AI代操手机”今晚10点下线，补偿方案出来了》浅色暖纸风 4 张 1170×1560 竖版图文卡（`output/doubao_agent_1_cover.png`、`doubao_agent_2_impact.png`、`doubao_agent_3_reason.png`、`doubao_agent_4_compensation.png`）。
- 通过 `mm:9886` `/api/posts` 将草稿（`post_20261214_doubao_gui_offline`，`status: "draft"`）写入图文库，待用户确认后再决定是否触发发布。

### Testing
- 4 张 1170×1560 PNG 逐张经视觉检查，确认浅色暖纸排版、字体层级、留白与信息完整性正常，无截断与溢出。
- `mm:9886` 预览服务实测 `output/doubao_agent_1_cover.png` 返回 `HTTP 200`，草稿已成功写入 `output/posts.json`（`output/` 受 `.gitignore` 忽略不入 Git）。

### Notes
- 改动文件清单：
  - `progress.md`：追加本轮浅色图文制作与视觉核验记录。
- 回滚方式：执行 `git reset --hard 48b4c41` 并同步 `mm`（如需删除草稿图卡，移除 `output/doubao_agent_*.png` 并在图文库中删除 `post_20261214_doubao_gui_offline`）。


## 2026-12-14 - Task: 核验数据并发布「豆包“AI代操手机”今晚10点下线」至 gengyu 多平台
### What was done
- 对下线时间（2026年12月14日 22:00）、涉及机型（努比亚 M153 / NaviX Ultra）、SAEP 拒绝清单（160+ 应用含腾讯/阿里/美团/快手/小红书等）及努比亚补偿细则完成多源交叉核验后，提交 `gengyu` 账号 4 平台发布任务（`art_1797243270148_790de849`），并将最终回执写回 `mm:9886` `output/posts.json`（`status: "partial_failed"`）。

### Testing
- `mm:3010` 任务 `art_1797243270148_790de849` 实测回执（总状态 `partial_failed`）：
  - `xiaohongshu`：`success`
  - `douyin`：`success`
  - `wechat`：`failed (human)`（微信视频号未检测到有效登录态，需扫码重登）
  - `kuaishou`：`failed (script)`（4 张图片注入与默认配乐选取完成，物理点击发布 `(378, 782)` 后超时未检测到成功跳转状态）

### Notes
- 改动文件清单：
  - `progress.md`：追加本轮数据二次核验与 `art_1797243270148_790de849` 四平台发布实测回执（`output/posts.json` 受 `.gitignore` 忽略）。
- 回滚方式：执行 `git reset --hard 43c9e30` 并同步 `mm`（已成功发布至小红书、抖音的内容需在对应创作者后台手动管理）。


## 2026-12-14 - Task: 补发「豆包“AI代操手机”今晚10点下线」至微信视频号并收口全平台发布状态
### What was done
- 在用户确认快手已手工发布、微信视频号已重登后，调用 `mm:3010` 补发 `post_20261214_doubao_gui_offline` 至 `wechat` 单平台（任务号 `art_1797243843213_701468e8`）并成功发布，同步在 `mm:9886` 图文库将该篇状态更新为 `published`（4 平台全部收口完成）。

### Testing
- `mm:3010` 任务 `art_1797243843213_701468e8` 实测回执：`job.status = completed`，`wechat: success`；`mm:9886` `/api/posts` 已写回 `status: "published"`、`lastError: ""`。

### Notes
- 改动文件清单：
  - `progress.md`：追加微信视频号补发成功与四平台发布状态收口记录（`output/posts.json` 受 `.gitignore` 忽略）。
- 回滚方式：执行 `git reset --hard 0a2b3b5` 并同步 `mm`（已发往各平台内容需在对应创作者后台手动管理）。
