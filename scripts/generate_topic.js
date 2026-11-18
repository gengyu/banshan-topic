#!/usr/bin/env node
/**
 * generate_topic.js — 一键生成爆款图文包
 *
 * 用法:
 *   node scripts/generate_topic.js                     # 取最新一条有转录的视频
 *   node scripts/generate_topic.js --topic "DeepSeek"  # 按关键词筛选
 *   node scripts/generate_topic.js --id "abc123"       # 指定 video_id
 *   node scripts/generate_topic.js --deploy            # 生成后 rsync 到 ali
 *
 * 输出: output/cover.png, output/xiaohongshu.md, output/wechat.md, output/weibo.md
 */

const { spawn, execSync } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUTPUT = path.join(ROOT, 'output');
const PORT = 9885;
const CHROME_PORT = 9464;

// ─── CLI 参数解析 ───
const args = process.argv.slice(2);
const getArg = (name) => {
  const i = args.indexOf(name);
  return i >= 0 && i + 1 < args.length ? args[i + 1] : null;
};
const hasFlag = (name) => args.includes(name);

const topicKeyword = getArg('--topic');
const videoId = getArg('--id');
const doDeploy = hasFlag('--deploy');

if (hasFlag('--help')) {
  console.log(`用法: node scripts/generate_topic.js [--topic "关键词"] [--id "video_id"] [--deploy]`);
  process.exit(0);
}

// ─── Step 1: 从 mmr 读数据 ───
async function fetchSourceData() {
  console.log('\n[Step 1] 从监控数据库读取素材...');

  let whereClause = `v.ai_summary IS NOT NULL AND v.ai_summary != ''`;
  if (videoId) {
    whereClause += ` AND v.video_id = '${videoId}'`;
  } else if (topicKeyword) {
    whereClause += ` AND (v.title LIKE '%${topicKeyword}%' OR v.ai_summary LIKE '%${topicKeyword}%')`;
  } else {
    // 默认选取字幕长度充足的高密度视频（>2500字），过滤掉1分钟营销宣传短片
    whereClause += ` AND (SELECT length(t.clean_text) FROM transcripts t WHERE t.video_id = v.video_id) > 2500`;
  }

  // 写临时 Python 脚本到本地，scp 到 mmr 执行，避免 SSH 转义地狱
  const pyScript = `import sqlite3, json, sys, subprocess
conn = sqlite3.connect("/Users/gengyu/code/youtube-news-monitor/data/youtube_news.db")
conn.row_factory = sqlite3.Row
cur = conn.cursor()
cur.execute("""
  SELECT v.video_id, v.title, v.ai_summary, v.key_points, v.published_at, v.created_at,
         c.name as channel_name,
         (SELECT t.clean_text FROM transcripts t WHERE t.video_id = v.video_id) as transcript
  FROM videos v
  JOIN channels c ON v.source_id = c.source_id
  WHERE ${whereClause}
  ORDER BY v.id DESC
  LIMIT 1
""")
row = cur.fetchone()
conn.close()
if not row:
    print(json.dumps({"error": "no matching video found"}))
    sys.exit(0)
d = dict(row)

# 动态精准补齐发布时间
pub = (d.get("published_at") or "").strip()
if not pub or len(pub) < 8:
    try:
        out = subprocess.check_output(
            ["/opt/homebrew/bin/yt-dlp", "--no-warnings", "--print", "upload_date", f"https://www.youtube.com/watch?v={d['video_id']}"],
            timeout=8, text=True
        ).strip()
        if len(out) == 8 and out.isdigit():
            pub = f"{out[:4]}-{out[4:6]}-{out[6:8]}"
    except Exception:
        pass
if not pub or len(pub) < 8:
    created = (d.get("created_at") or "").strip()
    pub = created[:10] if created else "2026-11-16"
d["published_date"] = pub

if d.get("transcript") and len(d["transcript"]) > 8000:
    d["transcript"] = d["transcript"][:8000]
print(json.dumps(d, ensure_ascii=False))
`;

  const tmpScript = path.join('/tmp', `bs_query_${Date.now()}.py`);
  fs.writeFileSync(tmpScript, pyScript);

  try {
    execSync(`scp -q ${tmpScript} mmr:/tmp/_bs_query.py`, { timeout: 10000 });
    const result = execSync(`ssh mmr 'python3 /tmp/_bs_query.py && rm -f /tmp/_bs_query.py'`, {
      encoding: 'utf-8',
      timeout: 15000
    }).trim();
    fs.unlinkSync(tmpScript);

    const data = JSON.parse(result);
    if (data.error) {
      console.error(`[Step 1] 错误: ${data.error}`);
      process.exit(1);
    }

    console.log(`[Step 1] 选中: ${data.title}`);
    console.log(`[Step 1] 频道: ${data.channel_name} | 摘要: ${(data.ai_summary || '').length} 字 | 转录: ${(data.transcript || '').length} 字`);
    return data;
  } catch (err) {
    try { fs.unlinkSync(tmpScript); } catch (e) {}
    throw err;
  }
}

// ─── Step 2: LLM 生成文案 ───
async function generateContent(source) {
  console.log('\n[Step 2] 调用 LLM 生成文案...');

  // 读取 API key
  const envContent = execSync(`ssh mmr 'cat /Users/gengyu/code/youtube-news-monitor/.env'`, {
    encoding: 'utf-8',
    timeout: 10000
  });
  const apiKey = envContent.match(/SILICONFLOW_API_KEY=(.+)/)?.[1]?.trim();
  const apiBase = envContent.match(/SILICONFLOW_API_BASE_URL=(.+)/)?.[1]?.trim() || 'https://api.siliconflow.cn/v1';
  // 生产级爆款图文需要顶级垂直思考与写作能力，默认采用 DeepSeek-V3，支持 CLI --model 覆盖
  const model = getArg('--model') || 'deepseek-ai/DeepSeek-V3';

  if (!apiKey) {
    console.error('[Step 2] 未找到 SILICONFLOW_API_KEY');
    process.exit(1);
  }

  const transcript = source.transcript
    ? `\n\n【视频转录节选】\n${source.transcript}`
    : '';

  const prompt = `你是一位专注于前沿科技与高端产业的首席情报分析师。请基于以下素材，撰写一期客观、严肃、带结构化参数表格的前沿技术情报内参。

【素材标题】${source.title}
【发布主体】${source.channel_name}
【发布/监控时间】${source.published_date}（基准年份：2026年）
【AI 摘要】${source.ai_summary}
【内容节选】${transcript}

## ⚠️ 绝对红线与去 AI 味准则（基于 GitHub 开源规范 op7418/Humanizer-zh，严格遵守）：
- 严禁假情绪煽动与网络黑话：严禁出现“🚨”、“突发”、“硬刚”、“大招”、“玩真的”、“烧金条”、“数据轰炸”、“炸裂”、“反击战”、“格局生变”、“天花板”、“降维打击”等。
- 全文禁用感叹号（！），除标题外一律使用平实陈述句号（。）。
- 严禁假对比与起跑式铺垫：彻底删除“这不仅是...更是...”、“以下是你需要知道的”、“让我们深入看看”等。
- 贯彻用户核心原则：“直接讲清楚升级了什么东西，达到了什么效果，工程边界如何”。
- 严禁凭空捏造假数据或虚假剧情。
- 【时间真实性准则】：本素材记录的是 2026 年最新前沿行业事件。素材节选中出现的“2023”、“2024”、“2025”均为视频作者回顾历史演进的参照物。事实快讯的时间必须严格锁定事件真实发生的 2026 年（如 2026年11月）。
- 各字段必须填充你完整撰写的内容，绝不能返回占位符或描述说明！

## 参考范本（严格对照这种严肃、结构化、参数翔实的情报内参风格）：
【参考标题】：俄罗斯成功发射两颗0.5米分辨率对地观测卫星（附带卫星参数）
【参考正文】：
莫斯科时间11月14日凌晨4:16，俄罗斯成功发射入轨两颗0.5米级光学对地观测卫星，搭载“联盟-2.1b”运载火箭从东方航天发射场升空，分别由MT-LAB开发的“KOEN”号与SPUTNIX开发的“KinoSputnik”号。
根据开源信息，整理“KOEN”和“KinoSputnik”的卫星载荷参数表：
| 参数项 | 参数值 |
| 传感器分辨率 | 0.5 米 |
| 卫星质量 | 500 千克 |
| 有效寿命 | 5 年 |
| 轨道高度 | 450–550 km |
研发背景：KOEN为光电观测综合体缩写，为俄罗斯国家技术倡议（NTI）资助的高分辨率卫星之一；SPUTNIX为主营微小卫星制造的私营企业...
参考来源：1. 官方网站 2. Skyrocket 3. 通讯社报道

## 输出要求
返回严格 JSON（不要 markdown 代码块），各正文字段必须是你实际撰写的完整文本，格式如下：
{
  "badge": "情报内参",
  "eyebrow": "TOPIC INTELLIGENCE // 深度特刊",
  "title_lines": [
    "封面大字第1行（核心主体与动向，如：OpenAI发布GPT-6.2）",
    "封面大字第2行（最抓人的数据与事实，如：首度公开RSI自改进模型）",
    "封面大字第3行（关键参数或指标，如：推理成本下调至2美元）",
    "封面大字第4行（行业定局或落点，如：对标Anthropic企业级）"
  ],
  "highlight_words": ["从title_lines中直接选取的1-3个核心关键词"],
  "core_takeaway": "一句话精炼硬核结论（用于参数卡片底部的核心研判胶囊，客观、深刻、有洞察力，说清升级了什么与达到什么效果）",
  "wechat": "【必须完整撰写】微信公众号版完整情报内参（Markdown格式）。包含：1. 事实快讯；2. 核心技术特性与规格参数表；3. 研发背景与行业影响；4. 工程建议与边界；5. 参考来源。每个列表项采用'1. **核心概念**：详细陈述。'结构。严禁在正文中输出类似'深挖'等无意义字样！",
  "xiaohongshu": "【必须完整撰写】小红书高信噪比图文正文（约350-450字，真实工程师评测手记口吻，无营销感叹号）。必须包含：\n- 开门见山直接交代升级/发布了什么\n- 核心数据清单（对比关键指标与价格）\n- 技术变化与实际效果（说清楚解决了什么问题，带来了什么质变）\n- 一线工程使用建议与注意事项（3点实操避坑）\n- 5个精准专业标签",
  "weibo": "【必须完整撰写】微博快讯短文（120-160字客观速报+核心规格提炼+专业话题）。"
}

## 封面标题黄金规则
- title_lines 必须是 4 到 5 行字符串，每行控制在 6 到 9 个中文字符宽
- 多使用硬核数字与动词，拒绝“突发/反击/大招/生变”等虚假情绪词
- highlight_words：直接从 title_lines 中选取，系统自动渲染荧光高亮笔触

直接输出纯 JSON，不要包含任何 markdown 标记或解释。`;

  const body = JSON.stringify({
    model,
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.75,
    max_tokens: 4000
  });

  const url = `${apiBase}/chat/completions`;
  console.log(`[Step 2] 调用 ${model}...`);

  const resp = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body
  });

  if (!resp.ok) {
    const errText = await resp.text();
    console.error(`[Step 2] API 错误 ${resp.status}: ${errText}`);
    process.exit(1);
  }

  const result = await resp.json();
  const raw = result.choices?.[0]?.message?.content?.trim();
  if (!raw) {
    console.error('[Step 2] LLM 返回为空');
    process.exit(1);
  }

  // 清理 markdown 代码块包裹
  let jsonStr = raw;
  if (jsonStr.startsWith('```')) {
    jsonStr = jsonStr.replace(/^```\w*\n?/, '').replace(/\n?```$/, '');
  }

  let content;
  try {
    content = JSON.parse(jsonStr);
  } catch (e1) {
    // 修复字符串字面量中未转义的真实换行与控制字符
    try {
      const cleaned = jsonStr.replace(/"((?:[^"\\]|\\.)*)"/gs, (m, inner) => {
        return '"' + inner.replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/\t/g, '\\t') + '"';
      });
      content = JSON.parse(cleaned);
    } catch (e2) {
      console.error('[Step 2] LLM 输出无法解析为 JSON:');
      console.error(jsonStr.substring(0, 500));
      fs.writeFileSync(path.join(OUTPUT, 'llm_raw.txt'), raw);
      process.exit(1);
    }
  }

  // 统一文案段落合并
  const toText = (v) => Array.isArray(v) ? v.join('\n\n') : (typeof v === 'string' ? v : '');
  content.xiaohongshu = toText(content.xiaohongshu_paragraphs || content.xiaohongshu);
  content.wechat = toText(content.wechat_paragraphs || content.wechat);
  content.weibo = toText(content.weibo_paragraphs || content.weibo);

  const lines = content.title_lines || content.cover_title?.lines || [source.title];
  console.log('[Step 2] 文案生成完成');
  console.log(`[Step 2] 封面标题行数: ${lines.length}`);
  return content;
}

// ─── 解析微信正文各个板块 ───
function parseWechatSections(wechatMd) {
  const sections = {
    facts: '',
    table: [],
    background: [],
    boundaries: [],
    sources: []
  };
  if (!wechatMd) return sections;

  // 1. Table
  const tableLines = wechatMd.split('\n').map(l => l.trim()).filter(l => l.startsWith('|'));
  if (tableLines.length >= 2) {
    sections.table = tableLines
      .filter(l => !l.includes('---'))
      .map(l => l.split('|').map(c => c.trim()).filter(Boolean));
  }

  // 2. Facts
  const factsMatch = wechatMd.match(/(?:##\s*事实快讯|【事实快讯】)\s*([\s\S]*?)(?=(?:##|【|$))/);
  if (factsMatch) {
    sections.facts = factsMatch[1].replace(/^[•\-]\s*/gm, '').replace(/^\*(?!\*)\s*/gm, '').trim();
  }

  // 3. Background / 机制突破 / 行业影响
  const bgMatch = wechatMd.match(/##\s*(?:研发背景|机制突破|行业影响|技术突破|背景深挖)[^\n]*\n([\s\S]*?)(?=\n##|$)/);
  if (bgMatch) {
    sections.background = bgMatch[1].split('\n')
      .map(l => l.trim())
      .filter(l => l.length > 3 && !/^(深挖|背景|研发背景|行业影响|机制突破)$/.test(l));
  }

  // 4. Boundaries / 工程边界 / 工程建议 / 安全边界
  const boundMatch = wechatMd.match(/##\s*(?:工程边界|工程建议|安全边界|建议与边界|避坑警示)[^\n]*\n([\s\S]*?)(?=\n##|$)/);
  if (boundMatch) {
    sections.boundaries = boundMatch[1].split('\n')
      .map(l => l.trim())
      .filter(l => l.length > 3 && !/^(建议|工程建议|边界|安全边界)$/.test(l));
  }

  // 5. Sources / 信源 / 参考来源
  const srcMatch = wechatMd.match(/##\s*(?:参考来源|信源|参考信源|参考)[^\n]*\n([\s\S]*?)(?=\n##|$)/);
  if (srcMatch) {
    sections.sources = srcMatch[1].split('\n')
      .map(l => l.trim())
      .filter(l => l.length > 2);
  }

  // 6. Section-by-order 兜底：如果关键词正则遗漏，按 ## 顺序切分
  const allSections = wechatMd.split(/\n(?=##\s+)/).map(s => s.trim()).filter(Boolean);
  if (sections.background.length === 0 && allSections.length >= 3) {
    const s3 = allSections[2].replace(/^##[^\n]+\n/, '').trim();
    sections.background = s3.split('\n').map(l => l.trim()).filter(l => l.length > 3);
  }
  if (sections.boundaries.length === 0 && allSections.length >= 4) {
    const s4 = allSections[3].replace(/^##[^\n]+\n/, '').trim();
    sections.boundaries = s4.split('\n').map(l => l.trim()).filter(l => l.length > 3);
  }
  if (sections.sources.length === 0 && allSections.length >= 5) {
    const s5 = allSections[4].replace(/^##[^\n]+\n/, '').trim();
    sections.sources = s5.split('\n').map(l => l.trim()).filter(l => l.length > 2);
  }

  // 7. Core takeaway
  const takeMatch = wechatMd.match(/(?:##\s*核心研判|【核心研判】)\s*([\s\S]*?)(?=(?:##|【|$))/);
  if (takeMatch) {
    sections.takeaway = takeMatch[1].replace(/^[•\-\*]\s*/gm, '').trim();
  } else if (sections.background && sections.background.length > 0) {
    const firstBg = sections.background.find(l => l.length > 15);
    if (firstBg) {
      sections.takeaway = firstBg.replace(/^[0-9]+[\.、]\s*/, '').replace(/^[•\-\*]\s*/, '').replace(/\*\*/g, '').trim();
    }
  }

  return sections;
}

// ─── Step 3: 渲染全套小红书图文卡片 ───
async function renderAllCards(cardsToRender) {
  console.log(`\n[Step 3] 渲染 ${cardsToRender.length} 张高清视觉卡片 (1170×1560)...`);

  return new Promise((resolve, reject) => {
    // 启动本地 HTTP 服务
    const server = http.createServer((req, res) => {
      const safePath = path.normalize(decodeURIComponent(req.url.split('?')[0].split('#')[0]));
      const fullPath = path.join(ROOT, safePath === '/' ? 'topic_template.html' : safePath);
      if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
        const ext = path.extname(fullPath).toLowerCase();
        const mime = {
          '.html': 'text/html; charset=utf-8',
          '.css': 'text/css',
          '.js': 'application/javascript',
          '.png': 'image/png',
          '.jpg': 'image/jpeg',
          '.svg': 'image/svg+xml'
        }[ext] || 'application/octet-stream';
        res.writeHead(200, { 'Content-Type': mime });
        fs.createReadStream(fullPath).pipe(res);
      } else {
        res.writeHead(404);
        res.end();
      }
    });

    server.listen(PORT, async () => {
      const userDataDir = path.join('/tmp', `chrome_topic_${Date.now()}`);
      const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
        '--headless',
        `--remote-debugging-port=${CHROME_PORT}`,
        `--user-data-dir=${userDataDir}`,
        '--window-size=1200,1600',
        '--no-first-run',
        '--disable-gpu',
        'about:blank'
      ]);

      const cleanup = () => {
        try { chrome.kill(); } catch (e) {}
        try { server.close(); } catch (e) {}
        try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch (e) {}
      };

      (async () => {
        try {
          // 循环重试探测 Chrome 端口，避免启动时延导致的连接拒绝
          let tabs = null;
          for (let attempt = 0; attempt < 20; attempt++) {
            await new Promise(r => setTimeout(r, 300));
            try {
              const resp = await fetch(`http://127.0.0.1:${CHROME_PORT}/json`);
              if (resp.ok) {
                tabs = await resp.json();
                if (Array.isArray(tabs) && tabs.length > 0) break;
              }
            } catch (ce) {
              // 等待端口开放
            }
          }

          if (!tabs || tabs.length === 0) {
            throw new Error(`Chrome 无法在端口 ${CHROME_PORT} 就绪`);
          }

          const tab = tabs.find(t => t.type === 'page') || tabs[0];
          const ws = new WebSocket(tab.webSocketDebuggerUrl);

          let msgId = 1;
          const send = (method, params = {}) => new Promise((resP, rejP) => {
            const id = msgId++;
            const timer = setTimeout(() => rejP(new Error(`Timeout: ${method}`)), 12000);
            const handler = (event) => {
              const d = JSON.parse(event.data);
              if (d.id === id) {
                clearTimeout(timer);
                ws.removeEventListener('message', handler);
                resP(d.result);
              }
            };
            ws.addEventListener('message', handler);
            ws.send(JSON.stringify({ id, method, params }));
          });

          ws.onopen = async () => {
            try {
              await send('Page.enable');

              const renderedFiles = [];
              for (const cardItem of cardsToRender) {
                const hashData = encodeURIComponent(JSON.stringify(cardItem.data));
                const url = `http://127.0.0.1:${PORT}/topic_template.html?card=${encodeURIComponent(cardItem.filename)}&t=${Date.now()}#${hashData}`;

                await send('Page.navigate', { url });
                await new Promise(r => setTimeout(r, 800));

                // 获取卡片真实坐标
                const evalRes = await send('Runtime.evaluate', {
                  expression: `(() => {
                    const r = document.getElementById('card').getBoundingClientRect();
                    return { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) };
                  })()`,
                  returnByValue: true
                });
                const rect = evalRes?.result?.value || { x: 0, y: 0, width: 390, height: 520 };

                const shot = await send('Page.captureScreenshot', {
                  format: 'png',
                  clip: { ...rect, scale: 3 }
                });

                const outPath = path.join(OUTPUT, cardItem.filename);
                fs.writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
                const sz = (fs.statSync(outPath).size / 1024).toFixed(1);
                console.log(`[Step 3] ${cardItem.label}已保存: ${outPath} (${sz} KB)`);
                renderedFiles.push(outPath);
              }

              cleanup();
              resolve(renderedFiles);
            } catch (err) {
              cleanup();
              reject(err);
            }
          };

          ws.onerror = (err) => {
            cleanup();
            reject(err);
          };
        } catch (err) {
          cleanup();
          reject(err);
        }
      })();
    });
  });
}

// ─── Step 4: 输出文案包 ───
function writeOutput(content, source) {
  console.log('\n[Step 4] 输出文案包...');

  fs.mkdirSync(OUTPUT, { recursive: true });

  // 小红书（结构化笔记文案 + 图文发布指引）
  let cleanXhs = (content.xiaohongshu || '').trim();
  let titleHeader = '';
  if (!cleanXhs.includes('【推荐标题】') && !cleanXhs.startsWith('📌')) {
    const defaultTitle = content.title_lines ? `${content.title_lines[0]}！附最新规格参数表` : `${source.title} · 规格参数表`;
    titleHeader = `📌 【小红书推荐标题】\n${defaultTitle}\n\n`;
  }
  const xhsContent = `${titleHeader}${cleanXhs}\n\n──────────────────────\n📸 【小红书配图指南 (按顺序上传 3 张)】:\n• 图 1: output/card_1_cover.png   (封面大字，抓眼球引流)\n• 图 2: output/card_2_spec.png    (事实快讯 + 核心技术特性与规格参数表)\n• 图 3: output/card_3_insight.png (研发背景深挖 + 工程建议与边界 + 参考来源)`;

  const xhsPath = path.join(OUTPUT, 'xiaohongshu.md');
  fs.writeFileSync(xhsPath, xhsContent);
  console.log(`[Step 4] 小红书: ${xhsPath}`);

  // 公众号
  const wxPath = path.join(OUTPUT, 'wechat.md');
  fs.writeFileSync(wxPath, content.wechat || '');
  console.log(`[Step 4] 公众号: ${wxPath}`);

  // 微博
  const wbPath = path.join(OUTPUT, 'weibo.md');
  fs.writeFileSync(wbPath, content.weibo || '');
  console.log(`[Step 4] 微博: ${wbPath}`);

  // 元信息
  const parsed = parseWechatSections(content.wechat);
  const takeaway = content.core_takeaway || parsed.takeaway || '';
  const meta = {
    generated_at: new Date().toISOString(),
    source_title: source.title,
    source_channel: source.channel_name,
    source_video_id: source.video_id,
    badge: content.badge,
    eyebrow: content.eyebrow,
    title_lines: content.title_lines,
    highlight_words: content.highlight_words,
    core_takeaway: takeaway
  };
  fs.writeFileSync(path.join(OUTPUT, 'meta.json'), JSON.stringify(meta, null, 2));
  fs.writeFileSync(path.join(OUTPUT, 'content.json'), JSON.stringify(content, null, 2));
  console.log(`[Step 4] 元信息与完整结构体: output/meta.json, output/content.json`);
}

// ─── 主流程 ───
async function main() {
  console.log('═══════════════════════════════════════════');
  console.log('  半山有间铺 · 爆款图文一键生成器');
  console.log('═══════════════════════════════════════════');

  const renderOnly = hasFlag('--render-only');
  let content, source;

  if (renderOnly && fs.existsSync(path.join(OUTPUT, 'content.json'))) {
    console.log('[Step 1 & 2] 从已保存的 output/content.json 读取文案数据 (--render-only)...');
    content = JSON.parse(fs.readFileSync(path.join(OUTPUT, 'content.json'), 'utf-8'));
    source = fs.existsSync(path.join(OUTPUT, 'meta.json'))
      ? JSON.parse(fs.readFileSync(path.join(OUTPUT, 'meta.json'), 'utf-8'))
      : { title: '前沿技术内参', channel_name: '科技信源', video_id: '' };
  } else {
    // Step 1
    source = await fetchSourceData();

    // Step 2
    content = await generateContent(source);
  }

  // Step 3
  const lines = content.title_lines || content.cover_title?.lines || [source.title];
  const coverData = {
    type: 'cover',
    badge: content.badge || content.cover_title?.badge || '技术情报',
    eyebrow: content.eyebrow || 'TOPIC INTELLIGENCE // 深度特刊',
    lines: lines,
    highlights: content.highlight_words || []
  };

  const parsed = parseWechatSections(content.wechat);
  const takeaway = content.core_takeaway || parsed.takeaway || '';
  const cardsToRender = [
    { filename: 'card_1_cover.png', label: 'P1 封面卡片', data: coverData },
    { filename: 'card_2_spec.png', label: 'P2 规格参数卡片', data: { type: 'spec', facts: parsed.facts, table: parsed.table, takeaway } },
    { filename: 'card_3_insight.png', label: 'P3 研判与边界卡片', data: { type: 'insight', background: parsed.background, boundaries: parsed.boundaries, sources: parsed.sources } }
  ];

  await renderAllCards(cardsToRender);
  // 为保持向后兼容，同时拷贝一份到 cover.png
  fs.copyFileSync(path.join(OUTPUT, 'card_1_cover.png'), path.join(OUTPUT, 'cover.png'));

  // Step 4
  writeOutput(content, source);

  // 可选部署
  if (doDeploy) {
    console.log('\n[Deploy] 同步到生产服务器...');
    execSync('rsync -avz output/ ali:/root/docker/nginx/www/ai/banshan-topic/output/', {
      cwd: ROOT,
      stdio: 'inherit'
    });
    execSync('rsync -avz index.html ali:/root/docker/nginx/www/ai/banshan-topic/index.html', {
      cwd: ROOT,
      stdio: 'inherit'
    });
    console.log('[Deploy] 完成 (在线预览地址: https://ai.midtell.com/banshan-topic/)');
  }

  console.log('\n═══════════════════════════════════════════');
  console.log('  ✅ 全部完成！检查 output/ 目录');
  console.log('═══════════════════════════════════════════');
  console.log('\n小红书三图轮播套件:');
  console.log('  📸 output/card_1_cover.png   — P1 封面大字卡片 (1170×1560)');
  console.log('  📸 output/card_2_spec.png    — P2 核心规格参数表卡片 (1170×1560)');
  console.log('  📸 output/card_3_insight.png — P3 深度研判与边界卡片 (1170×1560)');
  console.log('\n发布文案:');
  console.log('  📕 output/xiaohongshu.md     — 小红书结构化文案与图文指引');
  console.log('  📗 output/wechat.md          — 公众号完整文章');
  console.log('  📘 output/weibo.md           — 微博短评');
}

main().catch(err => {
  console.error('\n❌ 生成失败:', err.message || err);
  process.exit(1);
});
