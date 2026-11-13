/* =========================================================
 * 半山有间铺 · 卡片渲染内核
 * 编辑器（index.html）和预览页（preview.html）共用这一份，避免两套模板走样
 * 用法：CardRender.build(卡片序号, { ratio, theme, editable, edits })
 * ========================================================= */

window.CardRender = (function () {

  /* 可编辑节点：渲染时写入 data-edit，重渲染时回填用户改动 */
  function E(ctx, path, tag, cls, html) {
    const saved = ctx.edits ? ctx.edits[path] : undefined;
    const body = saved !== undefined ? saved : html;
    if (!ctx.editable) return `<${tag} class="${cls}">${body}</${tag}>`;
    return `<${tag} class="${cls}" data-edit="${path}" contenteditable="true" spellcheck="false">${body}</${tag}>`;
  }

  function sectionsHTML(ctx, card, ci) {
    return card.sections.map((sec, si) => {
      const p = `${ci}.sections.${si}`;
      if (sec.type === 'contrast') {
        const past = sec.past ? `
          <div class="ct-col ct-past">
            <div class="ct-meta">
              <span class="ct-dot past-dot">●</span>
              ${E(ctx, `${p}.past.tag`, 'span', 'ct-tag', sec.past.tag)}
            </div>
            ${E(ctx, `${p}.past.title`, 'div', 'ct-title', sec.past.title)}
            ${E(ctx, `${p}.past.desc`, 'div', 'ct-desc', sec.past.desc)}
          </div>` : '';
        const divider = (sec.past && sec.now) ? `
          <div class="ct-divider">
            <span class="ct-divider-line"></span>
            <span class="ct-divider-badge">${sec.divider || sec.turning || '⚡ 今日焦点'}</span>
            <span class="ct-divider-line"></span>
          </div>` : '';
        const now = sec.now ? `
          <div class="ct-col ct-now">
            <div class="ct-meta">
              <span class="ct-dot now-dot">●</span>
              ${E(ctx, `${p}.now.tag`, 'span', 'ct-tag', sec.now.tag)}
            </div>
            ${E(ctx, `${p}.now.title`, 'div', 'ct-title', sec.now.title)}
            ${E(ctx, `${p}.now.desc`, 'div', 'ct-desc', sec.now.desc)}
          </div>` : '';
        return `<div class="sec-contrast">${past}${divider}${now}</div>`;
      }
      if (sec.type === 'grid') {
        const items = sec.items.map((it, ii) => `
          <div class="g-item">
            ${E(ctx, `${p}.items.${ii}.label`, 'div', 'g-label', it.label)}
            ${E(ctx, `${p}.items.${ii}.value`, 'div', 'g-value', it.value)}
            ${E(ctx, `${p}.items.${ii}.note`, 'div', 'g-note', it.note)}
          </div>`).join('');
        return `<div class="sec-grid">${items}</div>`;
      }
      if (sec.type === 'list') {
        const items = sec.items.map((it, ii) => `
          <div class="l-item">
            <div class="l-head">
              ${E(ctx, `${p}.items.${ii}.name`, 'span', 'l-name', it.name)}
              ${it.tag ? E(ctx, `${p}.items.${ii}.tag`, 'span', 'l-tag', it.tag) : ''}
            </div>
            ${it.text ? E(ctx, `${p}.items.${ii}.text`, 'div', 'l-text', it.text) : ''}
          </div>`).join('');
        return `<div class="sec-list">${items}</div>`;
      }
      if (sec.type === 'callouts') {
        const items = sec.items.map((it, ii) => {
          const pItem = `${p}.items.${ii}`;
          return `
            <div class="co-item">
              <div class="co-num">${it.num || `0${ii + 1}`}</div>
              <div class="co-content">
                <div class="co-title">${E(ctx, `${pItem}.title`, 'div', '', it.title)}</div>
                <div class="co-text">${E(ctx, `${pItem}.text`, 'div', '', it.text)}</div>
              </div>
            </div>`;
        }).join('');
        return `<div class="sec-callouts">${items}</div>`;
      }
      if (sec.type === 'steps') {
        const items = sec.items.map((it, ii) => {
          const pItem = `${p}.items.${ii}`;
          return `
            <div class="st-item">
              <div class="st-rail">
                <span class="st-node">${ii + 1}</span>
                ${ii < sec.items.length - 1 ? '<span class="st-track"></span>' : ''}
              </div>
              <div class="st-body">
                <div class="st-header">
                  ${E(ctx, `${pItem}.stage`, 'span', 'st-stage', it.stage || `阶段 0${ii + 1}`)}
                  ${E(ctx, `${pItem}.title`, 'div', 'st-title', it.title)}
                </div>
                ${E(ctx, `${pItem}.desc`, 'div', 'st-desc', it.desc)}
              </div>
            </div>`;
        }).join('');
        return `<div class="sec-steps">${items}</div>`;
      }
      if (sec.type === 'paths') {
        const items = sec.items.map((it, ii) => {
          const pItem = `${p}.items.${ii}`;
          return `
            <div class="pa-row">
              <div class="pa-line">
                <span class="pa-track">${E(ctx, `${pItem}.track`, 'span', '', it.track)}</span>
                <span class="pa-arrow">➔</span>
                <span class="pa-target">${E(ctx, `${pItem}.target`, 'span', '', it.target)}</span>
              </div>
              <div class="pa-desc">${E(ctx, `${pItem}.desc`, 'div', '', it.desc)}</div>
            </div>`;
        }).join('');
        return `<div class="sec-paths">${items}</div>`;
      }
      if (sec.type === 'roster') {
        const items = sec.items.map((it, ii) => {
          const pItem = `${p}.items.${ii}`;
          const status = it.status || 'default';
          return `
            <div class="ro-row ro-status-${status}">
              <div class="ro-main">
                <div class="ro-corp">
                  <span class="ro-company">${E(ctx, `${pItem}.company`, 'span', '', it.company)}</span>
                  <span class="ro-name">${E(ctx, `${pItem}.name`, 'span', '', it.name)}</span>
                </div>
                <div class="ro-chip ro-chip-${status}">
                  <span class="ro-dot"></span>
                  <span class="ro-status-label">${E(ctx, `${pItem}.badge`, 'span', '', it.badge)}</span>
                </div>
              </div>
              <div class="ro-desc">${E(ctx, `${pItem}.desc`, 'div', '', it.desc)}</div>
            </div>`;
        }).join('');
        const verdict = sec.summary ? `
          <div class="ro-verdict">
            <div class="ro-verdict-head">
              <span class="ro-verdict-icon">⚡</span>
              <span class="ro-verdict-tag">${sec.summaryTag || '行业定局'}</span>
            </div>
            <div class="ro-verdict-text">${E(ctx, `${p}.summary`, 'div', '', sec.summary)}</div>
          </div>` : '';
        return `<div class="sec-roster"><div class="ro-ledger">${items}</div>${verdict}</div>`;
      }
      if (sec.type === 'rows') {
        const rows = sec.items.map((it, ii) => `
          <div class="r-row">
            ${E(ctx, `${p}.items.${ii}.k`, 'span', 'k', it.k)}
            ${E(ctx, `${p}.items.${ii}.v`, 'span', 'v', it.v)}
          </div>`).join('');
        return `<div class="sec-rows">
          ${E(ctx, `${p}.title`, 'div', 'sec-title', sec.title || '')}
          ${rows}
        </div>`;
      }
      if (sec.type === 'quote') {
        return `<div class="c-quote"><span class="cq-mark">“</span><div class="cq-text">${E(ctx, `${p}.text`, 'span', '', sec.text)}</div></div>`;
      }
      if (sec.type === 'clean_list') {
        const items = sec.items.map((it, ii) => {
          const pItem = `${p}.items.${ii}`;
          return `
            <div class="cl-item">
              <div class="cl-num">${it.num || `0${ii + 1}`}</div>
              <div class="cl-content">
                <div class="cl-title">${E(ctx, `${pItem}.title`, 'div', '', it.title)}</div>
                <div class="cl-desc">${E(ctx, `${pItem}.desc`, 'div', '', it.desc)}</div>
                ${it.source ? `<div class="cl-source">${E(ctx, `${pItem}.source`, 'div', '', it.source)}</div>` : ''}
              </div>
            </div>`;
        }).join('');
        return `<div class="clean-list">${items}</div>`;
      }
      if (sec.type === 'compact_list') {
        const items = sec.items.map((it, ii) => {
          const pItem = `${p}.items.${ii}`;
          return `
            <div class="cl-compact-item">
              ${it.tag ? `<span class="cl-compact-tag">${E(ctx, `${pItem}.tag`, 'span', '', it.tag)}</span>` : ''}
              <span class="cl-compact-name">${E(ctx, `${pItem}.name`, 'span', '', it.name)}</span>
              <span class="cl-compact-desc">${E(ctx, `${pItem}.desc`, 'span', '', it.desc)}</span>
            </div>`;
        }).join('');
        return `<div class="cl-compact-list">${items}</div>`;
      }
      if (sec.type === 'overview_list') {
        const items = sec.items.map((it, ii) => {
          const pItem = `${p}.items.${ii}`;
          return `
            <div class="ov-item">
              <div class="ov-num">${it.num || `0${ii + 1}`}</div>
              <div class="ov-content">
                <div class="ov-title">${E(ctx, `${pItem}.title`, 'div', '', it.title)}</div>
                <div class="ov-desc">${E(ctx, `${pItem}.desc`, 'div', '', it.desc)}</div>
              </div>
            </div>`;
        }).join('');
        return `<div class="sec-overview-list">${items}</div>`;
      }
      if (sec.type === 'item_detail') {
        const points = (sec.points || []).map((pt, pi) => {
          const pPt = `${p}.points.${pi}`;
          return `
            <div class="id-point">
              <span class="id-point-tag">● ${E(ctx, `${pPt}.tag`, 'span', '', pt.tag)}</span>
              <span class="id-point-text">${E(ctx, `${pPt}.text`, 'span', '', pt.text)}</span>
            </div>`;
        }).join('');

        const takeaway = sec.takeaway ? `
          <div class="id-takeaway">
            <span class="id-takeaway-label">⚡ 核心价值与启示</span>
            <div class="id-takeaway-text">${E(ctx, `${p}.takeaway`, 'div', '', sec.takeaway)}</div>
          </div>` : '';

        const source = sec.source ? `
          <div class="id-source">🔗 信源直达：${E(ctx, `${p}.source`, 'span', '', sec.source)}</div>` : '';

        return `
          <div class="sec-item-detail">
            <div class="id-head">
              ${sec.seq ? `<span class="id-seq">${E(ctx, `${p}.seq`, 'span', '', sec.seq)}</span>` : ''}
              <div class="id-title">${E(ctx, `${p}.title`, 'h2', '', sec.title)}</div>
            </div>
            <div class="id-points">${points}</div>
            ${takeaway}
            ${source}
          </div>`;
      }
      return '';
    }).join('');
  }

  function build(ci, opt) {
    const o = opt || {};
    const card = CARDS[ci];
    const r = RATIOS[o.ratio || 'xhs'];
    const ctx = { editable: !!o.editable, edits: o.edits || {} };
    const u = (r.w / r.unit).toFixed(4);
    const style = `--u:${u};width:${r.w}px;height:${r.h}px`;
    const theme = `theme-${o.theme || 'editorial'}`;

    const foot = `
      <div class="c-foot">
        ${E(ctx, `${ci}.footer`, 'span', 'f', card.footer || '半山有间铺 · 每日全球高穿透力技术精选')}
        <span class="sign">${CONFIG.handle}</span>
      </div>`;

    /* 纯粹快报清单模式（上下都不要，纯内容） */
    if (card.simpleList) {
      return `<div class="card lay-portrait ${theme} grid-pattern clean-brief-card pure-content" style="${style}">
        <div class="c-body fill">${sectionsHTML(ctx, card, ci)}</div>
      </div>`;
    }

    const titleHTML = card.title ? `
      ${E(ctx, `${ci}.title.l1`, 'span', '', card.title.l1 || '')}
      ${card.title.hl ? E(ctx, `${ci}.title.hl`, 'em', '', card.title.hl) : ''}
      ${card.title.l2 ? E(ctx, `${ci}.title.l2`, 'span', '', card.title.l2 || '') : ''}` : '';

    const head = `
      <div class="c-head">
        ${card.badge ? E(ctx, `${ci}.badge`, 'span', 'c-badge', card.badge) : ''}
        ${E(ctx, `${ci}.no`, 'span', 'c-no', `NO.${card.no} / ${String(CARDS.length).padStart(2, '0')}`)}
      </div>`;

    if (r.layout === 'portrait') {
      const isCover = ci === 0 || card.isCover;
      const coverCls = isCover ? ' card-cover' : '';
      return `<div class="card lay-portrait ${theme} grid-pattern${card.sections.length >= 3 ? ' dense' : ''}${coverCls}" style="${style}">
        ${head}
        ${card.kicker ? E(ctx, `${ci}.kicker`, 'div', 'c-kicker', card.kicker) : ''}
        ${card.title ? `<h2 class="c-title">${titleHTML}</h2>` : ''}
        <div class="c-body${card.sections.length === 1 ? ' fill' : (card.sections.length >= 3 ? ' dense' : '')}">${sectionsHTML(ctx, card, ci)}</div>
        ${foot}
      </div>`;
    }

    if (r.layout === 'poster') {
      const rows = (card.points || []).map((pt) => `
        <div class="pr-row"><span class="k">${pt.k}</span><span class="v">${pt.v}</span></div>`).join('');
      return `<div class="card lay-poster ${theme} grid-pattern" style="${style}">
        ${head}
        ${E(ctx, `${ci}.kicker`, 'div', 'c-kicker', card.kicker)}
        <h2 class="c-title">${titleHTML}</h2>
        <div class="c-body fill"><div class="poster-rows">${rows}</div></div>
        ${foot}
      </div>`;
    }

    if (r.layout === 'square') {
      const pts = (card.points || []).map((pt) => `
        <div class="sq-item">
          <div class="sq-l">${pt.k}</div>
          <div class="sq-v">${pt.v}</div>
        </div>`).join('');
      return `<div class="card lay-square ${theme} grid-pattern" style="${style}">
        ${head}
        <div style="position:relative;z-index:1">
          ${E(ctx, `${ci}.kicker`, 'div', 'c-kicker', card.kicker)}
          <h2 class="c-title">${titleHTML}</h2>
        </div>
        <div class="c-body"><div class="sq-grid">${pts}</div></div>
        ${foot}
      </div>`;
    }

    const pts = (card.points || []).map((pt) => `
      <div class="wp"><span class="k">${pt.k}</span><span class="v">${pt.v}</span></div>`).join('');
    return `<div class="card lay-wide ${theme} grid-pattern" style="${style}">
      <div class="w-left">
        ${head}
        <div class="w-mid">
          ${E(ctx, `${ci}.kicker`, 'div', 'c-kicker', card.kicker)}
          <h2 class="c-title">${titleHTML}</h2>
        </div>
        ${foot}
      </div>
      <div class="w-right">${pts}</div>
    </div>`;
  }

  return { build };
})();
