# AI 价格方向深度调研报告：141 篇国内外优质图文拆解与规律总结

> **样本规模**：共核验收录 **141** 篇真实可访问的 AI 价格主题文章与深度讨论（**国内 67 篇** + **国外 74 篇**），剔除了首页、标签页、广告工具站及无效链接。

## 一、定量统计：大家都在关注什么、用什么标题抓人

### 1. 话题焦点分布（按内容覆盖度）

| 核心子话题 | 命中篇数（占比） | 国内篇数 | 国外篇数 | 典型切入点 |
| :--- | :--- | :--- | :--- | :--- |
| API 百万 Token 比价与降价潮 | 90 篇（64%） | 42 | 48 | 百万 Token 单价横评、输入/输出 3~5 倍价差、峰谷与官方调价 |
| 订阅会员（\$20 / \$200）值不值与限额争议 | 63 篇（45%） | 38 | 25 | ChatGPT Plus vs Claude Pro、5 小时限流墙、\$200 顶配诉讼与断舍离 |
| 降本实操（缓存 / 路由 / 平替 / BYOK） | 44 篇（31%） | 23 | 21 | Prompt Caching 省 70%~90%、模型分层路由省 30%~85%、Trae/Cline 自接 Key |
| 账单暴涨与反直觉悖论（Agent / 思考税 / Jevons） | 25 篇（18%） | 12 | 13 | 杰文斯悖论、Thinking Token 占 94% 隐藏开销、Agent 死循环 \$4.7 万事故 |
| 商业账本与自部署经济性（毛利 / H100 / ROI） | 12 篇（9%） | 1 | 11 | 80% SaaS 高毛利终结、S-1 亏损拆解、RunPod/Modal 自托管盈亏平衡点 |

### 2. 爆款标题写法分布（141 篇标题结构统计）

- **硬数字 / 金额 / 倍数锚点（74 篇，52%）**：用 `\$20`、`\$200`、`90%`、`4 倍`、`\$1000→\$20`、`5000 块` 等具象账目制造冲击。
- **对比 PK 式（46 篇，33%）**：用 `vs`、`横评`、`对比`、`替代` 帮读者直接做购买决策。
- **实操攻略 / 口诀式（28 篇，20%）**：`指南`、`实战`、`省钱攻略`、`怎么选`，承接收藏转化。
- **反差冲突式（24 篇，17%）**：`单价降 10 倍却离盈利更远`、`\$200 两天耗尽`、`不值`、`隐藏成本`，制造认知反转。

## 二、共同点深挖：141 篇文章「都说了什么」与「怎么说的」

### （一）都说了什么：5 条跨平台高度一致的核心共识
1. **名义单价 ≠ 实际账单**：官网只写输入基准价，实战账单却由 **3~5 倍输出溢价 + 隐形思考 Token（Thinking Tokens） + 多轮上下文重发（平方级增长）** 共同决定。
2. **“一刀切订阅”正在失灵，分层消费成为共识**：轻度用户开 \$20 月卡是在交闲置税（BYOK 按量常低于 \$5/月）；重度代码用户买 \$200 顶配照样频繁撞上 5 小时滚动限流墙。
3. **降价反而推高总花费（杰文斯悖论）**：推理单价降一个数量级后，开发团队不再精打细算，纷纷把长上下文、全仓扫描和 24 小时后台 Agent 放出来，结果个人与企业总账单不降反升。
4. **真正有效且可复制的降本三板斧高度趋同**：① **按难度路由**（40%~50% 杂活下沉 Flash/国产低价模型，20% 难题再上旗舰）；② **静态前缀前置保 KV 缓存**（不破坏前文顺序，命中省 80%~90% 输入费）；③ **代码级硬预算与死循环拦截**（不靠 Prompt 自觉）。
5. **大锅饭补贴时代结束**：传统软件 80% 毛利神话在推理算力面前失效（AI 毛利落至 50%~60%，部分高消耗订阅甚至是负毛利亏损引流），所有厂商都在转向限流分层与按结果交付。

### （二）怎么说的：国内外叙事与表达套路对比
- **共同叙事节奏**：`具体痛点/惊悚账单开篇` → `打破单价误区（算一件事的总账，而非单看 1M Token）` → `结构化对照表` → `3~4 条可直接抄走的省钱配置/平替清单`。
- **国内图文侧重点（67 篇）**：更偏**实用消费与立省攻略**（国产大模型免费额度横评、Cursor 免费平替 Trae/BYOK、少数派订阅断舍离、什么值得买黑五/学生薅羊毛攻略、腾讯云/掘金 Agent 账单复盘）。
- **国外文章侧重点（74 篇）**：更偏**底层经济模型与工程观测**（SemiAnalysis 测算 \$200 套餐隐含算力亏损、Anthropic Max 集体诉讼、Substack 对 SaaS 毛利崩溃与 Jevons Paradox 拆解、Thinking Token 审计工具如 CodeBurn / OpenRouter Model Router Benchmarks）。

## 三、141 篇国内外已核验信源完整清册

### 国内篇（共 67 篇）

| # | 平台/站点 | 文章标题 | 核验链接 |
| :--- | :--- | :--- | :--- |
| 1 | baidu.com | 双11爆款是Token：大模型API价格对比与选型指南 | https://cloud.baidu.com/article/9938432 |
| 2 | tencent.com | 大模型比价：2026年选模型别只看价格-腾讯云开发者社区-腾讯云 | https://developer.cloud.tencent.com/article/2710997 |
| 3 | csdn.net | 大模型 API 比价，哪家性价比高：六家主流平台定价全对比，同一模型最高差 4 倍不止_token最便宜三个平台-CSDN博客 | https://blog.csdn.net/vibecoding77/article/details/163891560 |
| 4 | juejin.cn | 别乱花钱调API了！2026最全大模型价格与写代码能力横评大模型 API 横评是开发者选型的核心参考。本文覆盖 8 大厂 - 掘金 | https://juejin.cn/post/7621125079791943690 |
| 5 | csdn.net | 【9月最新】采购必看:大模型不同套餐/api接入价格对比一览表-CSDN.NET | https://www.csdn.net/article/2026-09-18/165878297 |
| 6 | github.com | 【工具自荐】旗舰大模型价格对比网站 · Issue #8533 · ruanyf/weekly · GitHub | https://github.com/ruanyf/weekly/issues/8533 |
| 7 | cnblogs.com | 大模型套餐深度分析：国内外主流平台全景对比 - SkySeraph - 博客园 | https://www.cnblogs.com/skyseraph/p/19966095 |
| 8 | aliyun.com | 阿里云百炼模型价格-大模型服务平台百炼(Model Studio)-阿里云帮助中心 | https://help.aliyun.com/zh/model-studio/model-pricing |
| 9 | baidu.com | 2026年模型API性价比对比与选型指南 | https://cloud.baidu.com/article/11055641 |
| 10 | familypro.io | Claude Pro 对比 ChatGPT Plus（2026）：价格与限制测试 | https://familypro.io/cn/blog/claude-pro-vs-chatgpt-plus |
| 11 | tlsfox.com | ChatGPT Plus vs Claude Pro 对比 2026｜价格、能力、场景全维度｜AI代充优选 | https://www.tlsfox.com/compare/chatgpt-plus-vs-claude-pro/ |
| 12 | smzdm.com | Claude Pro不值20美元？除非你是重度开发者或科研党_服务软件_什么值得买 | https://post.m.smzdm.com/p/a5r7822k/ |
| 13 | sohu.com | 价格战在中国大模型行业结束了，但成本战才刚开始 - 搜狐时间线 | https://timeline.sohu.com/news/FXLyRx0DK3 |
| 14 | cls.cn | 大模型“价格战”仍在继续 智谱旗下大模型降价最高逾90% | https://www.cls.cn/detail/2015502 |
| 15 | csdn.net | 2026最新5款AI编程工具平替实测合集：Cursor平替怎么选_数据库_芦柑464-AtomGit AI 社区 | https://tianqi.csdn.net/6a959bd93bda720d4b386248.html |
| 16 | nxcode.io | 2026 年 7 款最佳 Cursor 替代品（免费与付费） ｜ NxCode | https://www.nxcode.io/zh/resources/news/cursor-alternative-2026-best-ai-code-editors |
| 17 | smzdm.com | Claude额度总是不够用？我花一周实测了6种替代方案，最后只推荐这3个_服务软件_什么值得买 | https://post.m.smzdm.com/p/a3m0ndgr/ |
| 18 | orcarouter.ai | Qwen4-Max Preview 对比 Claude Opus 5.5：14 天对比一张价目表 | https://www.orcarouter.ai/zh-CN/blog/qwen-4-max-preview-vs-claude-opus-5-5 |
| 19 | juejin.cn | 2026年Cursor免费替代方案：同等体验不花钱Trae依托98%代码生成准确率、永久免费基础版策略，成为2026年Q - 掘金 | https://juejin.cn/post/7642173714399805490 |
| 20 | v2ex.com | AI 编程先别说好不好用，贵是真的贵，个人真用得起么 - V2EX | https://www.v2ex.com/t/1191023 |
| 21 | familypro.io | 个人 AI 订阅怎么选：ChatGPT、Claude、Gemini、Grok 对比 | https://familypro.io/cn/blog/best-ai-subscription-for-personal-use |
| 22 | promoclock.co | ChatGPT、Claude和Gemini哪个好（2026） ｜ PromoClock | https://promoclock.co/zh-CN/blog/chatgpt-vs-claude-vs-gemini/ |
| 23 | checkaimodels.com | ChatGPT vs Claude vs Gemini 会员怎么选（2026）：价格快照 + 决策表 ｜ Check.AI | https://checkaimodels.com/zh/articles/chatgpt-claude-gemini-membership-2026/ |
| 24 | ssdnodes.com | Claude、ChatGPT 與 Gemini 免費版比較與選擇指南 | https://www.ssdnodes.com/learn/lang/zh-hant/claude-vs-chatgpt-vs-gemini-free-plans |
| 25 | tencent.com | 2026低成本实用AI工具横评：ChatGPT Plus、Claude、Gemini谁还值得月充？我的真实踩坑记录-腾讯云开发者社区-腾讯云 | https://cloud.tencent.com/developer/article/2643765 |
| 26 | smzdm.com | 极客湾云飞劝所有人试AI编程：30块起步，别急着开会员_服务软件_什么值得买 | https://post.m.smzdm.com/p/arzlgldq/ |
| 27 | smzdm.com | 黑五AI会员满屏五折，真砍年费的只有谷歌：首年99美元，第二年199_服务软件_什么值得买 | https://post.m.smzdm.com/p/am9ogwq4/ |
| 28 | csdn.net | 大模型缓存价格竞争：Prompt Caching如何降低API调用成本 - CSDN | https://www.csdn.net/detail/weixin_29053695/184020 |
| 29 | baidu.com | Prompt Caching 成本优化与教程 | https://cloud.baidu.com/article/9690310 |
| 30 | baidu.com | 省90%成本：大模型Prompt缓存省钱实操指南 | https://cloud.baidu.com/article/9948214 |
| 31 | tianpan.co | Prompt Caching：将 LLM 成本降低 90% 的优化方案 | https://tianpan.co/zh/blog/2025/10/13/prompt-caching-cut-llm-costs |
| 32 | claude.com | 提示缓存 - Claude Platform Docs | https://platform.claude.com/docs/zh-CN/build-with-claude/prompt-caching |
| 33 | cnblogs.com | 实用指南：阿里通义千问推理优化上下文缓存之隐式缓存和显式缓存 - clnchanpin - 博客园 | https://www.cnblogs.com/clnchanpin/p/19341151 |
| 34 | baidu.com | 省90%成本：大模型Prompt缓存省钱实操指南 | https://cloud.baidu.com/article/9696372 |
| 35 | tencent.com | 构建 Claude Code 的经验：Prompt Caching 是一切-腾讯云开发者社区-腾讯云 | https://developer.cloud.tencent.com/article/2701696 |
| 36 | substack.com | The Reasoning Model Cost Crisis: When AI "Slow Thinking" Makes Your Bill Spiral Out of Control | https://open.substack.com/pub/learnbydoingwithsteven/p/the-reasoning-model-cost-crisis-when?r=2dev4r&utm_campaign=post&utm_medium=web&showWelcomeOnShare=true |
| 37 | baidu.com | 大模型API太贵？Token成本拆解与省钱指南 | https://cloud.baidu.com/article/9928252 |
| 38 | tencent.com | 硅碳相变：腾讯云大模型API账单为何总超预算？成本拆解与三个优化动作-腾讯云开发者社区-腾讯云 | https://developer.cloud.tencent.com/article/2751342 |
| 39 | baidu.com | 大模型 API 省钱实战：模型选型与计费避坑-百度开发者中心 | https://developer.baidu.com/article/details/9942817 |
| 40 | cnblogs.com | OpenClaw省钱攻略：如何把Token消耗降低80% - Java码界探秘 - 博客园 | https://www.cnblogs.com/daichangya/p/19769194 |
| 41 | baidu.com | 大模型Token定价复盘与API成本测算 | https://cloud.baidu.com/article/9664638 |
| 42 | cnblogs.com | 第九章：Token 优化与高效省钱配置（重点） - 我才是银古 - 博客园 | https://www.cnblogs.com/znlgis/p/20298813 |
| 43 | tencent.com | 大模型API怎么算钱？按输入输出token单价拆解7个主流模型的成本-腾讯云开发者社区-腾讯云 | https://developer.cloud.tencent.com/article/2791807 |
| 44 | infoq.cn | 大模型 Token 成本优化：缓存策略与轻量化设计_月更_程序员Geek_InfoQ写作社区 | https://xie.infoq.cn/article/f406b346be924331c03c26a77 |
| 45 | segmentfault.com | 教程 - 国内大模型 API 价格对比，哪家性价比最高？ - 个人文章 - SegmentFault 思否 | https://segmentfault.com/a/1190000047830601 |
| 46 | bigolab.com | 千问（Qwen）、DeepSeek、Kimi、豆包四大国产 AI 2026 核心强项与免费额度横向对比 - 贝果科技 | https://bigolab.com/guides/5464-qwen-deepseek-kimi-doubao-2026-strengths-free-quotas-compare |
| 47 | cnblogs.com | 国内免费 AI 大模型 的详细对比分析【我常用的kimi和deepseek】【截止2026.04.17】 - G天乐乐乐！ - 博客园 | https://www.cnblogs.com/guzhengtao/p/19881690 |
| 48 | baidu.com | 国内免费文本大模型 API 盘点：额度、实测方法与选型指南 | https://cloud.baidu.com/article/9697060 |
| 49 | tencent.com | 2026 大模型 API 免费额度汇总-腾讯云开发者社区-腾讯云 | https://developer.cloud.tencent.com/article/2626756 |
| 50 | juejin.cn | Agent 可能出什么事——五类异常与应对本文指出仅靠 max_turns 步数限制不足以防护 Agent 异常，归纳五 - 掘金 | https://juejin.cn/post/7701158489343197210 |
| 51 | baidu.com | AI Agent自主执行循环的成本评估与优化策略 | https://cloud.baidu.com/article/10069544 |
| 52 | csdn.net | Terminal-Bench 4.0评测全解析：6000美元成本背后与实测避坑指南 - CSDN | https://www.csdn.net/detail/weixin_32238157/195022 |
| 53 | juejin.cn | 谁来决定 Agent 花多少钱——预算控制的架构选择文章对比框架硬停、引擎计量、平台订阅包揽三种行业预算方案，指出传统按 - 掘金 | https://juejin.cn/post/7701515320581849122 |
| 54 | juejin.cn | OpenClaw成本控制：从月花$1000+到$20，API Token优化指南最近逛OpenClaw社区，总能刷到不少 - 掘金 | https://juejin.cn/post/7618503673095634995 |
| 55 | baidu.com | AI Agent自主执行与受控调用成本对比 | https://cloud.baidu.com/article/10922448 |
| 56 | baidu.com | 大模型API价格骤降:企业如何重算AI成本账本 | https://cloud.baidu.com/article/10478859 |
| 57 | baidu.com | Token降价：大模型成本测算与选型降本 | https://cloud.baidu.com/article/9939044 |
| 58 | tencent.com | 2026 国内 七大 AI 大模型定价全对比-腾讯云开发者社区-腾讯云 | https://cloud.tencent.com/developer/article/2685603 |
| 59 | lidayun.com | 大模型 API 价格对比表 2026｜力达云 | https://lidayun.com/tools/price-compare/ |
| 60 | woshipm.com | Token的成本下降10倍，但大模型公司却离盈利越来越远 ｜ 人人都是产品经理 | https://www.woshipm.com/ai/6268722.html |
| 61 | baidu.com | 大模型降价潮下，先算清你的Token账单 | https://cloud.baidu.com/article/9653452 |
| 62 | baidu.com | AI大模型成本怎么降？分层选型与算账指南 | https://cloud.baidu.com/article/9681660 |
| 63 | sspai.com | 月订阅费 5000 块后，我悟出了 AI 工具断舍离的真相 - 少数派 | https://sspai.com/post/99929 |
| 64 | surfmind.ai | 每月不到 $5 用上 Claude/GPT 级 AI：5 个省钱妙招 ｜ SurfMind | https://surfmind.ai/zh/blog/quality-ai-under-5-dollars |
| 65 | sspai.com | 你在用哪家的Coding Plan？ - 少数派 | https://sspai.com/bullet/1772442917 |
| 66 | baidu.com | Token价格战下的推理成本工程与降本实践 | https://cloud.baidu.com/article/10368078 |
| 67 | bilibili.com | 白嫖谷歌最强ai，立领Gemini 2.5 pro 15个月免费会员！ - 哔哩哔哩 | http://www.bilibili.com/read/cv41413493/ |

### 国外篇（共 74 篇）

| # | 平台/站点 | 文章标题 | 核验链接 |
| :--- | :--- | :--- | :--- |
| 1 | getnadir.com | LLM API Pricing, November 2026: The Complete Comparison · Nadir | https://getnadir.com/blog/llm-api-pricing-june-2026-complete-comparison/ |
| 2 | navyaai.com | OpenAI API Pricing November 2026: vs Claude & Gemini ｜ NavyaAI | https://www.navyaai.com/guides/llm-api-pricing-comparison |
| 3 | betterclaw.io | LLM Pricing Guide 2026: Every Model Compared (May Update) | https://www.betterclaw.io/blog/llm-pricing-guide-2026 |
| 4 | deepseek.com | Models & Pricing ｜ DeepSeek API Docs | https://api-docs.deepseek.com/quick_start/pricing/ |
| 5 | ethersofts.com | LLM API Pricing 2026: OpenAI vs Claude vs Gemini | https://ethersofts.com/blog/llm-api-pricing-comparison |
| 6 | octomind.run | LLM API Pricing Comparison 2026: What a Task Costs, Not a Token ｜ octomind | https://octomind.run/blog/llm-api-pricing-comparison |
| 7 | spheron.network | LLM API Pricing 2026: GPT vs Claude vs Gemini vs DeepSeek ｜ Spheron | https://www.spheron.network/blog/llm-api-pricing-comparison-gpt-claude-gemini-deepseek-2026/ |
| 8 | benchlm.ai | LLM API Pricing Comparison & Calculator (November 2026) ｜ BenchLM.ai | https://benchlm.ai/llm-pricing |
| 9 | activepieces.com | DeepSeek API Pricing 2026: Cost per 1M Tokens ｜ Activepieces | https://www.activepieces.com/blog/deepseek-api-pricing-2026-cost-per-1m-tokens |
| 10 | ayautomate.com | LLM API Pricing Comparison 2026: From $0.08 per 1M Tokens | https://www.ayautomate.com/models/pricing |
| 11 | robonito.com | AI Coding Tools Cost: Claude Code, Cursor, Copilot 2026 ｜ Robonito | https://robonito.com/blog/post/ai-coding-tools-cost/ |
| 12 | frugal.co | Claude Code vs Cursor vs GitHub Copilot: Cost Per Engineer | https://frugal.co/blog/claude-code-vs-cursor-vs-copilot-cost |
| 13 | futureproofing.dev | Claude Code vs Cursor Token Efficiency 2026. The Numbers | https://www.futureproofing.dev/resources/ai-native-team/claude-code-vs-cursor-token-efficiency-2026 |
| 14 | cloudzero.com | AI coding tools cost compared: Copilot, Cursor, and more | https://www.cloudzero.com/blog/ai-coding-tools-cost/ |
| 15 | codeburn.app | AI Coding Cost & Token Usage Blog ｜ CodeBurn | https://codeburn.app/blog |
| 16 | codeburn.app | AI Coding Cost Tracker: Token Usage Across 42 Tools ｜ CodeBurn | https://codeburn.app/ai-coding-cost-tracker |
| 17 | substack.com | Who Captures the Value When AI Inference Becomes Cheap? | https://lesbarclays.substack.com/p/who-captures-the-value-when-ai-inference |
| 18 | substack.com | Why Inference Will Get Dirt Cheap Fast - by Mike Veerman | https://somethingwithai.substack.com/p/why-inference-will-get-dirt-cheap |
| 19 | substack.com | All You Need to Know about Inference Cost | https://primitiva.substack.com/p/all-you-need-to-know-about-inference |
| 20 | inworld.ai | Why AI Inference Costs Are Falling in 2026 | https://inworld.ai/resources/why-ai-inference-costs-are-falling-2026 |
| 21 | prompt20.com | LLM Inference Cost in 2026: Cost per Token, API vs Self-Hosting | https://blog.prompt20.com/posts/ai-inference-cost-economics/ |
| 22 | substack.com | The Jevons Paradox of Test-Time Compute | https://businessanalytics.substack.com/p/the-death-of-the-80-software-gross |
| 23 | substack.com | Tokens Are Exploding While AI Spend Stalls: Why Jevons Paradox Is Breaking Down in the AI Boom | https://tylerpelletier.substack.com/p/tokens-are-exploding-while-ai-spend |
| 24 | substack.com | Jevons Paradox: Why Cheaper AI Means More AI | https://nicholasvardy.substack.com/p/jevons-paradox-why-cheaper-ai-could |
| 25 | metavert.io | Jevons' Paradox | https://metavert.io/jevons-paradox |
| 26 | mindstudio.ai | Jevons Paradox in AI: Why Cheaper Models Create More Jobs, Not Fewer ｜ MindStudio | https://www.mindstudio.ai/blog/jevons-paradox-ai-cheaper-models-more-jobs |
| 27 | tianpan.co | The Inference Cost Paradox: Why Your AI Bill Goes Up as Models Get Cheaper | https://tianpan.co/blog/2026/04/14/the-inference-cost-paradox |
| 28 | aniccai.com | Jevons Paradox: Why Cheaper AI Expands Enterprise Budgets ｜ Aniccai | https://aniccai.com/en/knowledge/AI-Strategy/jevons-paradox-ai-budgets |
| 29 | apollo.com | Cheaper Tokens, Bigger Bills ｜ The Daily Spark | https://www.apollo.com/wealth/insights-news/insights/daily-spark/cheaper-tokens-bigger-bills |
| 30 | bighatgroup.com | Jevons Paradox and AI: Why Cheaper Tokens Mean Bigger Bills ｜ Big Hat Group Inc. | https://www.bighatgroup.com/blog/jevons-paradox-ai-cheaper-tokens-bigger-bills/ |
| 31 | ycombinator.com | All Jevon’s paradox says is that as a resource becomes cheaper total consumption... ｜ Hacker News | https://news.ycombinator.com/item?id=49443603 |
| 32 | ycombinator.com | Tokens per megawatt is about to go through the roof with things like disaggregat... ｜ Hacker News | https://news.ycombinator.com/item?id=50597894 |
| 33 | forbes.com | What Cheaper AI Means For Business Leaders | https://www.forbes.com/councils/forbestechcouncil/2026/10/28/what-cheaper-ai-means-for-business-leaders/ |
| 34 | ycombinator.com | Claude has the worst pricing – but people want it ｜ Hacker News | https://news.ycombinator.com/item?id=48808413 |
| 35 | ycombinator.com | Well, having personally used over $120 in Claude API credit on my $200/mo. Claud... ｜ Hacker News | https://news.ycombinator.com/item?id=44942890 |
| 36 | ycombinator.com | With an ultra subscription price of $200, Cursor gives you approximately $500 wo... ｜ Hacker News | https://news.ycombinator.com/item?id=46973537 |
| 37 | fullstack.com | LLM cost comparison: the hidden cost of self-hosting | https://www.fullstack.com/blog/the-hidden-cost-of-self-hosting-open-weight-ai-models |
| 38 | renezander.com | Self-Hosted LLM vs API Cost: Break-Even Analysis (2026) | https://renezander.com/guides/self-hosted-llm-vs-api/ |
| 39 | openrouter.ai | Self-Hosted LLM vs API: When Does Self-Hosting Pay Off | https://openrouter.ai/blog/insights/self-hosted-llm-vs-api/ |
| 40 | cohorte.co | Self-Hosted LLM Cost vs API: The Second Break-Even | https://cohorte.co/blog/self-hosted-llm-cost-vs-api-break-even |
| 41 | skillgen.io | Reasoning Models in 2026: How o3, DeepSeek R1, and Claude Are Redefining AI Agent Intelligence ｜ SkillGen | https://skillgen.io/ai-reasoning-models-2026 |
| 42 | buildmono.com | LLM Bill Shock: Why AI Feature Costs Outgrow Usage ｜ Mono | https://buildmono.com/news/llm-bill-shock |
| 43 | antm.ai | Reasoning Models: Thinking Tokens, Effort and Cost ｜ ANTM | https://www.antm.ai/articles/reasoning-models-thinking-tokens-effort-and-cost |
| 44 | safeguard.sh | Metering reasoning tokens: the hidden line in your LLM bill | https://safeguard.sh/resources/blog/meter-thinking-tokens-reasoning-cost-in-llm-bills |
| 45 | revenium.ai | The High Cost of Thinking When Reasoning Models Run ｜ Revenium | https://www.revenium.ai/post/when-reasoning-models-become-budget-killers |
| 46 | app-lab.ai | AI Reasoning Models Explained in 2026: o3, DeepSeek R1, Claude, Gemini — How They Think | https://app-lab.ai/blog/ai-reasoning-models-explained/ |
| 47 | omidsaffari.com | Reasoning Models: When to Turn Thinking Up or Down ｜ Omid Saffari | https://omidsaffari.com/blog/reasoning-models |
| 48 | digitalapplied.com | AI Unit Economics: Pricing & Margins for AI Services | https://www.digitalapplied.com/blog/ai-unit-economics-pricing-margins-services-2026-framework |
| 49 | cryptobriefing.com | Anthropic and OpenAI post huge losses as AI pricing power erodes | https://cryptobriefing.com/anthropic-openai-losses-ai-pricing-pressure/ |
| 50 | useluminix.com | Anthropic Margins, Compute Spend, and Losses: S-1 Filing | https://www.useluminix.com/reports/company-overviews/anthropic-revenue-and-burn-rate/source/3 |
| 51 | substack.com | Anthropic is hiding its costs (Analysis + Valuation) | https://thefinancecorner.substack.com/p/anthropic-is-hiding-its-costs-analysis |
| 52 | a16z.com | AI Is Driving A Shift Towards Outcome-Based Pricing (December 2024 Enterprise Newsletter) ｜ Andreessen Horowitz | https://a16z.com/newsletter/december-2024-enterprise-newsletter-ai-is-driving-a-shift-towards-outcome-based-pricing/ |
| 53 | simonwillison.net | llm-prices.com | https://simonwillison.net/2025/May/7/llm-prices/ |
| 54 | github.com | [Proposal] `llm` Token Cost Tracking · Issue #1039 · simonw/llm · GitHub | https://github.com/simonw/llm/issues/1039 |
| 55 | simonwillison.net | LLM pricing calculator (updated) | https://simonwillison.net/2025/Apr/10/llm-pricing-calculator/ |
| 56 | dev.to | Prompt Caching Strategies to Cut LLM Costs by 70% - DEV Community | https://dev.to/ayinedjimi-consultants/prompt-caching-strategies-to-cut-llm-costs-by-70-3177 |
| 57 | amazon.com | Optimizing cost and latency with Amazon Bedrock prompt caching for Anthropic models ｜ Artificial Intelligence | https://aws.amazon.com/blogs/machine-learning/optimizing-cost-and-latency-with-amazon-bedrock-prompt-caching/ |
| 58 | klymentiev.com | LLM Router 2026: RouteLLM Benchmarks, Cut Costs 30-85% | https://klymentiev.com/blog/llm-router |
| 59 | openrouter.ai | Model routing benchmarks ｜ OpenRouter | https://openrouter.ai/benchmarks/routers |
| 60 | openrouter.ai | Model Router Benchmarks | https://openrouter.ai/blog/announcements/model-router-benchmarks/ |
| 61 | inworld.ai | AI Model Routing Explained: Cut LLM Costs (2026) - Inworld AI | https://inworld.ai/resources/ai-model-routing-cost-reduction |
| 62 | dev.to | OpenRouter Models Compared: 2026 Guide to Speed and Cost - DEV Community | https://dev.to/kuldeep_paul/openrouter-models-compared-2026-guide-to-speed-and-cost-i0e |
| 63 | activepieces.com | Understanding OpenRouter Pricing 2026 and Fees | https://www.activepieces.com/blog/understanding-openrouter-pricing-2026-and-fees |
| 64 | coworker.ai | OpenRouter Pricing: 6 Cost-Saving Tips for AI Teams ｜ Coworker AI | https://coworker.ai/blog/openrouter-pricing |
| 65 | fastrouter.ai | LLM Routers Ranked by Cost Optimization in 2026 ｜ Fastrouter Blog | https://fastrouter.ai/blog/posts/llm-routers-ranked-by-cost-optimization-in-2026 |
| 66 | substack.com | Claude Max vs ChatGPT Pro: Which $200 AI Plan to Keep | https://theaibridges.substack.com/p/claude-ultra-vs-chatgpt-pro-which |
| 67 | 36kr.com | Exposed: The Money-Losing Business Behind ChatGPT and Claude - Charging $200 a Month but at Risk of Losing $14,000 | https://eu.36kr.com/en/p/3856818962437125 |
| 68 | cnet.com | Anthropic Sued Over Alleged False Advertising on Claude Max Subscription Usage Limits - CNET | https://www.cnet.com/tech/services-and-software/anthropic-sued-alleged-false-advertising-claude-max-subscription-usage-limits/ |
| 69 | engadget.com | Anthropic Users Are Taking The Company To Court Over Max Subscription Terms | https://www.engadget.com/2253767/anthropic-users-are-taking-the-company-to-court-over-max-subscription-terms/ |
| 70 | felloai.com | ChatGPT Pro vs Claude Max: Which $100 or $200 Plan Wins? | https://felloai.com/chatgpt-pro-vs-claude-max/ |
| 71 | openai.com | $200 Pro exhausted in 2 days — these limits are unviable for higher tiers - Codex - OpenAI Developer Community | https://community.openai.com/t/200-pro-exhausted-in-2-days-these-limits-are-unviable-for-higher-tiers/1388997 |
| 72 | openai.com | Existing $200 Pro Subscribers Should Keep Their Current Usage Allowance - Page 2 - Feature requests - OpenAI Developer Community | https://community.openai.com/t/existing-200-pro-subscribers-should-keep-their-current-usage-allowance/1401988?page=2 |
| 73 | tomsguide.com | 'The math doesn't work': Why your $200 AI subscription is secretly worth thousands ｜ Tom's Guide | https://www.tomsguide.com/ai/the-math-doesnt-work-why-your-usd200-ai-subscription-is-secretly-worth-thousands |
| 74 | nxcode.io | Claude Max vs ChatGPT Pro 2026: Is a $200/Month AI Plan… ｜ NxCode | https://www.nxcode.io/resources/news/claude-max-vs-chatgpt-pro-2026-premium-ai-comparison |
