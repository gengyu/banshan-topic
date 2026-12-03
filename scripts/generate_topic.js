#!/usr/bin/env node
/**
 * generate_topic.js — 一键生成前沿技术情报内参图文包（支持线索驱动视觉取证）
 *
 * 用法:
 *   node scripts/generate_topic.js                     # 取最新一条尚未归档的高密度转录视频
 *   node scripts/generate_topic.js --mode brief        # 快讯模式（350~650字核实型快讯，兼容 X/博客/YouTube）
 *   node scripts/generate_topic.js --topic "DeepSeek"  # 按关键词筛选
 *   node scripts/generate_topic.js --pillar "value"    # 指定固定栏目 (value|models|pitfalls|howto|news)
 *   node scripts/generate_topic.js --id "abc123"       # 指定 video_id
 *   node scripts/generate_topic.js --model "模型名"     # 覆盖默认 LLM 模型
 *   node scripts/generate_topic.js --render-only       # 复用已有 content.json 与截图仅重绘卡片
 *   node scripts/generate_topic.js --deploy            # 生成后 rsync 到 ali（若配置可达）
 *
 * 输出: output/card_{1..4}_*.png, output/evidence_*.jpg, output/xiaohongshu.md, output/wechat.md, output/weibo.md, output/content.json, output/meta.json
 */

const { spawn, execSync, execFileSync } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUTPUT = path.join(ROOT, 'output');
const PORT = 9885;
const CHROME_PORT = 9464;
const LOCAL_MONITOR_DIR = '/Users/gengyu/code/youtube-news-monitor';
const LOCAL_DB_PATH = path.join(LOCAL_MONITOR_DIR, 'data', 'youtube_news.db');
const LOCAL_ENV_PATH = path.join(LOCAL_MONITOR_DIR, '.env');

// ─── CLI 参数解析 ───
const args = process.argv.slice(2);
const getArg = (name) => {
  const i = args.indexOf(name);
  return i >= 0 && i + 1 < args.length ? args[i + 1] : null;
};
const hasFlag = (name) => args.includes(name);

const topicKeyword = getArg('--topic');
const pillarArg = getArg('--pillar');
const modeArg = (getArg('--mode') || 'deep').trim();
const videoId = getArg('--id');
const doDeploy = hasFlag('--deploy');

if (!['brief', 'deep'].includes(modeArg)) {
  console.error(`❌ 无效 --mode "${modeArg}"，可选值: brief, deep`);
  process.exit(1);
}

const PILLAR_DEFS = {
  news: '📡 前沿动态（重大模型发布、联合安全行动与行业格局变化）',
  models: '🧪 模型实测（真实能力横评、写作与长文档办公表现对比）',
  value: '💰 成本与套餐（订阅会员性价比、隐藏账单与降本路径）',
  pitfalls: '⚠️ 风险与风控（封号规则、暗改限流、安全隐患与合规红线）',
  howto: '⚙️ 实战工作流（可复用的高效工作流、提问结构与安全设置）'
};

if (pillarArg && !PILLAR_DEFS[pillarArg]) {
  console.error(`❌ 无效 --pillar "${pillarArg}"，可选值: ${Object.keys(PILLAR_DEFS).join(', ')}`);
  process.exit(1);
}

if (hasFlag('--help')) {
  console.log(`用法: node scripts/generate_topic.js [--mode brief|deep] [--topic "关键词"] [--pillar "栏目id"] [--id "video_id"] [--model "模型名"] [--render-only] [--deploy]`);
  process.exit(0);
}

// ─── 环境与工具链加载（本机直读优先，远程回退） ───
function loadMonitorEnv() {
  let envContent = '';
  if (fs.existsSync(LOCAL_ENV_PATH)) {
    envContent = fs.readFileSync(LOCAL_ENV_PATH, 'utf-8');
  } else {
    envContent = execSync(`ssh mm 'cat ${LOCAL_ENV_PATH}'`, {
      encoding: 'utf-8',
      timeout: 10000
    });
  }

  const parsed = {};
  for (const rawLine of envContent.split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || !line.includes('=')) continue;
    const eqIdx = line.indexOf('=');
    const k = line.slice(0, eqIdx).trim();
    let v = line.slice(eqIdx + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
      v = v.slice(1, -1);
    }
    parsed[k] = v;
  }

  const venvYtDlp = path.join(LOCAL_MONITOR_DIR, '.venv', 'bin', 'yt-dlp');
  const brewYtDlp = '/opt/homebrew/bin/yt-dlp';
  const ytDlpBin = fs.existsSync(venvYtDlp) ? venvYtDlp : (fs.existsSync(brewYtDlp) ? brewYtDlp : 'yt-dlp');
  const brewFfmpeg = '/opt/homebrew/bin/ffmpeg';
  const ffmpegBin = fs.existsSync(brewFfmpeg) ? brewFfmpeg : 'ffmpeg';

  return {
    apiKey: parsed.SILICONFLOW_API_KEY || '',
    apiBase: parsed.SILICONFLOW_API_BASE_URL || 'https://api.siliconflow.cn/v1',
    proxyUrl: parsed.PROXY_URL || 'http://127.0.0.1:7897',
    ytDlpBin,
    ffmpegBin,
    useLocalDb: fs.existsSync(LOCAL_DB_PATH)
  };
}

function parseJsonLoose(raw) {
  let jsonStr = String(raw || '').trim();
  if (jsonStr.startsWith('```')) {
    jsonStr = jsonStr.replace(/^```\w*\n?/, '').replace(/\n?```$/, '').trim();
  }
  try {
    return JSON.parse(jsonStr);
  } catch (e1) {
    // 尝试提取首尾大括号或中括号
    const objStart = jsonStr.indexOf('{');
    const arrStart = jsonStr.indexOf('[');
    let candidate = jsonStr;
    if (objStart >= 0 && (arrStart < 0 || objStart < arrStart)) {
      const objEnd = jsonStr.lastIndexOf('}');
      if (objEnd > objStart) candidate = jsonStr.slice(objStart, objEnd + 1);
    } else if (arrStart >= 0) {
      const arrEnd = jsonStr.lastIndexOf(']');
      if (arrEnd > arrStart) candidate = jsonStr.slice(arrStart, arrEnd + 1);
    }
    const cleaned = candidate.replace(/"((?:[^"\\]|\\.)*)"/gs, (m, inner) => {
      return '"' + inner.replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/\t/g, '\\t') + '"';
    });
    return JSON.parse(cleaned);
  }
}

async function callSiliconFlow({ apiKey, apiBase, model, messages, temperature = 0.2, max_tokens = 3000 }) {
  const url = `${apiBase}/chat/completions`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({ model, messages, temperature, max_tokens }),
    signal: AbortSignal.timeout(90000)
  });

  if (!resp.ok) {
    const errText = await resp.text();
    throw new Error(`SiliconFlow API (${model}) 错误 ${resp.status}: ${errText.slice(0, 300)}`);
  }
  const result = await resp.json();
  const content = result.choices?.[0]?.message?.content?.trim();
  if (!content) {
    throw new Error(`SiliconFlow API (${model}) 返回为空`);
  }
  return content;
}

async function callSiliconFlowWithFallback({ apiKey, apiBase, models, messages, temperature = 0.2, max_tokens = 3000 }) {
  let lastErr;
  for (const m of models) {
    try {
      const content = await callSiliconFlow({ apiKey, apiBase, model: m, messages, temperature, max_tokens });
      return { content, modelUsed: m };
    } catch (e) {
      const msg = String(e.message || '');
      if (msg.includes('402') || msg.includes('30001') || msg.toLowerCase().includes('balance is insufficient')) {
        throw new Error(`SiliconFlow 账户余额不足 (HTTP 402)，请充值或更新 .env 中的 SILICONFLOW_API_KEY`);
      }
      console.log(`[LLM] 模型 ${m} 调用失败，准备降级: ${msg}`);
      lastErr = e;
    }
  }
  throw lastErr || new Error('所有候选 LLM 模型均调用失败');
}

// ─── 读取已归档视频 ID 列表（用于默认模式自动防重） ───
function getArchivedVideoIds() {
  const indexPath = path.join(OUTPUT, 'index.json');
  if (!fs.existsSync(indexPath)) return [];
  try {
    const data = JSON.parse(fs.readFileSync(indexPath, 'utf-8'));
    if (!Array.isArray(data.items)) return [];
    return [...new Set(data.items.map(it => (it && it.video_id ? String(it.video_id).trim() : '')).filter(Boolean))];
  } catch (e) {
    return [];
  }
}

// ─── 规范化带时间戳段落与全片均衡时间轴文本 ───
function normalizeParagraphs(paragraphsJson) {
  if (!paragraphsJson) return [];
  try {
    const raw = typeof paragraphsJson === 'string' ? JSON.parse(paragraphsJson) : paragraphsJson;
    if (!Array.isArray(raw)) return [];
    const clean = raw
      .map(p => ({
        start_sec: Number(p.start ?? p.start_sec ?? 0),
        text: String(p.text || '').replace(/\s+/g, ' ').trim()
      }))
      .filter(p => p.text.length > 0 && !Number.isNaN(p.start_sec));

    return clean.map((p, idx) => {
      const nextStart = idx + 1 < clean.length ? clean[idx + 1].start_sec : p.start_sec + 30;
      return {
        index: idx,
        start_sec: Math.floor(p.start_sec),
        end_sec: Math.max(Math.floor(p.start_sec) + 8, Math.floor(nextStart)),
        text: p.text
      };
    });
  } catch (e) {
    return [];
  }
}

function buildBalancedTimestampedTranscript(paragraphs, fallbackCleanText, maxChars = 22000) {
  if (paragraphs.length === 0) {
    return String(fallbackCleanText || '').slice(0, maxChars);
  }
  const fullLines = paragraphs.map(p => `[${String(p.start_sec).padStart(4, '0')}s] ${p.text}`);
  const fullJoined = fullLines.join('\n');
  if (fullJoined.length <= maxChars) return fullJoined;

  const perParaBudget = Math.max(120, Math.floor((maxChars - paragraphs.length * 10) / paragraphs.length));
  return paragraphs.map(p => {
    const tag = `[${String(p.start_sec).padStart(4, '0')}s] `;
    if (p.text.length <= perParaBudget) return tag + p.text;
    const headLen = Math.floor(perParaBudget * 0.72);
    const tailLen = Math.max(20, perParaBudget - headLen - 5);
    return `${tag}${p.text.slice(0, headLen)} ... ${p.text.slice(-tailLen)}`;
  }).join('\n');
}

// ─── Step 1: 读取素材与精确单视频详情 ───
async function fetchSourceData(envCfg) {
  console.log('\n[Step 1] 从监控数据库读取素材...');

  const excludeIds = (!videoId && !topicKeyword) ? getArchivedVideoIds() : [];
  if (excludeIds.length > 0) {
    console.log(`[Step 1] 自动模式已过滤历史归档视频: ${excludeIds.length} 条`);
  }

  const pyScript = `import sqlite3, json, sys
video_id = ${videoId ? JSON.stringify(videoId) : 'None'}
topic_kw = ${topicKeyword ? JSON.stringify(topicKeyword) : 'None'}
mode_arg = ${JSON.stringify(modeArg)}
exclude_ids = ${JSON.stringify(excludeIds)}

where = ["v.ai_summary IS NOT NULL", "v.ai_summary != ''"]
params = []
if video_id:
    where.append("v.video_id = ?")
    params.append(video_id)
elif topic_kw:
    like_kw = f"%{topic_kw}%"
    where.append("(v.title LIKE ? OR v.ai_summary LIKE ?)")
    params.extend([like_kw, like_kw])
else:
    if mode_arg == 'brief':
        where.append("length(COALESCE((SELECT t.clean_text FROM transcripts t WHERE t.video_id = v.video_id), v.description, v.ai_summary, '')) > 150")
    else:
        where.append("(SELECT length(t.clean_text) FROM transcripts t WHERE t.video_id = v.video_id) > 2500")
    if exclude_ids:
        placeholders = ",".join(["?"] * len(exclude_ids))
        where.append(f"v.video_id NOT IN ({placeholders})")
        params.extend(exclude_ids)

conn = sqlite3.connect(${JSON.stringify(LOCAL_DB_PATH)})
conn.row_factory = sqlite3.Row
cur = conn.cursor()
cur.execute(f"""
  SELECT v.video_id, v.title, v.description, v.url, v.platform, v.ai_summary, v.key_points, v.published_at, v.created_at,
         v.duration_seconds, COALESCE(NULLIF(v.author, ''), c.name, '') as channel_name,
         (SELECT t.clean_text FROM transcripts t WHERE t.video_id = v.video_id) as transcript,
         (SELECT t.paragraphs_json FROM transcripts t WHERE t.video_id = v.video_id) as paragraphs_json
  FROM videos v
  LEFT JOIN channels c ON v.source_id = c.source_id
  WHERE {' AND '.join(where)}
  ORDER BY v.id DESC
  LIMIT 1
""", params)
row = cur.fetchone()
conn.close()
if not row:
    msg = "no new matching video found (all qualifying videos already archived)" if exclude_ids else "no matching video found"
    print(json.dumps({"error": msg}))
    sys.exit(0)
print(json.dumps(dict(row), ensure_ascii=False))
`;

  const tmpScript = path.join('/tmp', `bs_query_${Date.now()}.py`);
  fs.writeFileSync(tmpScript, pyScript);

  let data;
  try {
    let result;
    if (envCfg.useLocalDb) {
      result = execFileSync('python3', [tmpScript], { encoding: 'utf-8', timeout: 15000 }).trim();
    } else {
      execSync(`scp -q ${tmpScript} mm:/tmp/_bs_query.py`, { timeout: 10000 });
      result = execSync(`ssh mm 'python3 /tmp/_bs_query.py && rm -f /tmp/_bs_query.py'`, {
        encoding: 'utf-8',
        timeout: 15000
      }).trim();
    }
    fs.unlinkSync(tmpScript);
    data = JSON.parse(result);
  } catch (err) {
    try { fs.unlinkSync(tmpScript); } catch (e) {}
    throw err;
  }

  if (data.error) {
    console.error(`[Step 1] 错误: ${data.error}`);
    process.exit(1);
  }

  // 通过单视频 yt-dlp 补全准确 upload_date 与完整 description（仅 YouTube 触发，非阻断）
  let pub = (data.published_at || '').trim();
  let desc = (data.description || '').trim();
  if (!data.platform || data.platform === 'youtube') {
    try {
      const dumpOut = execFileSync(envCfg.ytDlpBin, [
        '--proxy', envCfg.proxyUrl,
        '--no-warnings',
        '--skip-download',
        '--dump-json',
        `https://www.youtube.com/watch?v=${data.video_id}`
      ], { encoding: 'utf-8', timeout: 25000, maxBuffer: 15 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] }).trim();
      const info = JSON.parse(dumpOut.split('\n')[0]);
      if (info.upload_date && /^\d{8}$/.test(info.upload_date)) {
        const u = info.upload_date;
        pub = `${u.slice(0, 4)}-${u.slice(4, 6)}-${u.slice(6, 8)}`;
      }
      if (info.description && info.description.trim().length > desc.length) {
        desc = info.description.trim();
      }
    } catch (e) {
      console.log(`[Step 1] 单视频详情补全跳过 (${e.message.split('\n')[0]})`);
    }
  }

  if (!pub || pub.length < 8) {
    const created = (data.created_at || '').trim();
    pub = created ? created.slice(0, 10) : new Date().toISOString().slice(0, 10);
  } else if (/^\d{8}$/.test(pub)) {
    pub = `${pub.slice(0, 4)}-${pub.slice(4, 6)}-${pub.slice(6, 8)}`;
  }

  data.published_date = pub;
  data.description = desc;
  data.paragraphs = normalizeParagraphs(data.paragraphs_json);
  data.timestamped_transcript = buildBalancedTimestampedTranscript(data.paragraphs, data.transcript, 22000);

  console.log(`[Step 1] 选中: ${data.title}`);
  console.log(`[Step 1] 频道: ${data.channel_name} | 日期: ${data.published_date} | 段落: ${data.paragraphs.length} 段 | 全片时间轴字幕: ${data.timestamped_transcript.length} 字`);
  return data;
}

// ─── Step 1.5: 线索驱动视觉物证提取（简介推文链接 + 字幕提名 + yt-dlp/ffmpeg 抽帧 + Qwen3-VL 质检） ───
function fetchDescriptionTweets(description, proxyUrl) {
  if (!description) return [];
  const regex = /(?:https?:\/\/)?(?:x\.com|twitter\.com)\/([a-zA-Z0-9_]+)\/status\/(\d+)/g;
  const seen = new Set();
  const ids = [];
  let m;
  while ((m = regex.exec(description)) !== null) {
    if (!seen.has(m[2])) {
      seen.add(m[2]);
      ids.push(m[2]);
      if (ids.length >= 2) break;
    }
  }
  const tweets = [];
  for (const tid of ids) {
    try {
      const out = execFileSync('curl', [
        '-sL', '-x', proxyUrl, '--max-time', '8',
        `https://api.fxtwitter.com/i/status/${tid}`
      ], { encoding: 'utf-8', timeout: 10000 });
      const parsed = JSON.parse(out);
      const t = parsed && parsed.tweet;
      if (t && t.text) {
        tweets.push({
          id: tid,
          author_name: t.author?.name || '',
          screen_name: t.author?.screen_name || '',
          text: t.text,
          likes: t.likes || 0,
          retweets: t.retweets || 0
        });
      }
    } catch (e) {}
  }
  return tweets;
}

async function nominateCandidateTimestamps(source, envCfg) {
  if (!source.paragraphs || source.paragraphs.length === 0) return [];
  const compactSegs = source.paragraphs.map(p => {
    const snippet = p.text.length > 210 ? p.text.slice(0, 210) + '...' : p.text;
    return `#${p.index} [${p.start_sec}s-${p.end_sec}s] ${snippet}`;
  }).join('\n');

  const prompt = `你是一位视频视觉情报取证助手。以下是视频【${source.title}】的带时间戳字幕段落。
请判断哪些段落画面中最可能正在展示“高价值视觉证据”，用于文章和科普卡片配图。

候选证据仅限三类：
1. "chart": 跑分对比柱状图/折线图、推理成本账本表、Benchmark 榜单截图
2. "tweet": 海外开发者或官方在 X/Twitter 上的原话推文/社区测评截屏
3. "eval": 具体界面对比、代码实测输出、评测系统对比画面

要求：
- 严禁选择片头问候、频道广告/招聘（如“we're hiring / download / join”）或纯露脸闲聊片段。
- 优先挑出类别多样的 0~4 个段落（比如如果有跑分图和大 V 评价推文，两者都要选出来）。
- 如果整段视频只是纯口播访谈没有任何图表/推文/界面演示，直接返回空数组 []。

【字幕段落列表】：
${compactSegs}

只返回严格 JSON 数组，每项格式如下：
[{"index": 1, "kind": "chart", "reason": "正在展示 Agents Last Exam 跑分与 \$60 vs \$2 成本图"}]`;

  try {
    const { content: raw } = await callSiliconFlowWithFallback({
      apiKey: envCfg.apiKey,
      apiBase: envCfg.apiBase,
      models: ['deepseek-ai/DeepSeek-V4-Pro', 'Pro/moonshotai/Kimi-K2.6', 'deepseek-ai/DeepSeek-V3.2'],
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.2,
      max_tokens: 900
    });
    const list = parseJsonLoose(raw);
    if (!Array.isArray(list)) return [];
    const byIdx = new Map(source.paragraphs.map(p => [p.index, p]));
    return list
      .filter(it => it && byIdx.has(Number(it.index)))
      .slice(0, 4)
      .map(it => ({
        seg: byIdx.get(Number(it.index)),
        kind: String(it.kind || 'chart'),
        reason: String(it.reason || '')
      }));
  } catch (e) {
    console.log(`[Step 1.5] 候选时间戳提名跳过: ${e.message}`);
    return [];
  }
}

async function inspectFrameWithVLM(frameItem, envCfg) {
  const b64 = fs.readFileSync(frameItem.tmpPath).toString('base64');
  const dataUri = `data:image/jpeg;base64,${b64}`;
  const promptText = `你是一位严谨的科技内参图片质检编辑。这张截图抓自视频对应口播段落：
「${frameItem.seg.text.slice(0, 240)}」

请判断该画面是否适合直接放进硬核科技公众号文章与小红书实证卡片中。
注意：YouTube 科技博主经常在画面右下角留一个小圆圈个人头像（画中画 PiP），只要画面主体 75% 以上是清晰的数据图表、推特/评价原文、官方博客或明确的产品实测对比，依然属于高价值合格截图，必须判 usable: true。

返回严格 JSON（不要 markdown 代码块）：
{
  "usable": true,
  "kind": "chart" | "tweet" | "eval" | "doc" | "other",
  "score": 8,
  "reason": "15字以内简述画面主体",
  "tag_zh": "📊 跑分与成本原图 / 🗣️ 海外大V实测 / 🧪 真机评测画面 / 📄 官方数据表 四选一或同类短签",
  "title_zh": "严格不超过15个字（含英文算半字）的简短图标题，绝不超长截断",
  "caption_zh": "35~70个中文字符的精准中文图说。若画面是推特/评论截图，必须写出推主名并忠实翻译核心英文原话；若画面是跑分/成本图表，必须读出坐标轴含义与关键对比数字（若图上只显示区间或曲线位置则写‘约XX%’或‘超XX%’，勿编造未标出的小数）",
  "callout_zh": "18字以内的一句话核心看点"
}

仅当符合以下任意一条时，usable 才设为 false：
1. 画面几乎全屏都是主播/嘉宾说话（没有清晰图表/推文正文/明确对比画面）；
2. 转场模糊、黑屏、纯标题片头、广告赞助或招聘启事画面；
3. 画面信息零碎看不懂结论（如无明确结果对比的纯代码编辑器画面）。`;

  const vlModels = ['Qwen/Qwen3-VL-32B-Instruct', 'Qwen/Qwen3-VL-8B-Instruct'];
  let lastErr;
  for (const model of vlModels) {
    try {
      const raw = await callSiliconFlow({
        apiKey: envCfg.apiKey,
        apiBase: envCfg.apiBase,
        model,
        messages: [{
          role: 'user',
          content: [
            { type: 'image_url', image_url: { url: dataUri } },
            { type: 'text', text: promptText }
          ]
        }],
        temperature: 0.1,
        max_tokens: 700
      });
      const res = parseJsonLoose(raw);
      return { ...frameItem, vlm: res, modelUsed: model };
    } catch (e) {
      lastErr = e;
    }
  }
  console.log(`[Step 1.5] 帧 @${frameItem.ts}s VLM 质检失败: ${lastErr?.message}`);
  return null;
}

async function extractVisualEvidence(source, envCfg) {
  console.log('\n[Step 1.5] 线索驱动视觉物证提取...');
  if (source.platform && source.platform !== 'youtube') {
    console.log(`[Step 1.5] 非视频信源 (${source.platform})，跳过视频抽帧，采用纯净 3 卡模式`);
    return [];
  }

  // 1. 解析简介里可能自带的推特链接
  source.tweets = fetchDescriptionTweets(source.description, envCfg.proxyUrl);
  if (source.tweets.length > 0) {
    console.log(`[Step 1.5] 简介解析到 ${source.tweets.length} 条推特引用元数据`);
  }

  // 2. LLM 提名候选段落
  const candidates = await nominateCandidateTimestamps(source, envCfg);
  if (candidates.length === 0) {
    console.log('[Step 1.5] 未发现明确视觉物证线索，将自动跳过配图采用纯文字 3 卡模式');
    return [];
  }
  console.log(`[Step 1.5] 提名 ${candidates.length} 个候选时段: ${candidates.map(c => `#${c.seg.index}@${c.seg.start_sec}s(${c.kind})`).join(', ')}`);

  // 3. 构建每段 2 个采样时刻（去重间隔 <3s，总探测帧上限 8 张）
  const probePlan = [];
  for (const c of candidates) {
    const s = c.seg.start_sec;
    const e = c.seg.end_sec;
    const span = Math.max(8, e - s);
    const t1 = Math.round(s + Math.min(4, Math.max(1, span * 0.2)));
    const t2 = Math.round(s + Math.min(14, Math.max(4, span * 0.55)));
    for (const ts of [t1, t2]) {
      if (probePlan.length >= 8) break;
      if (!probePlan.some(p => Math.abs(p.ts - ts) < 3)) {
        probePlan.push({
          ts,
          seg: c.seg,
          nominatedKind: c.kind,
          tmpPath: path.join('/tmp', `bs_probe_${source.video_id}_${ts}.jpg`)
        });
      }
    }
  }

  // 4. 获取直链并用 ffmpeg 按秒抽帧
  let streamUrl = '';
  try {
    streamUrl = execFileSync(envCfg.ytDlpBin, [
      '--proxy', envCfg.proxyUrl,
      '--no-warnings',
      '-f', 'bestvideo[protocol=https][height<=1080][height>=720]/bestvideo[protocol=https]/best[protocol=https]',
      '-g', `https://www.youtube.com/watch?v=${source.video_id}`
    ], { encoding: 'utf-8', timeout: 25000, stdio: ['ignore', 'pipe', 'pipe'] }).trim().split('\n')[0];
  } catch (e) {
    console.log(`[Step 1.5] 视频直链获取失败，自动回退纯卡模式: ${e.message.split('\n')[0]}`);
    return [];
  }

  if (!streamUrl) return [];

  const extracted = [];
  for (const item of probePlan) {
    try {
      execFileSync(envCfg.ffmpegBin, [
        '-y', '-loglevel', 'error',
        '-http_proxy', envCfg.proxyUrl,
        '-ss', String(item.ts),
        '-i', streamUrl,
        '-frames:v', '1',
        '-q:v', '2',
        item.tmpPath
      ], { timeout: 25000, stdio: ['ignore', 'pipe', 'pipe'] });
      if (fs.existsSync(item.tmpPath) && fs.statSync(item.tmpPath).size > 5000) {
        extracted.push(item);
      }
    } catch (e) {
      console.log(`[Step 1.5] 抽帧 @${item.ts}s 跳过: ${e.message.split('\n')[0]}`);
    }
  }

  if (extracted.length === 0) {
    console.log('[Step 1.5] 未能抽取有效图像帧');
    return [];
  }
  console.log(`[Step 1.5] 已抽取 ${extracted.length} 帧，启动 VLM 视觉质检过滤...`);

  // 5. 分批并发 VLM 质检（每批 4 帧）
  const inspected = [];
  for (let i = 0; i < extracted.length; i += 4) {
    const batch = extracted.slice(i, i + 4);
    const resList = await Promise.all(batch.map(f => inspectFrameWithVLM(f, envCfg)));
    for (const r of resList) {
      if (r && r.vlm) {
        console.log(`[Step 1.5]   -> @${r.ts}s: usable=${r.vlm.usable} kind=${r.vlm.kind} score=${r.vlm.score} | ${String(r.vlm.reason || r.vlm.title_zh || '').slice(0, 48)}`);
        inspected.push(r);
      }
    }
  }

  // 6. 严格过滤并按段落去重 + 类别多样性优选（最多保留 3 张）
  const passed = inspected.filter(it => it.vlm.usable === true && Number(it.vlm.score || 0) >= 7);
  const bestPerSeg = new Map();
  for (const it of passed) {
    const prev = bestPerSeg.get(it.seg.index);
    if (!prev || Number(it.vlm.score) > Number(prev.vlm.score)) {
      bestPerSeg.set(it.seg.index, it);
    }
  }

  const deduped = [...bestPerSeg.values()].sort((a, b) => Number(b.vlm.score) - Number(a.vlm.score));
  const selected = [];
  const usedIdx = new Set();

  // 先确保不同核心类别（tweet / chart / eval|doc）各取最高分 1 张
  for (const targetKind of ['tweet', 'chart', 'eval', 'doc']) {
    if (selected.length >= 3) break;
    const idx = deduped.findIndex((it, i) => !usedIdx.has(i) && it.vlm.kind === targetKind);
    if (idx >= 0) {
      usedIdx.add(idx);
      selected.push(deduped[idx]);
    }
  }
  for (let i = 0; i < deduped.length && selected.length < 3; i++) {
    if (!usedIdx.has(i)) {
      usedIdx.add(i);
      selected.push(deduped[i]);
    }
  }

  // 先记录并暂存精选帧路径，待 Step 2 文案生成成功后再原子提交到 output/evidence_X.jpg
  const selectedTmpSet = new Set(selected.map(it => it.tmpPath));
  const evidenceList = [];
  selected.forEach((it, idx) => {
    const filename = `evidence_${idx + 1}.jpg`;
    evidenceList.push({
      file: filename,
      _stagedPath: it.tmpPath,
      timestamp_sec: it.ts,
      kind: it.vlm.kind || it.nominatedKind,
      score: Number(it.vlm.score || 8),
      tag_zh: String(it.vlm.tag_zh || '现场实证').trim(),
      title_zh: String(it.vlm.title_zh || '').trim(),
      caption_zh: String(it.vlm.caption_zh || '').trim(),
      callout_zh: String(it.vlm.callout_zh || it.vlm.title_zh || '').trim()
    });
    console.log(`[Step 1.5] ✅ 精选物证 ${filename} (@${it.ts}s, ${it.vlm.kind}, score=${it.vlm.score}): ${it.vlm.title_zh}`);
  });

  for (const item of probePlan) {
    if (!selectedTmpSet.has(item.tmpPath)) {
      try { if (fs.existsSync(item.tmpPath)) fs.unlinkSync(item.tmpPath); } catch (e) {}
    }
  }

  if (evidenceList.length === 0) {
    console.log('[Step 1.5] 所有探测帧均未通过视觉质检（可能为纯露脸/模糊帧），将生成干净 3 卡');
  }
  return evidenceList;
}

// ─── Step 2: LLM 生成高穿透力反差叙事文案 ───
async function generateContent(source, evidenceList, envCfg) {
  console.log('\n[Step 2] 调用 LLM 生成文案...');
  if (!envCfg.apiKey) {
    console.error('[Step 2] 未找到 SILICONFLOW_API_KEY');
    process.exit(1);
  }
  const cliModel = getArg('--model');
  const candidateModels = cliModel
    ? [cliModel]
    : ['deepseek-ai/DeepSeek-V4-Pro', 'Pro/moonshotai/Kimi-K2.6', 'deepseek-ai/DeepSeek-V3.2', 'deepseek-ai/DeepSeek-V3'];

  const evidenceContext = evidenceList.length > 0
    ? evidenceList.map(ev => `- 文件名: ${ev.file} | 类别: ${ev.kind} (${ev.tag_zh}) | 标题: ${ev.title_zh}\n  画面实证内容: ${ev.caption_zh}`).join('\n')
    : '（本期未提取到合格高清现场截图，正文中严禁编造或插入任何图片链接）';

  const tweetContext = (source.tweets && source.tweets.length > 0)
    ? '\n【简介附带推文信源】\n' + source.tweets.map(t => `- ${t.author_name} (@${t.screen_name}, ${t.likes}赞): ${t.text}`).join('\n')
    : '';

  const pillarInstruction = pillarArg
    ? `\n【本篇锁定固定栏目】${pillarArg} — ${PILLAR_DEFS[pillarArg]}（必须严格围绕该栏目视角写作，并在 JSON 中固定输出 "topic_id": "${pillarArg}"）。`
    : `\n【5大固定栏目（必须选1个最贴合的主栏目写入 topic_id）】\n` + Object.entries(PILLAR_DEFS).map(([k, v]) => `- ${k}: ${v}`).join('\n');

  const modeInstruction = modeArg === 'brief'
    ? `\n【输出体裁：深度核实快讯（短平快但必须有硬核干货，禁止写空洞“别慌/开两步验证”废话）】\n- wechat 控制在 500~800 字，按 4 段推进：开篇直接抛冲突事实与关键数字 ➔ \`## 机制拆解：到底改了什么\`（配一张对比表，用大白话讲透技术机制与商业动因） ➔ \`## 对用户与企业的实际影响\`（2~3 条具体可执行的策略边界） ➔ \`## 参考与原文链接\`。\n- xiaohongshu 控制在 260~380 字，突出反差机制与真实干货结论。`
    : '';

  const prompt = `你是一位兼具一线实战洞察与商业判断力的科技内参主编。你的读者是关注 AI 实用价值的职场专业人士与付费用户——不要堆砌冷门命令行或底层代码细节，但**必须专业、克制、信息密度高，讲透底层逻辑、真实数字与可执行结论，严禁口水话与空洞鸡汤**。
${pillarInstruction}${modeInstruction}

【素材标题】${source.title}
【发布主体】${source.channel_name}
【原文链接】${source.url || '无'}
【准确发布时间】${source.published_date}（基准年份：2026年）
【AI 摘要】${source.ai_summary}
【全片时间轴转录】
${source.timestamped_transcript}
${tweetContext}

【已验证可嵌入的高清现场物证截图】
${evidenceContext}

## 1. 怎么“把事情说清楚”（四项铁律，缺一不可）：
1. **把极客黑话翻译成普通人体验**：绝不堆砌 CLI、Hook、KV 缓存、Token 截断、代码框架等程序员术语；必须用大白话讲清具体发生了什么、对日常使用有什么影响（例如把复杂推演与上下文重发翻译成“长文档吞字、回答变敷衍、聊天额度莫名用光、普通人一个月要花多少钱”）。
2. **每一个数字都必须附带“测试场景 / 对比参照物”口径**：严禁抛出容易造成歧义的裸数字（不要只写“成本 2 美元”，必须明确写成在什么任务或月卡套餐下的实际花费与对照方案）。
3. **点明大厂商业动因**：把技术/套餐变动放进大厂竞争里解释“为什么厂商现在这么定、为什么限流或改价”。
4. **切清失效边界与普通人能抄的建议**：只吹亮点是公关稿，讲出“哪些人别买、哪些场景会翻车、普通人直接怎么设置/怎么提问”才叫实用内参。

## 2. 怎么“吸引点赞、收藏、转发、关注”（结构设计）：
- **抓转发（社交货币）**：开篇先抛一个普通用户一听就懂的反差（官方宣传卖点 vs 真实使用槽点），不写流水账通稿。
- **抓收藏（对比账本）**：中段交付“带口径的对比规格表 + 明确的买不买/怎么用建议”，让读者觉得“存下来免得花冤枉钱/踩坑”。
- **抓点赞与关注（解惑爽感）**：用“抛反差 ➔ 算细账 ➔ 拆原因给做法”的因果链推进，最后落一句干脆直白的结论。

## 3. 自媒体高留存与反幻觉规范（严格遵守）：
- **标题必须有自媒体穿透力**：直击痛点与反差，让人一眼想点开；封面 4 行大字遵循“痛点反差 ➔ 明确主体 ➔ 争议焦点 ➔ 决策干货”。
- **严禁使用“原帖”、“原片跑分图”、“技术简报”这类后台或搬运工视角的机械词汇**：读者看的是真实测评内容，标题与图注一律直接写具体事实与看点（例如“知名开发者差评长文”、“单任务成本对比图”）。
- **严禁输出任何第三方品牌ID、虚假水印（如“半山有间铺”、“TECH INSIDER”等）**。
- **严禁感叹号（！）狂欢**，除自选标题外，正文一律使用平实陈述句，用事实本身反差打动读者。
- **严禁任何数值幻觉与脑补（红线！）**：
  - 必须先在输出 JSON 的 "verified_facts" 数组中逐条核查列出你打算引用的每一条核心数字/评测事实及其【来源依据】（只能出自上方【全片时间轴转录】或【已验证现场截图】）。
  - **绝对禁止自己推算或编造原文没有的数字**：原文没统计早停率百分比、没提代码行数阈值或 token 截断阈值、没出现过的测试名或满分成绩，**一律禁止出现**。原文只做了定性描述（如“输出太短提前结束”“设计风格高度同质化”“4分15秒跑完”），就严格写定性事实。
  - **绝对禁止颠倒主角与竞品数值**：例如 Bench CAT 谁高谁低、Artificial Analysis Index 谁高谁低，写表前必须对照 verified_facts 核对方向完全一致！

## 4. 输出严格 JSON（不要 markdown 代码块）：
{
  "topic_id": "${pillarArg || '从 value / models / pitfalls / howto / news 中选1个最贴合的主栏目id'}",
  "topics": ["主栏目id", "可选最多1个副栏目id，没有则只保留主栏目1项"],
  "verified_facts": [
    {
      "fact": "拟引用的具体数字或实测事实（如：Agents' Last Exam v1.1 测试中 A 成本约某值 vs B 某值）",
      "source_quote": "在转录文本或截图说明中的精确原文依据"
    }
  ],
  "eyebrow": "🔥 深度实测 · 选型避坑",
  "title_lines": [
    "第1行（痛点反差Hook，7~11字，如：便宜30倍却被骂惨？）",
    "第2行（核心主体与性质，7~11字，如：GPT-6.2 深度实测）",
    "第3行（争议焦点与短板，7~11字，如：跑分赢了代码却早停）",
    "第4行（决策指南与干货，7~11字，如：哪些场景血赚哪些别碰）"
  ],
  "highlight_words": ["从title_lines中直选2-3个高反差核心短语进行荧光高亮"],
  "xhs_titles": [
    "爆款标题备选1（痛点反差型）",
    "爆款标题备选2（避坑警告型）",
    "爆款标题备选3（干货选型型）"
  ],
  "core_takeaway": "一句话工程师决策判词（35~55字：只用已核实事实，直白说清成本优势、实际短板与选型建议）",
  "facts": "2~3句开篇反差与核心事实（65~105字：交代时间主体、经过核实的成本/跑分表现，以及一线评价分歧，直供规格卡顶部）",
  "spec_title": "📊 <10~14字，卡片3核心对比大标题，如：Claude 突破 vs 人类理解困局>",
  "pk_items": [
    {
      "title": "<emoji + 8~14字对比维度，如：🧠 证明规模 vs 人类可读性>",
      "left_name": "<主角短名，如：Claude 方案>",
      "left_val": "<≤10字核心结果/数值，如：1700万行>",
      "left_tag": "<≤8字亮点或结论标签，如：形式化验证通过>",
      "right_name": "<参照/现状短名，如：传统/人类极限>",
      "right_val": "<≤10字对照结果/数值，如：无人通读>",
      "right_tag": "<≤8字对照标签，如：黑箱争议极高>"
    }
  ],
  "spec_table": [
    ["指标与测试口径", "主角型号实测", "参照竞品实测"],
    ["已核实测试口径1", "对应真实实测值", "对应竞品真实值"],
    ["已核实测试口径2", "对应真实实测值", "对应竞品真实值"],
    ["已核实测试口径3", "对应真实实测值", "对应竞品真实值"],
    ["实测主要短板与限制", "定性实测现象（不编百分比）", "对照表现"]
  ],
  "rules": [
    {
      "icon": "🚨",
      "title": "<避坑/研判 1：8~14字大白话短标题>",
      "body": "<22~42字实操结论，用 **加粗** 标出1~2个核心数字或动作，禁止论文腔>"
    },
    {
      "icon": "⚡",
      "title": "<避坑/研判 2：8~14字大白话短标题>",
      "body": "<22~42字实操结论，用 **加粗** 标出1~2个核心数字或动作>"
    },
    {
      "icon": "🎯",
      "title": "<避坑/研判 3：8~14字大白话短标题>",
      "body": "<22~42字实操结论，用 **加粗** 标出1~2个核心数字或动作>"
    }
  ],
  "background": [
    "**<自拟4~7字核心小标题>**：把商业竞争或技术底层机制改了什么说透（45~75字，禁用“驱动原因1”这类占位前缀）。",
    "**<自拟4~7字核心小标题>**：解释为什么跑分亮眼却在实际工程中被部分开发者吐槽（45~75字）。",
    "**<自拟4~7字核心小标题>**：对开发者账单、订阅选择或工作流的真实改变（40~65字）。"
  ],
  "boundaries": [
    "**<自拟4~7字实操小标题>**：明确写出推理档位怎么选（如 High/Extra High/Max），不混淆模型名与档位名（40~65字）。",
    "**<自拟4~7字风控小标题>**：基于实测早停/短输出或中断风险给出定性工程检查点，不编造假阈值（40~65字）。",
    "**<自拟4~7字边界小标题>**：哪些任务适合用主角、哪些重度任务建议切回竞品（40~65字）。"
  ],
  "sources": [
    "视频核心信源频道与测试项目",
    "文中引用的公开评价者或机构来源"
  ],
  "wechat": "【完整撰写微信公众号长文 Markdown】严格遵循以下结构（各二级标题前后保留空行，所有数据严格与 verified_facts 一致）：\n# <有反差感但客观严肃的长文主标题>\n\n开篇段（不写‘导语/快讯’这种呆板小标题，直接从反差现象和事实切入，点出背景与核心问题）。\n\n## 算清细账：升级了什么，到底省了多少\n（用具体工作流翻译改进项，**必须包含一张完整的 Markdown 对比表格**，明确标出测试集/参照系口径并点透商业账单逻辑。）\n\n## 为什么跑分极高，口碑却撕裂\n（结合材料与推文/实测原话拆解真实病根。）\n\n## 一线接入配置与避坑口诀\n（分点给出具体推理档位、容错检查点与选型边界，末尾加一句冷峻判断与参考来源。）\n\n⚠️【插图指令】：如果上方【已验证可嵌入的高清现场物证截图】列表非空，必须在最契合的段落正下方自然嵌入每一张图片，格式严格为独立段落（上下留空行）：\n![图标题](evidence_1.jpg)\n*▲ 这里写精准中文图说*\n如果列表为空，则不要输出任何图片语法！",
  "xiaohongshu": "【完整撰写小红书高留存正文（350~480字，不要感叹号、不要营销套话，所有数字 100% 源自 verified_facts）】按以下节奏换行分段：\n1) 第一段（2句，抓转发与完读）：直接抛出真反差事实（测试集低价/高分 vs 实战口碑争议）。\n2) 第二段（带口径细账，抓收藏）：用极简短行对比核心测试集开销、精确分数和定性实测结果。\n3) 第三段（拆病根与口诀，抓点赞）：点出为什么会出现反直觉现象，并给 3 条立刻能用的实操配置建议（1. 2. 3.）。\n4) 一句话判断 + 5 个精准话题标签（#...）。",
  "weibo": "【完整撰写微博快讯（130~170字）】反差切入 + 带口径真实数据 + 实操避坑口诀 + #话题标签#。"
}

直接输出纯 JSON，不要包含 markdown 代码块标记。`;

  console.log(`[Step 2] 调用主模型 ${candidateModels[0]}...`);
  const { content: raw, modelUsed } = await callSiliconFlowWithFallback({
    apiKey: envCfg.apiKey,
    apiBase: envCfg.apiBase,
    models: candidateModels,
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.15,
    max_tokens: 4800
  });
  console.log(`[Step 2] 实际使用模型: ${modelUsed}`);

  let content;
  try {
    content = parseJsonLoose(raw);
  } catch (e) {
    console.error('[Step 2] LLM 输出无法解析为 JSON:');
    console.error(raw.substring(0, 600));
    fs.writeFileSync(path.join(OUTPUT, 'llm_raw.txt'), raw);
    process.exit(1);
  }

  const toText = (v) => Array.isArray(v) ? v.join('\n\n') : (typeof v === 'string' ? v : '');
  const validPillarIds = Object.keys(PILLAR_DEFS);
  const pickedTopics = (Array.isArray(content.topics) ? content.topics : [])
    .map(t => String(t || '').trim())
    .filter(t => validPillarIds.includes(t));
  let primaryTopic = validPillarIds.includes(String(content.topic_id || '').trim())
    ? String(content.topic_id).trim()
    : (pickedTopics[0] || 'news');
  if (pillarArg) primaryTopic = pillarArg;
  content.topic_id = primaryTopic;
  content.topics = [primaryTopic, ...pickedTopics.filter(t => t !== primaryTopic)].slice(0, 2);
  content.mode = content.mode || modeArg;

  content.xiaohongshu = toText(content.xiaohongshu_paragraphs || content.xiaohongshu);
  content.wechat = toText(content.wechat_paragraphs || content.wechat);
  content.weibo = toText(content.weibo_paragraphs || content.weibo);
  content.evidence = evidenceList.map(({ _stagedPath, ...rest }) => rest);

  // 若存在已验证截图但 LLM 漏嵌到 wechat 中，自动补充嵌入，保证图文并茂
  if (evidenceList.length > 0 && content.wechat) {
    const missingEv = evidenceList.filter(ev => !content.wechat.includes(ev.file));
    if (missingEv.length > 0) {
      const insertBlock = missingEv.map(ev => `\n\n![${ev.title_zh}](${ev.file})\n*▲ ${ev.caption_zh}*`).join('') + '\n';
      const idx = content.wechat.indexOf('\n## ');
      if (idx > 0) {
        const nextSectionIdx = content.wechat.indexOf('\n## ', idx + 4);
        if (nextSectionIdx > 0) {
          content.wechat = content.wechat.slice(0, nextSectionIdx) + insertBlock + content.wechat.slice(nextSectionIdx);
        } else {
          content.wechat += insertBlock;
        }
      } else {
        content.wechat += insertBlock;
      }
    }
  }

  const lines = content.title_lines || [source.title];
  console.log('[Step 2] 文案生成完成');
  console.log(`[Step 2] 封面标题行数: ${lines.length}`);
  return content;
}

// ─── 解析微信正文各个板块（兼容兜底） ───
function parseWechatSections(wechatMd) {
  const sections = { facts: '', table: [], background: [], boundaries: [], sources: [], takeaway: '' };
  if (!wechatMd) return sections;

  const tableLines = wechatMd.split('\n').map(l => l.trim()).filter(l => l.startsWith('|'));
  if (tableLines.length >= 2) {
    sections.table = tableLines
      .filter(l => !l.includes('---'))
      .map(l => l.split('|').map(c => c.trim()).filter(Boolean));
  }

  const allSections = wechatMd.split(/\n(?=##\s+)/).map(s => s.trim()).filter(Boolean);
  if (allSections.length >= 1) {
    const intro = allSections[0].replace(/^#[^\n]+\n/, '').trim();
    sections.facts = intro.split('\n').filter(l => !l.startsWith('![') && !l.startsWith('*▲')).slice(0, 3).join(' ');
  }
  return sections;
}

// ─── 提取卡片渲染结构 ───
function resolveCardSections(content) {
  const fallback = parseWechatSections(content.wechat);
  const normList = (arr) => Array.isArray(arr) ? arr.map(s => String(s || '').trim()).filter(s => s.length > 2) : [];
  const normTable = (tbl) => {
    if (!Array.isArray(tbl)) return [];
    const rows = tbl
      .filter(r => Array.isArray(r) && r.length >= 2)
      .map(r => r.map(c => String(c ?? '').trim()))
      .filter(r => !r.every(c => /^[:\-\s]+$/.test(c)));
    return rows.length >= 2 ? rows : [];
  };

  const factsText = Array.isArray(content.facts)
    ? content.facts.map(s => String(s || '').trim()).filter(Boolean).join('\n')
    : (typeof content.facts === 'string' ? content.facts.trim() : '');

  const table = normTable(content.spec_table);
  const pkItems = Array.isArray(content.pk_items) ? content.pk_items.filter(it => it && it.title && it.left_val) : [];
  const rules = Array.isArray(content.rules) ? content.rules.filter(it => it && it.title && it.body) : [];
  const background = normList(content.background);
  const boundaries = normList(content.boundaries);
  const sources = normList(content.sources);

  return {
    facts: factsText || fallback.facts,
    spec_title: (content.spec_title || '').trim(),
    pk_items: pkItems,
    rules: rules,
    table: table.length >= 2 ? table : fallback.table,
    background: background.length > 0 ? background : fallback.background,
    boundaries: boundaries.length > 0 ? boundaries : fallback.boundaries,
    sources: sources.length > 0 ? sources : fallback.sources,
    takeaway: (content.core_takeaway || fallback.takeaway || '').trim()
  };
}

// ─── 动态编排 3 或 4 张卡片 ───
function buildCardRenderPlan(content, source, evidenceList) {
  const lines = content.title_lines || content.cover_title?.lines || [source.title];
  const parsed = resolveCardSections(content);
  const hasEvidence = Array.isArray(evidenceList) && evidenceList.length > 0;

  // 为 P2 现场物证卡挑选 1~2 张最佳截图（优先 1 张 tweet + 1 张 chart）
  let cardEvidenceItems = [];
  if (hasEvidence) {
    const picked = [];
    const tweetItem = evidenceList.find(e => e.kind === 'tweet');
    const chartItem = evidenceList.find(e => e.kind === 'chart');
    if (tweetItem) picked.push(tweetItem);
    if (chartItem && (!tweetItem || chartItem.file !== tweetItem.file)) picked.push(chartItem);
    for (const ev of evidenceList) {
      if (picked.length >= 2) break;
      if (!picked.some(p => p.file === ev.file)) picked.push(ev);
    }
    cardEvidenceItems = picked;
  }

  const cards = [
    {
      filename: 'card_1_cover.png',
      label: 'P1 封面卡片',
      role: '吸睛反差，直接当自媒体封面',
      data: {
        type: 'cover',
        category: content.category || '深度实测',
        eyebrow: content.eyebrow || '📡 前沿动态 · 一线拆解',
        published_date: source.published_date || content.published_date || '',
        lines,
        highlights: content.highlight_words || [],
        key_metrics: Array.isArray(content.key_metrics) ? content.key_metrics : [],
        facts: parsed.facts,
        takeaway_label: content.takeaway_label || '核心研判',
        takeaway: (content.core_takeaway || parsed.takeaway || '').trim()
      }
    }
  ];

  let pageIdx = 2;
  if (hasEvidence) {
    cards.push({
      filename: `card_${pageIdx}_evidence.png`,
      label: `P${pageIdx} 实测物证卡片`,
      role: '跑分对比与海外一线实测原图',
      data: {
        type: 'evidence',
        category: '实测物证',
        items: cardEvidenceItems.map(ev => ({
          src: `/output/${ev.file}`,
          kind: ev.kind,
          tag: String(ev.tag_zh || '实测物证').replace(/原图|原帖/g, ''),
          title: String(ev.title_zh || '').replace(/Google\s*官方选型定位[：:]\s*/g, '官方定位：').replace(/原帖|原图/g, ''),
          caption: ev.caption_zh,
          callout: ev.callout_zh
        }))
      }
    });
    pageIdx++;
  }

  cards.push({
    filename: `card_${pageIdx}_spec.png`,
    label: `P${pageIdx} 事实对照卡片`,
    role: '核心对比 + 高反差对照表 + 核心研判',
    data: {
      type: 'spec',
      category: '数据对照',
      badge_title: parsed.spec_title || '📊 核心事实对照',
      facts: parsed.facts,
      pk_items: parsed.pk_items,
      table: parsed.table,
      takeaway_label: content.takeaway_label || '核心结论',
      takeaway: parsed.takeaway
    }
  });
  pageIdx++;

  cards.push({
    filename: `card_${pageIdx}_insight.png`,
    label: `P${pageIdx} 影响与应对卡片`,
    role: '3条高价值实战应对与研判准则',
    data: {
      type: 'insight',
      category: '影响与应对',
      badge_title: (content.insight_title || '').trim() || '🧭 关键影响与应对策略',
      rules: parsed.rules,
      background: parsed.background,
      boundaries: parsed.boundaries,
      sources: parsed.sources
    }
  });

  return cards;
}

// ─── Step 3: 渲染全套小红书图文卡片 ───
async function renderAllCards(cardsToRender) {
  console.log(`\n[Step 3] 渲染 ${cardsToRender.length} 张高清视觉卡片 (1170×1560)...`);

  return new Promise((resolve, reject) => {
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
          '.jpeg': 'image/jpeg',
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
          let tabs = null;
          for (let attempt = 0; attempt < 20; attempt++) {
            await new Promise(r => setTimeout(r, 300));
            try {
              const resp = await fetch(`http://127.0.0.1:${CHROME_PORT}/json`);
              if (resp.ok) {
                tabs = await resp.json();
                if (Array.isArray(tabs) && tabs.length > 0) break;
              }
            } catch (ce) {}
          }

          if (!tabs || tabs.length === 0) {
            throw new Error(`Chrome 无法在端口 ${CHROME_PORT} 就绪`);
          }

          const tab = tabs.find(t => t.type === 'page') || tabs[0];
          const ws = new WebSocket(tab.webSocketDebuggerUrl);

          let msgId = 1;
          const send = (method, params = {}) => new Promise((resP, rejP) => {
            const id = msgId++;
            const timer = setTimeout(() => rejP(new Error(`Timeout: ${method}`)), 15000);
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
                await new Promise(r => setTimeout(r, 450));

                // 等待字体与卡片内插图完全加载完成后再截图
                await send('Runtime.evaluate', {
                  expression: `(async () => {
                    if (document.fonts && document.fonts.ready) await document.fonts.ready;
                    const imgs = Array.from(document.images || []);
                    await Promise.all(imgs.map(img => (img.complete && img.naturalWidth > 0)
                      ? Promise.resolve()
                      : new Promise(res => {
                          const timer = setTimeout(res, 5000);
                          img.addEventListener('load', () => { clearTimeout(timer); res(); }, { once: true });
                          img.addEventListener('error', () => { clearTimeout(timer); res(); }, { once: true });
                        })
                    ));
                    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
                    return imgs.length;
                  })()`,
                  awaitPromise: true,
                  returnByValue: true
                });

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

// ─── Step 4: 输出文案包与按期归档 ───
function writeOutput(content, source, cardsToRender, evidenceList) {
  console.log('\n[Step 4] 输出文案包...');
  fs.mkdirSync(OUTPUT, { recursive: true });

  // 清理不在本轮渲染计划中的旧 card_*.png（例如从 4 卡退化为 3 卡时清理多余第 4 张）
  const activeCardSet = new Set(cardsToRender.map(c => c.filename));
  for (const f of fs.readdirSync(OUTPUT)) {
    if (/^card_\d+_.*\.png$/.test(f) && !activeCardSet.has(f)) {
      try { fs.unlinkSync(path.join(OUTPUT, f)); } catch (e) {}
    }
  }

  // 小红书正文与动态配图指引
  let cleanXhs = (content.xiaohongshu || '').trim();
  let titleHeader = '';
  if (!cleanXhs.includes('【小红书爆款标题备选】') && !cleanXhs.includes('【推荐标题】') && !cleanXhs.startsWith('📌')) {
    const titles = (Array.isArray(content.xhs_titles) && content.xhs_titles.length > 0)
      ? content.xhs_titles
      : [content.xhs_title || (content.title_lines ? content.title_lines.slice(0, 2).join(' · ') : source.title)];
    titleHeader = `📌 【小红书爆款标题备选】\n` + titles.map((t, idx) => `${idx + 1}. ${String(t).trim()}`).join('\n') + `\n\n──────────────────────\n【正文（可直接复制发布）】\n\n`;
  }
  const guideLines = cardsToRender.map((c, idx) => `• 图 ${idx + 1}: output/${c.filename}  (${c.label}：${c.role})`).join('\n');
  const xhsContent = `${titleHeader}${cleanXhs}\n\n──────────────────────\n📸 【小红书配图指南 (按顺序上传 ${cardsToRender.length} 张)】:\n${guideLines}`;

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
  const parsed = resolveCardSections(content);
  const takeaway = parsed.takeaway;
  const sizeKb = (fname) => {
    const p = path.join(OUTPUT, fname);
    return fs.existsSync(p) ? `${Math.round(fs.statSync(p).size / 1024)} KB` : '';
  };
  const nowIso = new Date().toISOString();
  const rawDate = (source.published_date || nowIso.slice(0, 10)).replace(/[^0-9-]/g, '').slice(0, 10) || nowIso.slice(0, 10);
  const vidSlug = (source.video_id || '').replace(/[^a-zA-Z0-9_-]/g, '');
  const headLine = (content.title_lines && content.title_lines[0]) ? String(content.title_lines[0]) : (source.title || 'topic');
  const shortHash = Buffer.from(headLine).toString('hex').slice(0, 8) || 'item';
  const issueId = source.issue_id || `${rawDate}_${vidSlug || shortHash}`;

  const metaCards = cardsToRender.map(c => ({
    file: c.filename,
    label: c.label,
    role: c.role,
    size: sizeKb(c.filename)
  }));

  const meta = {
    issue_id: issueId,
    mode: content.mode || modeArg,
    topic_id: content.topic_id || '',
    topics: Array.isArray(content.topics) ? content.topics : (content.topic_id ? [content.topic_id] : []),
    generated_at: nowIso,
    published_date: source.published_date || '',
    source_title: source.title || '',
    source_channel: source.channel_name || '',
    source_video_id: source.video_id || '',
    badge: content.badge,
    eyebrow: content.eyebrow,
    title_lines: content.title_lines,
    highlight_words: content.highlight_words,
    core_takeaway: takeaway,
    data_sources: content.data_sources || [],
    cards: metaCards,
    evidence: evidenceList.map(ev => ({
      file: ev.file,
      source_code: ev.source_code || '',
      timestamp_sec: ev.timestamp_sec,
      kind: ev.kind,
      tag_zh: ev.tag_zh,
      title_zh: ev.title_zh,
      caption_zh: ev.caption_zh
    })),
    card_sizes: {
      card_1: sizeKb('card_1_cover.png'),
      card_2: sizeKb('card_2_spec.png') || sizeKb('card_2_evidence.png'),
      card_3: sizeKb('card_3_insight.png') || sizeKb('card_3_spec.png')
    }
  };
  fs.writeFileSync(path.join(OUTPUT, 'meta.json'), JSON.stringify(meta, null, 2));
  fs.writeFileSync(path.join(OUTPUT, 'content.json'), JSON.stringify(content, null, 2));
  console.log(`[Step 4] 元信息与完整结构体: output/meta.json, output/content.json`);

  // 按期归档
  const archiveDir = path.join(OUTPUT, 'archive', issueId);
  if (fs.existsSync(archiveDir)) {
    for (const oldF of fs.readdirSync(archiveDir)) {
      if (/^(card_|evidence_)/.test(oldF)) {
        try { fs.unlinkSync(path.join(archiveDir, oldF)); } catch (e) {}
      }
    }
  }
  fs.mkdirSync(archiveDir, { recursive: true });
  const deliverables = [
    ...cardsToRender.map(c => c.filename),
    ...evidenceList.map(ev => ev.file),
    'cover.png', 'xiaohongshu.md', 'wechat.md', 'weibo.md', 'content.json', 'meta.json'
  ];
  for (const f of deliverables) {
    const srcFile = path.join(OUTPUT, f);
    if (fs.existsSync(srcFile)) {
      fs.copyFileSync(srcFile, path.join(archiveDir, f));
    }
  }

  const indexPath = path.join(OUTPUT, 'index.json');
  let existingItems = [];
  if (fs.existsSync(indexPath)) {
    try {
      const old = JSON.parse(fs.readFileSync(indexPath, 'utf-8'));
      if (Array.isArray(old.items)) existingItems = old.items;
    } catch (e) {}
  }
  const entry = {
    id: issueId,
    path: `output/archive/${issueId}`,
    mode: meta.mode || 'deep',
    topic_id: meta.topic_id || '',
    topics: meta.topics || [],
    generated_at: meta.generated_at,
    published_date: meta.published_date || meta.generated_at.slice(0, 10),
    video_id: meta.source_video_id,
    channel: meta.source_channel,
    title: Array.isArray(content.title_lines) && content.title_lines.length > 0
      ? content.title_lines.slice(0, 2).join(' · ')
      : (source.title || issueId)
  };
  const indexData = {
    updated_at: meta.generated_at,
    latest_id: issueId,
    items: [entry, ...existingItems.filter(it => it && it.id !== issueId)]
  };
  fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2));
  console.log(`[Step 4] 往期归档与索引已同步: output/archive/${issueId}/ (共 ${indexData.items.length} 期)`);
}

// ─── 主流程 ───
async function main() {
  console.log('═══════════════════════════════════════════');
  console.log('  半山有间铺 · 图文取证内参一键生成器');
  console.log('═══════════════════════════════════════════');

  fs.mkdirSync(OUTPUT, { recursive: true });
  const renderOnly = hasFlag('--render-only');
  let content, source, evidenceList = [];

  if (renderOnly && fs.existsSync(path.join(OUTPUT, 'content.json'))) {
    console.log('[Step 1 & 2] 从已保存的 output/content.json 读取文案数据 (--render-only)...');
    content = JSON.parse(fs.readFileSync(path.join(OUTPUT, 'content.json'), 'utf-8'));
    const existingMeta = fs.existsSync(path.join(OUTPUT, 'meta.json'))
      ? JSON.parse(fs.readFileSync(path.join(OUTPUT, 'meta.json'), 'utf-8'))
      : {};
    source = {
      issue_id: existingMeta.issue_id || '',
      title: existingMeta.source_title || existingMeta.title || '',
      channel_name: existingMeta.source_channel || existingMeta.channel_name || '',
      video_id: existingMeta.source_video_id || existingMeta.video_id || '',
      published_date: existingMeta.published_date || existingMeta.published_at || ''
    };
    const rawEv = Array.isArray(content.evidence) ? content.evidence : (Array.isArray(existingMeta.evidence) ? existingMeta.evidence : []);
    evidenceList = rawEv.filter(ev => ev && ev.file && fs.existsSync(path.join(OUTPUT, ev.file)));
    if (evidenceList.length > 0) {
      console.log(`[Step 1.5] 复用 ${evidenceList.length} 张已有现场截图: ${evidenceList.map(e => e.file).join(', ')}`);
    }
  } else {
    const envCfg = loadMonitorEnv();

    // Step 1
    source = await fetchSourceData(envCfg);

    // Step 1.5
    evidenceList = await extractVisualEvidence(source, envCfg);

    // Step 2
    content = await generateContent(source, evidenceList, envCfg);

    // Step 2 成功后原子清理旧 evidence_* 并提交本轮新精选截图
    for (const f of fs.readdirSync(OUTPUT)) {
      if (/^evidence_.*\.(jpg|png)$/.test(f)) {
        try { fs.unlinkSync(path.join(OUTPUT, f)); } catch (e) {}
      }
    }
    for (const ev of evidenceList) {
      if (ev._stagedPath && fs.existsSync(ev._stagedPath)) {
        fs.copyFileSync(ev._stagedPath, path.join(OUTPUT, ev.file));
        try { fs.unlinkSync(ev._stagedPath); } catch (e) {}
        delete ev._stagedPath;
      }
    }
  }

  // Step 3
  const cardsToRender = buildCardRenderPlan(content, source, evidenceList);
  await renderAllCards(cardsToRender);
  fs.copyFileSync(path.join(OUTPUT, 'card_1_cover.png'), path.join(OUTPUT, 'cover.png'));

  // Step 4
  writeOutput(content, source, cardsToRender, evidenceList);

  // 可选部署
  if (doDeploy) {
    const candidates = ['ali', 'root@ai.midtell.com'];
    let deployHost = null;
    for (const host of candidates) {
      try {
        console.log(`\n[Deploy] 检测线上节点 ${host} 连通性...`);
        execSync(`ssh -o BatchMode=yes -o ConnectTimeout=5 ${host} true`, { stdio: 'ignore' });
        deployHost = host;
        break;
      } catch (e) {}
    }

    if (deployHost) {
      execSync(`rsync -avz --delete output/ ${deployHost}:/root/docker/nginx/www/ai/banshan-topic/output/`, {
        cwd: ROOT,
        stdio: 'inherit'
      });
      execSync(`rsync -avz index.html ${deployHost}:/root/docker/nginx/www/ai/banshan-topic/index.html`, {
        cwd: ROOT,
        stdio: 'inherit'
      });
      execSync(`ssh -o BatchMode=yes ${deployHost} "chmod -R a+rX /root/docker/nginx/www/ai/banshan-topic/output /root/docker/nginx/www/ai/banshan-topic/index.html"`, {
        cwd: ROOT,
        stdio: 'ignore'
      });
      console.log(`[Deploy] 完成 (${deployHost} -> 在线预览地址: https://ai.midtell.com/banshan-topic/)`);
    } else {
      console.log('[Deploy] ⚠️ 当前机器无法直连 ali 或 root@ai.midtell.com，已安全跳过远程推送，本地 output/ 已就绪');
    }
  }

  console.log('\n═══════════════════════════════════════════');
  console.log('  ✅ 全部完成！检查 output/ 目录');
  console.log('═══════════════════════════════════════════');
  console.log(`\n小红书轮播卡片 (${cardsToRender.length} 张):`);
  for (const c of cardsToRender) {
    console.log(`  📸 output/${c.filename.padEnd(20)} — ${c.label}`);
  }
  if (evidenceList.length > 0) {
    console.log(`\n一手现场物证原图 (${evidenceList.length} 张，已自动嵌入 wechat.md):`);
    for (const ev of evidenceList) {
      console.log(`  🖼️ output/${ev.file.padEnd(20)} — [${ev.tag_zh}] ${ev.title_zh}`);
    }
  }
  console.log('\n发布文案:');
  console.log('  📕 output/xiaohongshu.md     — 小红书标题、正文与配图顺序指南');
  console.log('  📗 output/wechat.md          — 公众号图文长文（含实拍插图与规格表）');
  console.log('  📘 output/weibo.md           — 微博客观快讯');
}

main().catch(err => {
  console.error('\n❌ 生成失败:', err.message || err);
  process.exit(1);
});
