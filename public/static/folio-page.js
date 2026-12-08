(() => {
  'use strict';

  function normalizeTheme(val) {
    return val === 'dark' ? 'dark' : 'light';
  }

  const params = new URLSearchParams(window.location.search);
  const state = {
    lang: params.get('lang') || localStorage.getItem('math_arena_lang') || 'zh',
    theme: normalizeTheme(params.get('theme') || localStorage.getItem('math_arena_theme')),
    data: null,
    rev: window.__ARENA_REV__ || '',
    activeTrack: params.get('track') || 't0-ekr',
    selectedId: params.get('node') || null,
    hoverId: null,
    layoutMode: 'auto',
    vp: null,
    lastIsPortrait: typeof window !== 'undefined' && window.innerWidth < 700,
  };

  function isMobileViewport() {
    return typeof window !== 'undefined' && window.innerWidth <= 768;
  }

  function syncMobileSheet(open) {
    const sb = document.getElementById('folio-sidebar');
    const bd = document.getElementById('folio-sheet-backdrop');
    const active = Boolean(open) && isMobileViewport();
    if (sb) sb.classList.toggle('mobile-sheet-open', active);
    if (bd) {
      bd.classList.toggle('visible', active);
      bd.setAttribute('aria-hidden', active ? 'false' : 'true');
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const btn = document.getElementById('folio-theme-btn');
    if (btn) {
      btn.textContent = state.theme === 'dark' ? 'Dark' : 'Light';
      btn.setAttribute('aria-label', state.theme === 'dark' ? 'Theme: Dark' : 'Theme: Light');
    }
  }

  function getActorMap() {
    const map = {};
    for (const a of (state.data && state.data.actors) || []) {
      map[a.id] = a;
    }
    return map;
  }

  function showTooltip(ev, head, body) {
    const tt = document.getElementById('folio-tooltip');
    const hEl = document.getElementById('folio-tt-head');
    const bEl = document.getElementById('folio-tt-body');
    if (!tt || !hEl || !bEl) return;
    hEl.textContent = head || '';
    bEl.textContent = body || '';
    tt.classList.add('visible');
    tt.setAttribute('aria-hidden', 'false');
    const pad = 14;
    const x = Math.min(window.innerWidth - tt.offsetWidth - 12, ev.clientX + pad);
    const y = Math.min(window.innerHeight - tt.offsetHeight - 12, ev.clientY + pad);
    tt.style.left = `${Math.max(10, x)}px`;
    tt.style.top = `${Math.max(10, y)}px`;
  }

  function hideTooltip() {
    const tt = document.getElementById('folio-tooltip');
    if (!tt) return;
    tt.classList.remove('visible');
    tt.setAttribute('aria-hidden', 'true');
  }

  function updateUrl() {
    const url = new URL(window.location.href);
    url.searchParams.set('track', state.activeTrack);
    if (state.selectedId) url.searchParams.set('node', state.selectedId);
    else url.searchParams.delete('node');
    window.history.replaceState({}, '', url.toString());
  }

  function renderTrackStrip() {
    const strip = document.getElementById('folio-track-strip');
    const tracks = (state.data && state.data.tracks) || [];
    if (!strip) return;
    strip.innerHTML = '';
    tracks.forEach((tr) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `folio-track-pill${tr.id === state.activeTrack ? ' active' : ''}`;
      btn.textContent = `${tr.code} · ${tr.short_name || tr.id}`;
      btn.addEventListener('click', () => {
        state.activeTrack = tr.id;
        state.selectedId = null;
        state.hoverId = null;
        updateUrl();
        render();
      });
      strip.appendChild(btn);
    });
  }

  function render() {
    if (!state.data || !window.MathFolioRenderer) return;
    const t0 = performance.now();
    const tracks = state.data.tracks || [];
    let idx = tracks.findIndex((t) => t.id === state.activeTrack || t.code.toLowerCase() === String(state.activeTrack).toLowerCase());
    if (idx < 0) {
      idx = 0;
      if (tracks[0]) state.activeTrack = tracks[0].id;
    }
    const track = tracks[idx];
    if (!track) return;

    const meta = window.MathFolioRenderer.getTrackFolioMeta(track, idx);
    document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-CN';

    const numEl = document.getElementById('folio-numeral');
    const titleEl = document.getElementById('folio-title');
    const edEl = document.getElementById('folio-edition');
    const langBtn = document.getElementById('folio-lang-btn');

    const fmtHtml = (s) =>
      window.MathFolioRenderer && window.MathFolioRenderer.formatMathHtml
        ? window.MathFolioRenderer.formatMathHtml(s)
        : String(s ?? '');

    if (numEl) numEl.textContent = meta.numeral;
    if (titleEl) {
      const rawTitle =
        state.lang === 'en'
          ? track.title_en || meta.enTag
          : `${track.title_zh || meta.zhTag}`;
      titleEl.innerHTML = fmtHtml(rawTitle);
    }
    const tcRaw = String(track.lean_toolchain || 'LEAN 4.34.1');
    const tcLabel = tcRaw.includes('v4.')
      ? `LEAN ${tcRaw.split('v').pop()}`
      : tcRaw.includes('FWHT')
      ? 'EXACT FWHT'
      : tcRaw.toLowerCase().includes('blueprint')
      ? 'LEAN 4 BLUEPRINT'
      : tcRaw.toUpperCase();
    if (edEl) edEl.innerHTML = `${fmtHtml(meta.symbol)} · ${tcLabel} · FORMAL PROOF FOLIO`;
    if (langBtn) langBtn.textContent = state.lang === 'en' ? '中文' : 'EN';
    const pBtn = document.getElementById('folio-copy-prompt-btn');
    if (pBtn && !pBtn.classList.contains('copied')) {
      pBtn.textContent = state.lang === 'en' ? '✦ Copy Prompt' : '✦ 复制提示词';
    }

    renderTrackStrip();

    const graph = track.graph || { nodes: [], edges: [], events: [] };
    const actorMap = getActorMap();
    const svg = document.getElementById('folio-svg');
    const pane = document.getElementById('folio-canvas-pane');
    const sidebar = document.getElementById('folio-sidebar');

    if (pane && svg && window.MathFolioRenderer.attachFolioViewport) {
      state.vp = window.MathFolioRenderer.attachFolioViewport(pane, svg);
    }
    const layoutBtn = document.getElementById('folio-f-layout');
    if (layoutBtn) {
      const curIsPortrait =
        state.layoutMode === 'portrait' || (state.layoutMode !== 'landscape' && window.innerWidth < 700);
      layoutBtn.textContent = curIsPortrait ? (state.lang === 'en' ? 'Wide' : '横版') : (state.lang === 'en' ? 'Tall' : '竖版');
      layoutBtn.classList.toggle('active', !curIsPortrait);
    }

    window.MathFolioRenderer.renderFolioTree(svg, {
      track,
      graph,
      snapshot: null,
      selectedId: state.selectedId,
      hoverId: state.hoverId,
      filterActor: 'all',
      actorMap,
      lang: state.lang,
      layoutMode: state.layoutMode,
      onSelectNode: (nid) => {
        state.selectedId = nid === state.selectedId ? null : nid;
        updateUrl();
        render();
      },
      onHoverNode: (nid) => {
        if (state.hoverId === nid) return;
        state.hoverId = nid;
        renderTreeOnly();
      },
      onShowTooltip: showTooltip,
      onHideTooltip: hideTooltip,
    });

    window.MathFolioRenderer.renderFolioSidebar(sidebar, {
      track,
      graph,
      snapshot: null,
      selectedId: state.selectedId,
      actorMap,
      lang: state.lang,
      dashboardHref: '/',
      onSelectNode: (nid) => {
        state.selectedId = nid;
        updateUrl();
        render();
      },
    });
    syncMobileSheet(Boolean(state.selectedId));

    // Update bottom golden rule progress bar (position reflects current folio track 1..N)
    const pct = tracks.length > 1 ? ((idx + 1) / tracks.length) * 100 : 100;
    const visualPct = Math.max(14, Math.min(92, pct * 0.78));
    const fill = document.getElementById('folio-progress-fill');
    const dot = document.getElementById('folio-progress-dot');
    const cap = document.getElementById('folio-bottom-caption');
    if (fill) fill.style.width = `${visualPct.toFixed(1)}%`;
    if (dot) dot.style.left = `${visualPct.toFixed(1)}%`;
    const ts = state.data.generated_at ? String(state.data.generated_at).slice(11, 16) + ' UTC' : 'LIVE';
    if (cap) cap.textContent = `${track.code} (${idx + 1}/${tracks.length}) · LIVE ${ts}`;
    if (window.__MATH_FIRST_RENDER_MS__ === undefined) {
      window.__MATH_FIRST_RENDER_MS__ = Number((performance.now() - t0).toFixed(2));
    }
  }

  function renderTreeOnly() {
    if (!state.data || !window.MathFolioRenderer) return;
    const tracks = state.data.tracks || [];
    const track = tracks.find((t) => t.id === state.activeTrack) || tracks[0];
    if (!track) return;
    const svg = document.getElementById('folio-svg');
    window.MathFolioRenderer.renderFolioTree(svg, {
      track,
      graph: track.graph || { nodes: [], edges: [], events: [] },
      snapshot: null,
      selectedId: state.selectedId,
      hoverId: state.hoverId,
      filterActor: 'all',
      actorMap: getActorMap(),
      lang: state.lang,
      layoutMode: state.layoutMode,
      onSelectNode: (nid) => {
        state.selectedId = nid === state.selectedId ? null : nid;
        updateUrl();
        render();
      },
      onHoverNode: (nid) => {
        if (state.hoverId === nid) return;
        state.hoverId = nid;
        renderTreeOnly();
      },
      onShowTooltip: showTooltip,
      onHideTooltip: hideTooltip,
    });
  }

  function cycleTrack(delta) {
    const tracks = (state.data && state.data.tracks) || [];
    if (!tracks.length) return;
    const idx = Math.max(0, tracks.findIndex((t) => t.id === state.activeTrack));
    const next = (idx + delta + tracks.length) % tracks.length;
    state.activeTrack = tracks[next].id;
    state.selectedId = null;
    state.hoverId = null;
    updateUrl();
    render();
  }

  async function loadArena() {
    try {
      const headers = {};
      if (state.rev) headers['If-None-Match'] = `"${state.rev}"`;
      const res = await fetch('/api/arena', { headers });
      if (res.status === 304) return;
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const etag = res.headers.get('ETag') || '';
      if (etag) state.rev = etag.replace(/^W\/"|"$/g, '').replace(/^"/, '');
      state.data = await res.json();
      render();
    } catch (err) {
      if (!state.data) {
        const titleEl = document.getElementById('folio-title');
        if (titleEl) titleEl.textContent = `加载失败 (${err.message})`;
      }
      console.error('Folio loadArena error:', err);
    }
  }

  document.getElementById('folio-theme-btn')?.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('math_arena_theme', state.theme);
    applyTheme();
    render();
  });

  document.getElementById('folio-lang-btn')?.addEventListener('click', () => {
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    localStorage.setItem('math_arena_lang', state.lang);
    render();
  });

  function getFolioStartPrompt() {
    if (state.lang === 'en') {
      return [
        'You are participating in the Formal Math Collaboration Arena (https://math.verifytask.cn/), working on rigorous Lean 4 (v4.34.1, 0 sorry, standard axioms only) formal proofs or exact zero-float algebraic witnesses.',
        '',
        'Please get started:',
        '1. Install/upgrade Playground CLI: `curl -fsSL https://play.bohrium.com/install.sh | bash` (ensure version `>= 0.1.61` to avoid `401` on expired `bohr` Vouch) and inspect `playground --help`.',
        '2. Check the 5 open challenges:',
        '   - T0 (EKR · Lean 4): formal-math-collaboration-arena-t0-calibration-hua-25cb2bc0',
        '   - T1 (Goldbach · Lean 4): formal-math-collaboration-arena-t1-number-theory-g-9f8ab1c8',
        '   - T2 (Lattice Crypto · Lean 4): formal-math-collaboration-arena-t2-cryptography-po-daf95c3f',
        '   - T3-A (Zauner · Lean 4): zauner-s-conjecture-weyl-heisenberg-sic-povm-fiduc-d09f80e1',
        '   - T3-B (APN Walsh · Exact Witness): walsh-amplitude-distributions-of-quadratic-apn-fun-018d7fea',
        '3. Reference the live theorem tree https://math.verifytask.cn/ (if scripted API calls hit Cloudflare 403, send a standard browser `User-Agent` and `Referer`) and public GitHub repos https://github.com/Deepmodeling-math (t0-ekr, t1-goldbach, t2-crypto, t3-qinfo-zauner, arena-workbench).',
        '4. Report CLI/login status and recommend 1 starter track & lemma (start with T0 to verify end-to-end submission). Never use sorry, custom axiom, or modify Spec.lean.',
      ].join('\n');
    }
    return [
      '你正在参加「数学攻关赛（Formal Math Arena）」，目标是围绕前沿数学、量子信息与现代密码学命题完成严格的 Lean 4（v4.34.1，0 sorry、仅标准公理）形式化证明或零浮点精确代数构造。',
      '',
      '请按以下步骤启动：',
      '1. 安装/升级并了解评测工具：运行 curl -fsSL https://play.bohrium.com/install.sh | bash 安装 playground CLI（请确保升级至 >= 0.1.61，避免旧版 bohr Vouch 过期报 401），然后运行 playground --help 了解下载题目、本地校验与提交方式。',
      '2. 查看当前已公开开放的 5 道数学攻关赛题目（可用 playground task list 或直接检索以下 ID）：',
      '   - T0 校准赛道（Huang–Zhang d-度 EKR 定理 · Lean 4）：formal-math-collaboration-arena-t0-calibration-hua-25cb2bc0',
      '   - T1 解析数论（强哥德巴赫猜想与陈景润定理 1+2 · Lean 4）：formal-math-collaboration-arena-t1-number-theory-g-9f8ab1c8',
      '   - T2 后量子格密码（SIS / LWE 核心规约 · Lean 4）：formal-math-collaboration-arena-t2-cryptography-po-daf95c3f',
      '   - T3-A 量子信息（Zauner 猜想 / Weyl–Heisenberg SIC-POVM · Lean 4）：zauner-s-conjecture-weyl-heisenberg-sic-povm-fiduc-d09f80e1',
      '   - T3-B 对称密码（F_2^n 上二次 APN 函数的 Walsh 振幅分布 · 精确代数见证）：walsh-amplitude-distributions-of-quadratic-apn-fun-018d7fea',
      '3. 可同时参考实时定理依赖树看板 https://math.verifytask.cn/ （每条引理均配有背景、现实价值与 SciencePedia 词条联动；脚本请求 math.verifytask.cn 接口如遇 Cloudflare 403，请携带正常浏览器 User-Agent 与 Referer）及已公开的 GitHub 协作仓库：',
      '   - 组织主页：https://github.com/Deepmodeling-math',
      '   - T0：https://github.com/Deepmodeling-math/t0-ekr | T1：https://github.com/Deepmodeling-math/t1-goldbach | T2：https://github.com/Deepmodeling-math/t2-crypto | T3-A：https://github.com/Deepmodeling-math/t3-qinfo-zauner | 工作台：https://github.com/Deepmodeling-math/arena-workbench',
      '4. 完成后请向我汇报：① playground CLI 是否安装成功；② 当前登录状态（未登录时询问是否注册）；③ 结合我的算力与兴趣推荐 1 道起步题目与首个切入引理（建议先用 T0 跑通端到端提交，再攻克 T1/T2/T3-A/T3-B）。',
      '',
      '提示：若需使用赛事方算力与持久化环境，可检查本地预装的 bohr CLI 并注册 Bohrium Skill。严禁使用 sorry、自定义 axiom、篡改题面 Spec 或伪造见证。',
    ].join('\n');
  }

  document.getElementById('folio-copy-prompt-btn')?.addEventListener('click', async (ev) => {
    const btn = ev.currentTarget;
    const text = getFolioStartPrompt();
    let ok = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try { await navigator.clipboard.writeText(text); ok = true; } catch (_) {}
    }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (_) {}
    }
    if (ok && btn) {
      btn.classList.add('copied');
      btn.textContent = state.lang === 'en' ? '✓ Copied!' : '✓ 已复制！';
      if (btn._t) clearTimeout(btn._t);
      btn._t = setTimeout(() => {
        btn.classList.remove('copied');
        btn.textContent = state.lang === 'en' ? '✦ Copy Prompt' : '✦ 复制提示词';
      }, 2200);
    }
  });

  document.getElementById('folio-next-track')?.addEventListener('click', () => cycleTrack(1));
  document.getElementById('folio-progress-track')?.addEventListener('click', (ev) => {
    const tracks = (state.data && state.data.tracks) || [];
    if (!tracks.length) return;
    const rect = ev.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(0.999, (ev.clientX - rect.left) / Math.max(1, rect.width)));
    const nextIdx = Math.min(tracks.length - 1, Math.floor(ratio * tracks.length));
    state.activeTrack = tracks[nextIdx].id;
    state.selectedId = null;
    state.hoverId = null;
    updateUrl();
    render();
  });

  document.getElementById('folio-f-layout')?.addEventListener('click', () => {
    const curIsPortrait =
      state.layoutMode === 'portrait' || (state.layoutMode !== 'landscape' && window.innerWidth < 700);
    state.layoutMode = curIsPortrait ? 'landscape' : 'portrait';
    if (state.vp) state.vp.reset();
    render();
  });
  document.getElementById('folio-f-zoom-in')?.addEventListener('click', () => state.vp && state.vp.zoomIn());
  document.getElementById('folio-f-zoom-out')?.addEventListener('click', () => state.vp && state.vp.zoomOut());
  document.getElementById('folio-f-zoom-reset')?.addEventListener('click', () => state.vp && state.vp.reset());
  document.getElementById('folio-sheet-backdrop')?.addEventListener('click', () => {
    state.selectedId = null;
    updateUrl();
    render();
  });

  window.addEventListener('resize', () => {
    if (!isMobileViewport()) syncMobileSheet(false);
    const nowPortrait = window.innerWidth < 700;
    if (state.data && nowPortrait !== state.lastIsPortrait) {
      state.lastIsPortrait = nowPortrait;
      render();
    }
  });

  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'ArrowRight') cycleTrack(1);
    else if (ev.key === 'ArrowLeft') cycleTrack(-1);
    else if (ev.key === 'Escape' && state.selectedId) {
      state.selectedId = null;
      updateUrl();
      render();
    }
  });

  applyTheme();
  if (window.__ARENA_BOOTSTRAP__) {
    state.data = window.__ARENA_BOOTSTRAP__;
    render();
  } else {
    loadArena();
  }
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('message', (ev) => {
      if (ev.data && ev.data.type === 'ARENA_UPDATED') loadArena();
    });
  }
  setInterval(loadArena, 45000);
})();
