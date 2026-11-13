/* =========================================================
 * AI 卡片工坊 · 交互层
 * 状态 -> 渲染 -> 导出，全部纯前端，无后端依赖
 * ========================================================= */

const state = { ratio: 'xhs', theme: 'editorial', index: 0, editable: true };
const EDITS = {};   // 用户改动：path -> innerHTML

/* ---------------- 工具 ---------------- */
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));

function toast(msg) {
  const box = $('#toast');
  $('#toastText').textContent = msg;
  box.classList.add('on');
  clearTimeout(window._tt);
  window._tt = setTimeout(() => box.classList.remove('on'), 2400);
}

/* 渲染交给共用内核 render.js，编辑器只负责状态 */
function buildCard(ci, ratio) {
  return CardRender.build(ci, {
    ratio: ratio || state.ratio,
    theme: state.theme,
    editable: state.editable,
    edits: EDITS
  });
}

function render() {
  const r = RATIOS[state.ratio];
  $('#cardHost').innerHTML = buildCard(state.index);
  $('#ratioSize').textContent = `${r.w} × ${r.h}`;
  $('#cardIdx').textContent = `第 ${state.index + 1} / ${CARDS.length} 张 · ${CARDS[state.index].short}`;
  $('#exportText').textContent = `一键导出全套（${CARDS.length} 张 ${r.label.split(' /')[0]}）`;
  renderThumbs();
  bindEditable();
}

function renderThumbs() {
  const host = $('#thumbs');
  host.innerHTML = CARDS.map((c, i) => {
    const r = RATIOS.xhs;
    const inner = buildCard(i, 'xhs');
    return `<button class="thumb ${i === state.index ? 'on' : ''}" data-i="${i}" title="${c.short}">
      <div class="thumb-inner">${inner}</div>
      <span class="tno">${c.no}</span>
    </button>`;
  }).join('');
  // 缩略图不可编辑，去掉 contenteditable 避免误触
  host.querySelectorAll('[contenteditable]').forEach(el => el.removeAttribute('contenteditable'));
  host.querySelectorAll('.thumb').forEach(b => b.addEventListener('click', () => {
    state.index = Number(b.dataset.i);
    render();
  }));
}

function bindEditable() {
  const host = $('#cardHost');
  host.querySelectorAll('[data-edit]').forEach(el => {
    el.addEventListener('blur', () => {
      EDITS[el.dataset.edit] = el.innerHTML;
      renderThumbs();
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); el.blur(); }
    });
  });
}

/* ---------------- 导出 ---------------- */
async function exportCard(ci, silent) {
  if (state.index !== ci) { state.index = ci; render(); }
  const el = $('#cardHost').querySelector('.card');
  const r = RATIOS[state.ratio];
  const scale = Math.max(2, Math.round(1440 / r.w));
  if (!silent) toast(`正在生成 ${r.w * scale}×${r.h * scale} 高清图…`);
  await new Promise(res => setTimeout(res, 60));
  const canvas = await html2canvas(el, { scale, useCORS: true, backgroundColor: null, logging: false });
  const a = document.createElement('a');
  const name = `${CARDS[ci].no}_${CARDS[ci].short.replace(/[\\/:*?"<>|，。！？\s]/g, '')}_${r.label.split(' /')[0]}`;
  a.download = `${name}.png`;
  a.href = canvas.toDataURL('image/png');
  a.click();
  return name;
}

/* ---------------- 初始化界面 ---------------- */
function initRatioSeg() {
  $('#ratioSeg').innerHTML = Object.entries(RATIOS)
    .map(([k, v]) => `<button data-r="${k}" class="${k === state.ratio ? 'on' : ''}">${v.label}</button>`).join('');
  $('#ratioSeg').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    state.ratio = b.dataset.r;
    $$('#ratioSeg button').forEach(x => x.classList.toggle('on', x === b));
    render();
  }));
}

function initTheme() {
  $$('#themeDots .dot').forEach(d => d.addEventListener('click', () => {
    state.theme = d.dataset.theme;
    CONFIG.theme = state.theme;
    $$('#themeDots .dot').forEach(x => x.classList.toggle('on', x === d));
    render();
  }));
}

function initCopyPanel() {
  const selP = $('#copyPlatform');
  const selS = $('#copyPreset');
  const ta = $('#copyText');
  if (!selP || !selS || !ta || typeof COPIES === 'undefined') return;
  selP.innerHTML = Object.entries(COPIES).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('');

  function fillPresets() {
    const list = COPIES[selP.value].presets;
    selS.innerHTML = list.map((p, i) => `<option value="${i}">${p.name}</option>`).join('');
    ta.value = list[0].text;
  }
  selP.addEventListener('change', fillPresets);
  selS.addEventListener('change', () => { ta.value = COPIES[selP.value].presets[Number(selS.value)].text; });
  fillPresets();

  $('#btnCopy').addEventListener('click', () => copyText(ta.value, '已复制全文，去粘贴吧'));
  $('#btnCopyTitle').addEventListener('click', () => {
    const first = ta.value.split('\n').find(l => l.trim()) || '';
    copyText(first.replace(/^标题[｜|]\s*/, ''), '已复制标题');
  });
}

function copyText(text, msg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => toast(msg)).catch(() => fallback(text, msg));
  } else fallback(text, msg);
}
function fallback(text, msg) {
  const t = document.createElement('textarea');
  t.value = text; document.body.appendChild(t); t.select();
  document.execCommand('copy'); t.remove(); toast(msg);
}

function initAccount() {
  $('#accName').value = CONFIG.account;
  $('#accHandle').value = CONFIG.handle;
  $('#accTag').value = CONFIG.tagline;
  $('#btnApplyAcc').addEventListener('click', () => {
    CONFIG.account = $('#accName').value.trim() || CONFIG.account;
    CONFIG.handle = $('#accHandle').value.trim() || CONFIG.handle;
    CONFIG.tagline = $('#accTag').value.trim();
    CARDS.forEach(c => { c.sign = CONFIG.handle; });
    localStorage.setItem('acs_config', JSON.stringify(CONFIG));
    render();
    toast('署名已更新到全部卡片');
  });
  $('#btnResetAcc').addEventListener('click', () => {
    localStorage.removeItem('acs_config');
    location.reload();
  });
}

function initDataPanel() {
  if (typeof PRODUCTS === 'undefined' || !Array.isArray(PRODUCTS) || !$('#dbCat')) return;
  const cats = ['全部', '官方清单', '媒体补充', ...new Set(PRODUCTS.map(p => p.cat))];
  $('#dbCat').innerHTML = cats.map(c => `<option>${c}</option>`).join('');
  const body = $('#dbBody');
  function draw() {
    const cat = $('#dbCat').value;
    const q = $('#dbSearch').value.trim().toLowerCase();
    const rows = PRODUCTS.filter(p => {
      const catOk = cat === '全部' ? true
        : (cat === '官方清单' || cat === '媒体补充') ? p.src === cat
        : p.cat === cat;
      return catOk && (!q || (p.name + p.company + p.to + p.track + p.time).toLowerCase().includes(q));
    });
    body.innerHTML = rows.map(p => `
      <tr data-t="${p.company} · ${p.name}（${p.status}，${p.time}）：${p.to}">
        <td>${p.name}${p.src === '媒体补充' ? ' <span class="tag alt">补</span>' : ''}</td>
        <td>${p.company}</td>
        <td><span class="tag">${p.status}</span></td>
        <td>${p.time}</td>
      </tr>`).join('');
    body.querySelectorAll('tr').forEach(tr => tr.addEventListener('click', () => {
      copyText(tr.dataset.t, '已复制该条素材');
    }));
    $('#dbCount').textContent = rows.length;
  }
  $('#dbCat').addEventListener('change', draw);
  $('#dbSearch').addEventListener('input', draw);
  draw();
}

function initMatrix() {
  if (typeof MATRIX === 'undefined' || !Array.isArray(MATRIX) || !$('#matrixList')) return;
  $('#matrixList').innerHTML = MATRIX.map(m => `
    <div class="matrix-item">
      <h4>${m.p || m.name || ''}<span class="tag">${m.ratio || m.cat || ''}</span></h4>
      <dl>
        <dt>篇幅</dt><dd>${m.words || m.tag || '-'}</dd>
        <dt>文风</dt><dd>${m.tone || m.status || '-'}</dd>
        <dt>发布</dt><dd>${m.time || '-'}</dd>
        <dt>要点</dt><dd>${m.tip || m.pitch || '-'}</dd>
      </dl>
    </div>`).join('');
}

function initTabs() {
  $$('#tabs button').forEach(b => b.addEventListener('click', () => {
    $$('#tabs button').forEach(x => x.classList.toggle('on', x === b));
    $$('.pane').forEach(p => p.classList.toggle('on', p.id === b.dataset.pane));
  }));
}


/* ---------------- 手机模拟预览 ---------------- */
const phone = { mode: 'xhs' };

function fitCard(ci, ratio, targetW) {
  const r = RATIOS[ratio];
  const s = targetW / r.w;
  const html = CardRender.build(ci, { ratio, theme: state.theme, editable: false, edits: EDITS });
  return `<div style="width:${targetW}px;height:${Math.round(r.h * s)}px;overflow:hidden;border-radius:10px">
    <div style="transform:scale(${s});transform-origin:top left;width:${r.w}px">${html}</div>
  </div>`;
}

function renderPhone() {
  const i = state.index;
  const c = CARDS[i];
  const screen = $('#phScreen');
  const statusBar = (dark) => `<div class="ph-status${dark ? ' on-dark' : ''}">
      <span>9:41</span>
      <span class="ph-ico">
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect y="7.5" width="3" height="3.5" rx="1"/><rect x="4.6" y="5.2" width="3" height="5.8" rx="1"/><rect x="9.2" y="2.6" width="3" height="8.4" rx="1"/><rect x="13.8" width="3" height="11" rx="1"/></svg>
        <svg width="15" height="11" viewBox="0 0 15 11" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M1.6 4.2a8.4 8.4 0 0 1 11.8 0"/><path d="M4.2 6.9a4.8 4.8 0 0 1 6.6 0"/><circle cx="7.5" cy="9.6" r="1.1" fill="currentColor" stroke="none"/></svg>
        <svg width="26" height="12" viewBox="0 0 26 12"><rect x=".6" y=".6" width="21" height="10.8" rx="3" stroke="currentColor" stroke-opacity=".45" fill="none"/><rect x="2.2" y="2.2" width="16.5" height="7.6" rx="2" fill="currentColor"/><path d="M23.4 4.1v3.8a2.1 2.1 0 0 0 0-3.8z" fill="currentColor" fill-opacity=".45"/></svg>
      </span>
    </div>`;

  if (phone.mode === 'xhs') {
    screen.innerHTML = `<div class="ph-xhs">
      ${statusBar(false)}
      <div class="xhs-top">
        <span class="back">‹</span>
        <span class="ava"></span>
        <span class="name">${CONFIG.account}</span>
        <span class="follow">关注</span>
      </div>
      <div class="xhs-img">${fitCard(i, 'xhs', 348)}</div>
      <div class="xhs-meta">
        <h3>${c.short}</h3>
        <p>${c.kicker}</p>
        <div class="tags">#字节扣子 #AI智能体 #大厂动态</div>
      </div>
      <div class="xhs-comments">
        <div class="cmt-h">共 743 条评论</div>
        <div class="cmt">
          <span class="ca"></span>
          <div><b>阿里云搬砖人</b><p>元器这周就停了，我们组还在导知识库…</p></div>
        </div>
        <div class="cmt">
          <span class="ca"></span>
          <div><b>Dify 老用户</b><p>早迁早解脱，私有化部署是真香</p></div>
        </div>
      </div>
      <div class="xhs-bottom">
        <div class="fake">说点什么...</div>
        <span class="act">♡ 1.2万</span>
        <span class="act">☆ 8623</span>
        <span class="act">💬 743</span>
      </div>
    </div>`;
  } else {
    screen.innerHTML = `<div class="ph-dy">
      ${statusBar(true)}
      <div class="dy-media">${fitCard(i, 'douyin', 368)}</div>
      <div class="dy-caption">
        <div class="dy-text">
          <h4>@${CONFIG.account}</h4>
          <p>${c.short}｜${c.kicker}</p>
          <div class="hash">#AI #字节扣子 #大厂裁员</div>
        </div>
        <div class="dy-acts">
          <div class="r-ava"></div>
          <div class="r-item"><b>♡</b>12.4w</div>
          <div class="r-item"><b>💬</b>3862</div>
          <div class="r-item"><b>↗</b>分享</div>
        </div>
      </div>
    </div>`;
  }
}

function initPhone() {
  $('#btnPhone').addEventListener('click', () => {
    $('#phoneModal').classList.add('on');
    renderPhone();
  });
  $('#pmClose').addEventListener('click', () => $('#phoneModal').classList.remove('on'));
  $('#phoneModal').addEventListener('click', (e) => {
    if (e.target.id === 'phoneModal') $('#phoneModal').classList.remove('on');
  });
  $('#pmTabs').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-mode]');
    if (!b) return;
    phone.mode = b.dataset.mode;
    $$('#pmTabs button').forEach(x => x.classList.toggle('on', x === b));
    renderPhone();
  });
  $('#pmPrev').addEventListener('click', () => { state.index = (state.index + CARDS.length - 1) % CARDS.length; render(); renderPhone(); });
  $('#pmNext').addEventListener('click', () => { state.index = (state.index + 1) % CARDS.length; render(); renderPhone(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') $('#phoneModal').classList.remove('on');
  });
}

/* ---------------- 主流程 ---------------- */
(function main() {
  const saved = localStorage.getItem('acs_config');
  if (saved) {
    try {
      const cfg = JSON.parse(saved);
      Object.assign(CONFIG, cfg);
      CARDS.forEach(c => { c.sign = CONFIG.handle; });
      state.theme = CONFIG.theme || 'dark';
      state.ratio = CONFIG.ratio || 'xhs';
    } catch (e) { /* 忽略损坏的本地配置 */ }
  }

  // 支持 URL 直达：?ratio=zhihu&card=2&theme=editorial（方便分享与调试）
  const qs = new URLSearchParams(location.search);
  if (qs.get('ratio') && RATIOS[qs.get('ratio')]) state.ratio = qs.get('ratio');
  if (qs.get('theme')) state.theme = qs.get('theme');
  if (qs.get('card') !== null) state.index = Math.min(CARDS.length - 1, Math.max(0, Number(qs.get('card')) || 0));

  // ?bare=1 只渲染卡片本身，用于批量出图/截图
  if (qs.get('bare')) document.body.classList.add('bare');
  const phoneParam = qs.get('phone');

  initRatioSeg();
  initTheme();
  initCopyPanel();
  initAccount();
  initDataPanel();
  initMatrix();
  initTabs();
  initPhone();
  render();

  // ?phone=xhs / ?phone=dy 直接打开手机预览
  if (phoneParam) {
    phone.mode = phoneParam === 'dy' ? 'dy' : 'xhs';
    $$('#pmTabs button').forEach(x => x.classList.toggle('on', x.dataset.mode === phone.mode));
    $('#phoneModal').classList.add('on');
    renderPhone();
  }

  $('#btnPrev').addEventListener('click', () => { state.index = (state.index + CARDS.length - 1) % CARDS.length; render(); });
  $('#btnNext').addEventListener('click', () => { state.index = (state.index + 1) % CARDS.length; render(); });
  $('#btnExportOne').addEventListener('click', async () => {
    const n = await exportCard(state.index);
    toast(`已导出 ${n}.png`);
  });
  $('#btnExportAll').addEventListener('click', async () => {
    const btn = $('#btnExportAll');
    btn.disabled = true;
    const keep = state.index;
    for (let i = 0; i < CARDS.length; i++) {
      $('#exportText').textContent = `导出中 ${i + 1}/${CARDS.length}…`;
      await exportCard(i, true);
      await new Promise(r => setTimeout(r, 320));
    }
    state.index = keep; render();
    btn.disabled = false;
    toast(`全套 ${CARDS.length} 张已导出`);
  });
  $('#btnEdit').addEventListener('click', () => {
    state.editable = !state.editable;
    $('#editDot').style.background = state.editable ? '#34d399' : '#64748b';
    $('#editText').textContent = state.editable ? '文案可编辑' : '已锁定';
    render();
  });
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea, [contenteditable="true"]')) return;
    if (e.key === 'ArrowLeft') { state.index = (state.index + CARDS.length - 1) % CARDS.length; render(); }
    if (e.key === 'ArrowRight') { state.index = (state.index + 1) % CARDS.length; render(); }
  });
})();
