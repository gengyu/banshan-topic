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
  const pyScript = `import sqlite3, json, sys
conn = sqlite3.connect("/Users/gengyu/code/youtube-news-monitor/data/youtube_news.db")
conn.row_factory = sqlite3.Row
cur = conn.cursor()
cur.execute("""
  SELECT v.video_id, v.title, v.ai_summary, v.key_points, v.published_at,
         c.name as channel_name,
         (SELECT t.clean_text FROM transcripts t WHERE t.video_id = v.video_id) as transcript
  FROM videos v
  JOIN channels c ON v.source_id = c.source_id
  WHERE ${whereClause}
  ORDER BY v.published_at DESC
  LIMIT 1
""")
row = cur.fetchone()
conn.close()
if not row:
    print(json.dumps({"error": "no matching video found"}))
    sys.exit(0)
d = dict(row)
if d.get("transcript") and len(d["transcript"]) > 4000:
    d["transcript"] = d["transcript"][:4000]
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

  const prompt = `你是一位专注 AI 与前沿科技产业的资深专栏主笔。你的读者是一线开发者、科技自媒体人和大模型高频用户。

以下是一期技术视频的信源素材：
【标题】${source.title}
【频道】${source.channel_name}
【AI 摘要】${source.ai_summary}
【要点】${source.key_points || '无'}${transcript}

请基于上述素材，按照对标样板的“大白话内幕风”，生成一期适合小红书和微信图文的高穿透力文案包。

## ⚠️ 绝对红线（违者直接废稿）
- **严禁捏造假数据**：绝对不要无中生有编造“我们实测翻车XX%”、“视频第几分钟”等虚假戏码。
- **严禁 AI 废话套话**：禁止“🌟你会发现”、“揭开秘密”、“惊呆了”、“快来看看”等廉价感叹。
- **严禁冷门生化硬件**：必须站在普通开发者和 AI 用户的视角，讲与编程、工具效率、模型能力、版本实操直接相关的人话。

## 📖 文风标杆（严格对照这种克制、老练、通俗的行文节奏！）：
“OpenAI 最近两件事，一个可能救重度用户的命，一个悄悄在测下一代模型。
每月 50 美元的 Pro Mini，正被考虑推出。流传的说法是取消 Plus 现有的 5 小时额度限制，还能用 Dots 功能。不过别高兴太早——没说完全不限量，具体权限还得等官方。
GPT-6.2 Sol 据说已经进入灰度测试了。想自己测一把？关掉联网直接问它“什么是 Fable 5”，答得出来可能就碰上新版本了。但这招只能瞎猜，当不了真凭实据。
真正让我期待的，还是它在复杂编程、长上下文和 Agent 任务上的表现。现在模型不缺，缺的是能稳定干活的好脑子。
最后提醒一句：账号千万别共享、别高并发调用。轻则限流，重则模型明显“降智”，而且可能半天都恢复不过来。”

## 核心正文结构（直奔主题，拒绝虚头巴脑，400-500字）：
不要绕弯子，不要文艺抒情，直接用清晰的分段和清单交付事实：

1. **导语（1-2句）**：直接说明发了什么版本/功能，核心为了解决什么实际问题。
2. **📌 核心升级了什么？（条理清晰，3-4个点）**：
   - 用清单列出关键技术/功能更新，必须具体到场景（如：跨文件全量重构、长链条自检、错误路径回传等）。
3. **📌 实际达到了什么效果？（直击结果，2-3个点）**：
   - 相比上一代或同类模型，在具体任务（如代码、财务报表、多步骤逻辑）上到底提升了多少？表现有多稳？
4. **📌 怎么上手与避坑建议（1-2个点）**：
   - 告诉读者一个立即可测的场景指令，并提示 1 个真实存在的使用边界或避雷点。

## 输出要求
返回严格 JSON（不要 markdown 代码块），格式如下：
{
  "badge": "实测爆料",
  "title_lines": [
    "大字标题行1",
    "大字标题行2",
    "大字标题行3",
    "大字标题行4"
  ],
  "highlight_words": ["核心词1", "核心词2"],
  "xiaohongshu": "小红书正文（带清晰小标题与emoji清单，400-500字，末尾带5个标签）",
  "wechat": "微信公众号图文（大白话干货版，直述升级与效果，400-500字）",
  "weibo": "微博短评（150-200字，核心升级+实测效果，观点精炼）"
}

## 封面标题规则
- title_lines 必须是 4 到 5 个字符串组成的数组
- 每行最多 5 到 7 个中文字符宽（含标点）。切勿超长！
- 标题要有事实感和吸睛点，highlight_words 必须直接从 title_lines 中选取 1 到 3 个词进行荧光高亮。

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

// ─── Step 3: 渲染封面图 ───
async function renderCover(coverData) {
  console.log('\n[Step 3] 渲染封面卡片...');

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

      setTimeout(async () => {
        try {
          const resp = await fetch(`http://127.0.0.1:${CHROME_PORT}/json`);
          const tabs = await resp.json();
          const tab = tabs.find(t => t.type === 'page') || tabs[0];
          const ws = new WebSocket(tab.webSocketDebuggerUrl);

          let msgId = 1;
          const send = (method, params = {}) => new Promise((resolve, reject) => {
            const id = msgId++;
            const timer = setTimeout(() => reject(new Error(`Timeout: ${method}`)), 12000);
            const handler = (event) => {
              const d = JSON.parse(event.data);
              if (d.id === id) {
                clearTimeout(timer);
                ws.removeEventListener('message', handler);
                resolve(d.result);
              }
            };
            ws.addEventListener('message', handler);
            ws.send(JSON.stringify({ id, method, params }));
          });

          ws.onopen = async () => {
            try {
              await send('Page.enable');

              // 把封面数据编码到 URL hash
              const hashData = encodeURIComponent(JSON.stringify(coverData));
              const url = `http://127.0.0.1:${PORT}/topic_template.html#${hashData}`;

              await send('Page.navigate', { url });
              await new Promise(r => setTimeout(r, 1000));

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

              const outPath = path.join(OUTPUT, 'cover.png');
              fs.writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
              const sz = (fs.statSync(outPath).size / 1024).toFixed(1);
              console.log(`[Step 3] 封面已保存: ${outPath} (${sz} KB)`);

              cleanup();
              resolve(outPath);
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
      }, 1500);
    });
  });
}

// ─── Step 4: 输出文案包 ───
function writeOutput(content, source) {
  console.log('\n[Step 4] 输出文案包...');

  fs.mkdirSync(OUTPUT, { recursive: true });

  // 小红书
  const xhsPath = path.join(OUTPUT, 'xiaohongshu.md');
  fs.writeFileSync(xhsPath, content.xiaohongshu || '');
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
  const meta = {
    generated_at: new Date().toISOString(),
    source_title: source.title,
    source_channel: source.channel_name,
    source_video_id: source.video_id
  };
  fs.writeFileSync(path.join(OUTPUT, 'meta.json'), JSON.stringify(meta, null, 2));
  console.log(`[Step 4] 元信息: output/meta.json`);
}

// ─── 主流程 ───
async function main() {
  console.log('═══════════════════════════════════════════');
  console.log('  半山有间铺 · 爆款图文一键生成器');
  console.log('═══════════════════════════════════════════');

  // Step 1
  const source = await fetchSourceData();

  // Step 2
  const content = await generateContent(source);

  // Step 3
  const lines = content.title_lines || content.cover_title?.lines || [source.title];
  const coverData = {
    badge: content.badge || content.cover_title?.badge || '实测爆料',
    lines: lines,
    highlights: content.highlight_words || []
  };
  await renderCover(coverData);

  // Step 4
  writeOutput(content, source);

  // 可选部署
  if (doDeploy) {
    console.log('\n[Deploy] 同步到生产服务器...');
    execSync('rsync -avz output/ ali:/root/docker/nginx/www/ai/banshan-topic/output/', {
      cwd: ROOT,
      stdio: 'inherit'
    });
    console.log('[Deploy] 完成');
  }

  console.log('\n═══════════════════════════════════════════');
  console.log('  ✅ 全部完成！检查 output/ 目录');
  console.log('═══════════════════════════════════════════');
  console.log('\n文件清单:');
  console.log('  📸 output/cover.png      — 封面卡片 (1170×1560)');
  console.log('  📕 output/xiaohongshu.md — 小红书文案');
  console.log('  📗 output/wechat.md      — 公众号文章');
  console.log('  📘 output/weibo.md       — 微博短评');
  console.log('  📋 output/meta.json      — 源视频元信息');
}

main().catch(err => {
  console.error('\n❌ 生成失败:', err.message || err);
  process.exit(1);
});
