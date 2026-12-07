#!/usr/bin/env node
/**
 * serve.js — 本地 / 局域网工作台与图文管理轻量 HTTP 服务（默认端口 9886）
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUTPUT = path.join(ROOT, 'output');
const POSTS_FILE = path.join(OUTPUT, 'posts.json');
const PORT = Number(process.env.PORT || 9886);
const HOST = process.env.HOST || '0.0.0.0';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml'
};

function readPosts() {
  try {
    if (!fs.existsSync(POSTS_FILE)) return [];
    const data = JSON.parse(fs.readFileSync(POSTS_FILE, 'utf-8'));
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
}

function writePosts(posts) {
  fs.mkdirSync(OUTPUT, { recursive: true });
  fs.writeFileSync(POSTS_FILE, JSON.stringify(posts, null, 2));
}

function sendJson(res, status, obj) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-cache, no-store, must-revalidate'
  });
  res.end(JSON.stringify(obj));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => {
      raw += chunk;
      if (raw.length > 2 * 1024 * 1024) reject(new Error('Body too large'));
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const reqPath = decodeURIComponent((req.url || '/').split('?')[0].split('#')[0]);

  // 轻量图文管理接口（读写 output/posts.json）
  if (reqPath === '/api/posts' && req.method === 'GET') {
    const posts = readPosts().sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
    return sendJson(res, 200, { posts });
  }

  if (reqPath === '/api/posts' && req.method === 'POST') {
    try {
      const b = await readJsonBody(req);
      const posts = readPosts();
      const now = new Date().toISOString();
      const id = String(b.id || `post_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
      const idx = posts.findIndex(p => p && p.id === id);
      const prev = idx >= 0 ? posts[idx] : {};
      const nextStatus = String(b.status || prev.status || 'draft');
      const lightImgs = Array.isArray(b.images)
        ? b.images.filter(x => typeof x === 'string' && !x.startsWith('data:') && x.length < 512)
        : (Array.isArray(prev.images) ? prev.images : []);
      const post = {
        id,
        title: String(b.title ?? prev.title ?? '').trim(),
        content: String(b.content ?? prev.content ?? ''),
        tags: Array.isArray(b.tags) ? b.tags : (Array.isArray(prev.tags) ? prev.tags : []),
        account: String(b.account ?? prev.account ?? '耿玉'),
        platforms: Array.isArray(b.platforms) ? b.platforms : (Array.isArray(prev.platforms) ? prev.platforms : []),
        images: lightImgs,
        imageSummary: String(b.imageSummary ?? prev.imageSummary ?? '0 张'),
        status: nextStatus,
        lastJobId: String(b.lastJobId ?? prev.lastJobId ?? ''),
        lastError: String(b.lastError ?? (nextStatus === 'published' ? '' : (prev.lastError || ''))),
        createdAt: prev.createdAt || now,
        updatedAt: now,
        publishedAt: (nextStatus === 'published' || nextStatus === 'completed') ? (prev.publishedAt || now) : (prev.publishedAt || '')
      };
      if (idx >= 0) posts[idx] = post;
      else posts.unshift(post);
      writePosts(posts);
      return sendJson(res, 200, { ok: true, post });
    } catch (e) {
      return sendJson(res, 400, { ok: false, message: e.message });
    }
  }

  if (reqPath.startsWith('/api/posts/') && req.method === 'DELETE') {
    const id = reqPath.slice('/api/posts/'.length).trim();
    const posts = readPosts();
    const next = posts.filter(p => p && p.id !== id);
    writePosts(next);
    return sendJson(res, 200, { ok: true, removed: posts.length - next.length });
  }

  // 静态文件服务
  const relPath = reqPath === '/' ? 'index.html' : reqPath.replace(/^\/+/, '');
  const fullPath = path.resolve(ROOT, relPath);

  if (!fullPath.startsWith(ROOT + path.sep) && fullPath !== path.join(ROOT, 'index.html')) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }

  const ext = path.extname(fullPath).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': 'no-cache, no-store, must-revalidate'
  });
  fs.createReadStream(fullPath).pipe(res);
});

server.listen(PORT, HOST, () => {
  console.log(`半山工作台与图文管理服务已启动:`);
  console.log(`  极简发布与管理: http://127.0.0.1:${PORT}/publish.html`);
  console.log(`  内参阅读工作台: http://127.0.0.1:${PORT}/`);
});
