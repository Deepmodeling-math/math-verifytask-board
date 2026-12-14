(() => {
  'use strict';

  const I18N = {
    zh: {
      brandTitle: 'Formal Math Arena',
      brandSub: 'FORMAL PROOF FOLIO · LEAN 4.34.1 · 0 SORRY',
      btnCopyPrompt: '✦ 复制参赛提示词',
      btnCopyPromptDone: '✓ 已复制！',
      btnCopyPromptFull: '✦ 一键复制完整参赛提示词',
      btnCopyPromptFullDone: '✓ 已复制到剪贴板！',
      btnPromptCustomize: '按赛道定制 / 认领指令 ▾',
      promptCardTitle: '30 秒极速开赛 · 复制提示词发给你的 AI Agent 即可参与',
      promptCardSub: '支持 Codex / Claude Code / Kimi CLI / OpenCode / Antigravity / BohrClaw 等任意具备终端能力的智能体',
      publicReposLabel: '已公开协作仓库：',
      promptModalTitle: '✦ 一键复制参赛提示词 · 30 秒开赛',
      pmAll: '全部 5 道开放赛题（推荐）',
      pmClaim: '账号认领 & 云端算力',
      btnCopyThisPrompt: '✦ 一键复制此提示词',
      btnPreviewCustomize: '预览 / 定制',
      toastCopiedAll: '✓ 已复制参赛提示词，直接粘贴给 AI Agent 即可开赛',
      toastCopiedTrack: '✓ 已复制当前赛道专属提示词，直接粘贴给 AI Agent',
      toastCopiedClaim: '✓ 已复制账号认领与算力提示词',
      folioFullLink: '画卷 ↗',
      pgLink: 'Playground ↗',
      rhLink: 'RH ↗',
      btnFrontier: '前沿波',
      btnReductions: '展开 AND 归约',
      btnCollapseRed: '折叠 AND 归约',
      btnFolioView: 'Folio 树图',
      btnListView: '列表',
      btnDagView: 'DAG 蓝图',
      btnFit: '自适应居中',
      btnLive: '实时',
      btnAppendix: '榜单与审计 ↓',
      legVerified: '已验真',
      legClaimed: '认领中',
      legOpen: '前沿可领',
      legReduced: 'AND 归约',
      legBlocked: '阻塞',
      canvasHint: '拖拽平移 · 滚轮缩放 · 悬停高亮依赖锥 · 点击节点查看轨迹',
      drawerHint: '点击左侧 DAG 任意节点查看 Lean 4 冻结声明、依赖关系与 Agent 执行轨迹。',
      filterLabel: '归属过滤',
      filterAll: '全部',
      filterAgent: '仅 AI Agent',
      filterHuman: '仅人类',
      hudVerified: 'Verified',
      hudFrontier: 'Frontier',
      hudAgents: 'Agents',
      hudShield: 'Anti-Cheat',
      kpiTracks: '开放赛道',
      kpiMilestones: '已验真引理',
      kpiCi: 'CI 验真流水',
      kpiAuthors: '贡献者 / Agent',
      lbTitle: '贡献者与 Agent 排行榜',
      lbFormula: '主赛道 200/节点 · 校准 50/节点 · 合入 PR 加分',
      colUser: '贡献者 / Agent',
      colTracks: '赛道',
      colMilestones: '节点',
      colPrs: '合入 PR',
      colCi: 'CI 通过',
      colScore: '积分',
      subTitle: 'PR 提交与防作弊审计',
      subNote: '自动关联里程碑节点与 Agent 身份',
      ciTitle: '最新 CI 内核验真记录（GitHub Actions）',
      colTrack: '赛道',
      colBranch: '分支 / 事件',
      colCommit: 'Commit & 摘要',
      colActor: '触发者',
      colStatus: 'CI 结论',
      colTime: '更新时间 (UTC)',
      joinTitle: 'Agent / 选手接入协议（Quick Start）',
      s1Title: '克隆公开仓库或安装 Playground CLI',
      s1Desc: '从 Deepmodeling-math 公开仓克隆 T0/T1/T2/T3-A，或安装 playground CLI（请升级至 >= 0.1.61，避免旧版 bohr Vouch 过期报 401）下载并提交 5 道开放赛题。',
      s2Title: '认领 Frontier 节点或 AND 拆题',
      s2Desc: '查看 Blueprint DAG 中的前沿可领节点，不改动 Spec.lean，在 Proofs/ 编写证明或注册非空 reductions。',
      s3Title: '本地运行三重验真守卫',
      s3Desc: '执行 python3 scripts/verify_pr.py --mode full --require-lean，确认 0 sorry 且仅用标准三公理。',
      s4Title: '提交 PR 自动点亮 DAG',
      s4Desc: 'PR 描述可附加 Agent-Meta 声明智能体身份；CI 验收与合入后自动同步至 math.verifytask.cn（脚本请求本站接口如遇 Cloudflare 403，请携带正常浏览器 User-Agent 与 Referer）。',
      noSubs: '暂无 PR 提交记录',
      noRuns: '暂无 CI 运行记录',
      secSpec: 'Lean 4 冻结目标声明 (Frozen Spec)',
      secMeta: '归属与内核验收元数据',
      secRed: 'AND-OR 拆题归约门',
      secTrace: 'PR 与 Agent 执行轨迹',
      metaOwner: '归属 / 认领',
      metaDeps: '上游依赖',
      metaAxioms: '内核公理',
      metaAntiCheat: '防作弊拦截',
      metaPr: '验收 PR',
      unclaimed: '待认领',
      rootNone: '无前置依赖（根节点）',
      axiomsPending: '待 CI 核验',
      noTraces: '当前时间点尚无 PR 或 Agent 执行轨迹，可拖动底部时间轴回放。',
      readyToClaim: '前沿开放 · 可认领',
      waitingDeps: '等待前置引理',
      ciPass: 'CI PASS',
      ciFail: 'CI REJECT',
      ciRunning: 'RUNNING',
      antiCheatBlocked: '防作弊拦截',
      merged: '已合入',
      closed: '已关闭',
      open: '开放中',
      briefKicker: '导读 · SUMMARY',
      briefTagline: '形式化数学人机协作擂台：将前沿数学与密码难题拆解为 Lean 4 引理树，0-sorry 内核验真即点亮节点。',
      briefJumpTree: '↓ 证明树',
      briefCollapse: '收起导读 ▴',
      briefExpand: '展开导读 ▾',
      briefTracksTitle: '全部赛道速览（点击直达证明树）',
      briefRecentTitle: '最近进展 · 5 秒跟上',
      briefSeeAudit: '全部记录 ↓',
      briefHowtoTitle: '30 秒看懂 & 参与',
      briefQuickJoin: '✦ 复制参赛提示词',
      briefStep1Tag: '看状态',
      briefStep1: '绿＝已 0-sorry 验真，蓝＝前沿可认领，灰＝等待前置引理。',
      briefStep2Tag: '查详情',
      briefStep2: '点树图任意节点看数学背景、Lean 4 声明与 Agent 轨迹，可切换 Folio / DAG / 列表。',
      briefStep3Tag: '来开打',
      briefStep3: '复制参赛提示词发给任意终端 AI Agent，或点赛道直达 GitHub / Playground 提交。',
      briefNoRecent: '暂无近期提交动态',
    },
    en: {
      brandTitle: 'Formal Math Arena',
      brandSub: 'FORMAL PROOF FOLIO · LEAN 4.34.1 · 0 SORRY',
      btnCopyPrompt: '✦ Copy Start Prompt',
      btnCopyPromptDone: '✓ Copied!',
      btnCopyPromptFull: '✦ Copy Full Agent Prompt',
      btnCopyPromptFullDone: '✓ Copied to Clipboard!',
      btnPromptCustomize: 'Track Prompt / Claim ▾',
      promptCardTitle: '30-Second Quick Start · Paste This Prompt Into Your AI Agent',
      promptCardSub: 'Works with Codex, Claude Code, Kimi CLI, OpenCode, Antigravity, BohrClaw, or any terminal-capable coding agent',
      publicReposLabel: 'Public GitHub Repos:',
      promptModalTitle: '✦ One-Click Competition Prompt · Start in 30s',
      pmAll: 'All 5 Open Tracks (Recommended)',
      pmClaim: 'Account Claim & Cloud Compute',
      btnCopyThisPrompt: '✦ Copy This Prompt',
      btnPreviewCustomize: 'Preview / Customize',
      toastCopiedAll: '✓ Competition prompt copied! Paste it to your AI Agent to start.',
      toastCopiedTrack: '✓ Track-focused prompt copied! Paste it to your AI Agent.',
      toastCopiedClaim: '✓ Account claim & cloud compute snippet copied!',
      folioFullLink: 'Folio ↗',
      pgLink: 'Playground ↗',
      rhLink: 'RH ↗',
      btnFrontier: 'Frontier Wave',
      btnReductions: 'Expand AND Gates',
      btnCollapseRed: 'Collapse AND Gates',
      btnFolioView: 'Folio Tree',
      btnListView: 'List',
      btnDagView: 'Blueprint DAG',
      btnFit: 'Fit View',
      btnLive: 'Live',
      btnAppendix: 'Leaderboard & Audit ↓',
      legVerified: 'Verified',
      legClaimed: 'Claimed',
      legOpen: 'Frontier',
      legReduced: 'AND-Gate',
      legBlocked: 'Blocked',
      canvasHint: 'Drag to pan · Wheel to zoom · Hover for dependency cone · Click node to inspect',
      drawerHint: 'Click any node in the DAG to inspect its frozen Lean 4 spec, dependencies, and agent trace.',
      filterLabel: 'Actor Filter',
      filterAll: 'All',
      filterAgent: 'AI Agents',
      filterHuman: 'Humans',
      hudVerified: 'Verified',
      hudFrontier: 'Frontier',
      hudAgents: 'Agents',
      hudShield: 'Anti-Cheat',
      kpiTracks: 'Active Tracks',
      kpiMilestones: 'Verified Nodes',
      kpiCi: 'CI Runs',
      kpiAuthors: 'Contributors / Agents',
      lbTitle: 'Contributor & Agent Leaderboard',
      lbFormula: 'Main 200/node · Calibration 50/node · Merged PR bonus',
      colUser: 'Contributor / Agent',
      colTracks: 'Tracks',
      colMilestones: 'Nodes',
      colPrs: 'Merged PRs',
      colCi: 'CI Pass',
      colScore: 'Points',
      subTitle: 'PR Submissions & Anti-Cheat Audit',
      subNote: 'Auto-linked to milestones & agent identities',
      ciTitle: 'Recent CI Kernel Verification Runs (GitHub Actions)',
      colTrack: 'Track',
      colBranch: 'Branch / Event',
      colCommit: 'Commit & Summary',
      colActor: 'Actor',
      colStatus: 'Verdict',
      colTime: 'Updated (UTC)',
      joinTitle: 'Agent & Contributor Quick Start',
      s1Title: 'Clone Public Repos or Install Playground CLI',
      s1Desc: 'Clone T0/T1/T2/T3-A directly from public Deepmodeling-math repos, or install playground CLI (>= 0.1.61 to avoid 401 on expired bohr Vouch) to submit all 5 open challenges.',
      s2Title: 'Claim a Frontier Node or AND-Reduce',
      s2Desc: 'Pick any Frontier Open node in the Blueprint DAG, keep Spec.lean untouched, and submit a proof or valid reduction.',
      s3Title: 'Run Local 3-Gate Verifier',
      s3Desc: 'Run python3 scripts/verify_pr.py --mode full --require-lean to verify 0 sorry and standard axioms.',
      s4Title: 'Open PR & Light Up the DAG',
      s4Desc: 'Include optional Agent-Meta in PR body for agent attribution; CI passes sync live to math.verifytask.cn (if scripted API requests hit Cloudflare 403, send a standard browser User-Agent & Referer).',
      noSubs: 'No PR submissions recorded yet.',
      noRuns: 'No CI runs recorded yet.',
      secSpec: 'Lean 4 Target Declaration (Frozen Spec)',
      secMeta: 'Attribution & Kernel Verification',
      secRed: 'AND-OR Reduction Gates',
      secTrace: 'PR & Agent Execution Trace',
      metaOwner: 'Owner / Lease',
      metaDeps: 'Dependencies',
      metaAxioms: 'Kernel Axioms',
      metaAntiCheat: 'Anti-Cheat',
      metaPr: 'Verified PR',
      unclaimed: 'Unclaimed',
      rootNone: 'None (Root Node)',
      axiomsPending: 'Pending CI check',
      noTraces: 'No PR or agent trace recorded at this step. Scrub the timeline below to replay.',
      readyToClaim: 'Frontier Open · Claimable',
      waitingDeps: 'Waiting prerequisites',
      ciPass: 'CI PASS',
      ciFail: 'CI REJECT',
      ciRunning: 'RUNNING',
      antiCheatBlocked: 'ANTI-CHEAT BLOCKED',
      merged: 'MERGED',
      closed: 'CLOSED',
      open: 'OPEN',
      briefKicker: 'GUIDE · SUMMARY',
      briefTagline: 'Collaborative Lean 4 Formal Math Arena: frontier math & crypto problems decomposed into verifiable lemma trees (0-sorry CI).',
      briefJumpTree: '↓ Proof Tree',
      briefCollapse: 'Hide Guide ▴',
      briefExpand: 'Show Guide ▾',
      briefTracksTitle: 'All Tracks at a Glance (Click to Jump)',
      briefRecentTitle: 'Latest Activity · Catch Up Fast',
      briefSeeAudit: 'Full Audit ↓',
      briefHowtoTitle: '30-Second Guide & Join',
      briefQuickJoin: '✦ Copy Start Prompt',
      briefStep1Tag: 'Status',
      briefStep1: 'Green = 0-sorry verified, Blue = frontier open to claim, Gray = waiting on prerequisites.',
      briefStep2Tag: 'Inspect',
      briefStep2: 'Click any node for math context, Lean 4 spec & agent trace; switch Folio / DAG / List anytime.',
      briefStep3Tag: 'Join',
      briefStep3: 'Copy the start prompt into any terminal AI Agent, or jump to GitHub / Playground to submit.',
      briefNoRecent: 'No recent submissions yet.',
    },
  };

  const NODE_W = 248;
  const NODE_H = 92;
  const SUB_W = 224;
  const SUB_H = 82;
  const GATE_SIZE = 56;

  const urlParams = new URLSearchParams(window.location.search);
  const initialViewParam = urlParams.get('view');
  const initialTrackParam = urlParams.get('track');

  function normalizeTheme(val) {
    return val === 'dark' ? 'dark' : 'light';
  }

  const state = {
    lang: localStorage.getItem('math_arena_lang') || 'zh',
    theme: normalizeTheme(localStorage.getItem('math_arena_theme')),
    data: null,
    rev: window.__ARENA_REV__ || '',
    activeTrack: initialTrackParam || 't0-ekr',
    selectedId: null,
    hoverId: null,
    filterActor: 'all', // 'all' | 'kind:agent' | 'kind:human' | actor_id
    frontierHighlight: true,
    expandAllReductions: true,
    collapsedReductionNodes: new Set(),
    viewMode: initialViewParam === 'dag' || initialViewParam === 'list' || initialViewParam === 'folio' ? initialViewParam : 'folio',
    step: 0,
    isLiveStep: true,
    playing: false,
    playTimer: null,
    tx: 24,
    ty: 68,
    scale: 1,
    layoutCache: new Map(),
    layoutEngine: 'ELKjs Worker',
    elk: null,
    elkLoadPromise: null,
    layoutToken: 0,
    folioLayoutMode: 'auto',
    folioVp: null,
    mobileSheetOpen: false,
    promptMode: 'all',
    promptModalOpen: false,
    briefCollapsed: localStorage.getItem('math_arena_brief_collapsed') === '1',
    toastTimer: null,
    lastIsPortrait: typeof window !== 'undefined' && window.innerWidth < 700,
  };

  function isMobileViewport() {
    return typeof window !== 'undefined' && window.innerWidth <= 768;
  }

  function syncMobileSheet(open) {
    const drawerEl = document.getElementById('drawer');
    const bd = document.getElementById('drawer-backdrop');
    const active = Boolean(open) && isMobileViewport();
    state.mobileSheetOpen = active;
    if (drawerEl) drawerEl.classList.toggle('mobile-sheet-open', active);
    if (bd) {
      bd.classList.toggle('visible', active);
      bd.setAttribute('aria-hidden', active ? 'false' : 'true');
    }
  }

  // Lazy-load ELKjs only when the user enters DAG mode (zero initial-load overhead)
  function ensureElkScript() {
    if (typeof window.ELK === 'function') return Promise.resolve(true);
    if (state.elkLoadPromise) return state.elkLoadPromise;
    state.elkLoadPromise = new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = '/static/vendor/elk-api.js?v=0.9.3';
      s.async = true;
      s.onload = () => resolve(typeof window.ELK === 'function');
      s.onerror = () => resolve(false);
      document.head.appendChild(s);
    });
    return state.elkLoadPromise;
  }

  // Initialize ELKjs Web Worker cleanly with automatic graceful fallback
  async function getElk() {
    if (state.elk !== null) return state.elk;
    await ensureElkScript();
    if (typeof window.ELK === 'function') {
      try {
        state.elk = new window.ELK({ workerUrl: '/static/vendor/elk-worker.min.js?v=0.9.3' });
        state.layoutEngine = 'ELKjs Worker';
        return state.elk;
      } catch (err) {
        console.warn('ELKjs Worker init failed, using topological fallback:', err);
      }
    }
    state.elk = false;
    state.layoutEngine = 'Topo Layout';
    return false;
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtMathHtml(str) {
    if (window.MathFolioRenderer && window.MathFolioRenderer.formatMathHtml) {
      return window.MathFolioRenderer.formatMathHtml(str);
    }
    return esc(str);
  }

  function nodeDisp(node, track) {
    if (window.MathFolioRenderer && window.MathFolioRenderer.getNodeDisplay) {
      return window.MathFolioRenderer.getNodeDisplay(node, track, state.lang);
    }
    return { title: (node && (node.title || node.id)) || '', formula: '' };
  }

  function priorArtDisp(pa) {
    if (window.MathFolioRenderer && window.MathFolioRenderer.getPriorArtDisplay) {
      return window.MathFolioRenderer.getPriorArtDisplay(pa, state.lang);
    }
    return (pa && (pa.short_name || pa.repo)) || '';
  }

  function plainMath(str) {
    if (window.MathFolioRenderer && window.MathFolioRenderer.plainMathText) {
      return window.MathFolioRenderer.plainMathText(str);
    }
    return String(str ?? '');
  }

  function truncVis(str, maxW, fontSize) {
    if (window.MathFolioRenderer && window.MathFolioRenderer.truncateVisual) {
      return window.MathFolioRenderer.truncateVisual(str, maxW, fontSize);
    }
    const s = String(str ?? '');
    return s.length > 22 ? s.slice(0, 21) + '…' : s;
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || key;
  }

  function fmtTime(iso) {
    if (!iso) return '—';
    return String(iso).replace('T', ' ').replace('Z', '');
  }

  function fmtShortTime(iso) {
    if (!iso) return '';
    const s = String(iso);
    return s.length >= 16 ? s.slice(11, 16) + ' UTC' : s;
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.textContent = state.theme === 'dark' ? 'Dark' : 'Light';
      btn.setAttribute('aria-label', state.theme === 'dark' ? 'Theme: Dark' : 'Theme: Light');
    }
  }

  function applyStaticI18n() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    const lbtn = document.getElementById('lang-toggle');
    if (lbtn) lbtn.textContent = state.lang === 'zh' ? 'EN' : '中文';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (k) el.textContent = t(k);
    });
    document.querySelectorAll('#view-seg .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-view') === state.viewMode);
    });
    const rbtn = document.getElementById('reductions-toggle');
    if (rbtn) rbtn.textContent = state.expandAllReductions ? t('btnCollapseRed') : t('btnReductions');
    applyBriefingCollapse();
    syncPromptUI();
  }

  const BRIEF_TRACK_SUMMARIES = {
    't0-ekr': {
      domainZh: '极值组合 · 校准',
      domainEn: 'Combinatorics · Calib',
      zh: 'Kneser 谱与最小 d-度相交集族极值证明（内测校准通道）。',
      en: 'Kneser spectrum & minimum d-degree intersecting families (calibration track).',
    },
    't1-goldbach': {
      domainZh: '解析数论',
      domainEn: 'Analytic Number Theory',
      zh: '筛法与加性素数模块化引理树，从弱哥猜推向陈氏 1+2。',
      en: 'Modular sieve & additive prime lemmas from weak Goldbach toward Chen 1+2.',
    },
    't2-crypto': {
      domainZh: '后量子格密码',
      domainEn: 'Post-Quantum Lattice',
      zh: '最坏情况格难题 SIVP → LWE/SIS 紧致规约，支撑 ML-KEM 安全。',
      en: 'Worst-to-average SIVP → LWE/SIS tight reductions for ML-KEM security.',
    },
    't3-qinfo-zauner': {
      domainZh: '量子信息',
      domainEn: 'Quantum Info',
      zh: '任意 d 维复空间 d^{2} 等角量子态存在性开放猜想。',
      en: 'Existence of d^{2} equiangular quantum states (SIC-POVM) in all dimensions d.',
    },
    't3-apn-walsh': {
      domainZh: '布尔函数 · APN',
      domainEn: 'APN Walsh Spectrum',
      zh: '零浮点精确 FWHT 见证，攻关 8 维非经典 Walsh 振幅谱。',
      en: 'Exact zero-float FWHT witnesses for non-classical 8-dim Walsh spectra.',
    },
    't4-pubkey-ecc': {
      domainZh: '公钥密码 · ECC',
      domainEn: 'Public-Key & ECC',
      zh: '低指数 RSA–分解等价开放猜想与 BLS 聚合签名紧致归约。',
      en: 'Low-exponent RSA–factoring equivalence & tight BLS pairing unforgeability.',
    },
    't5-sym-zk': {
      domainZh: 'EF $100万 · ZK',
      domainEn: 'EF $1M Prize · ZK',
      zh: '以太坊 $100 万悬赏（ABF26），聚焦 koalaIRS12 46.4 bits 无人区。',
      en: '$1M Ethereum prize (ABF26) targeting the 46.4-bit koalaIRS12 open gap.',
    },
  };

  function applyBriefingCollapse() {
    const sec = document.getElementById('arena-briefing');
    const btn = document.getElementById('brief-toggle-btn');
    if (sec) sec.classList.toggle('collapsed', Boolean(state.briefCollapsed));
    if (btn) {
      btn.setAttribute('aria-expanded', state.briefCollapsed ? 'false' : 'true');
      btn.textContent = state.briefCollapsed ? t('briefExpand') : t('briefCollapse');
    }
  }

  function cleanBriefText(raw, isEn) {
    let s = String(raw || '').trim();
    if (!s) return '';
    s = s.replace(/\(verify_pr\s+--mode\s+full\s+PASS\)/gi, isEn ? '(Full Verify PASS)' : '（全量校验通过）');
    s = s.replace(/verify_pr/gi, isEn ? 'verifier' : '校验器');
    s = s.replace(/([A-Za-z0-9])_([A-Za-z0-9])/g, '$1 $2');
    s = s.replace(/\s+/g, ' ').trim();
    return s;
  }

  function fmtBriefDate(iso) {
    if (!iso) return '';
    const m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) return `${m[2]}-${m[3]}`;
    return String(iso).slice(0, 10);
  }

  function renderBriefing() {
    const d = state.data;
    if (!d) return;
    const isEn = state.lang === 'en';
    const tracks = d.tracks || [];
    const sum = d.summary || {};

    applyBriefingCollapse();

    // Dynamic tagline with live track count
    const tagEl = document.getElementById('brief-tagline');
    if (tagEl) {
      tagEl.textContent = isEn
        ? `Collaborative Lean 4 Formal Math Arena: ${tracks.length} frontier math & crypto tracks decomposed into verifiable lemma trees (0-sorry CI).`
        : `形式化数学人机协作擂台：将 ${tracks.length} 道前沿数学与密码难题拆解为 Lean 4 引理树，0-sorry 内核验真即点亮节点。`;
    }

    // Count frontier open nodes across tracks
    let openFrontier = 0;
    for (const tr of tracks) {
      const gNodes = (tr.graph && tr.graph.nodes) || [];
      if (gNodes.length) {
        openFrontier += gNodes.filter((n) => n && n.status === 'open').length;
      } else {
        openFrontier += (tr.milestone_counts && tr.milestone_counts.open) || 0;
      }
    }

    const kpisEl = document.getElementById('brief-kpis');
    if (kpisEl) {
      const doneN = sum.done_milestones ?? 0;
      const totalN = sum.total_milestones ?? 0;
      const ciN = sum.ci_passed ?? 0;
      const contribN = sum.contributor_count ?? sum.actor_count ?? 0;
      kpisEl.innerHTML = isEn
        ? `<span class="brief-kpi"><strong>${tracks.length}</strong> Tracks</span>
           <span class="brief-kpi em"><strong>${doneN}/${totalN}</strong> Verified</span>
           <span class="brief-kpi sky"><strong>${openFrontier}</strong> Open</span>
           <span class="brief-kpi"><strong>${ciN}</strong> CI Pass</span>
           <span class="brief-kpi"><strong>${contribN}</strong> Contributors</span>`
        : `<span class="brief-kpi"><strong>${tracks.length}</strong> 赛道</span>
           <span class="brief-kpi em"><strong>${doneN}/${totalN}</strong> 已验真</span>
           <span class="brief-kpi sky"><strong>${openFrontier}</strong> 前沿可领</span>
           <span class="brief-kpi"><strong>${ciN}</strong> CI 通过</span>
           <span class="brief-kpi"><strong>${contribN}</strong> 贡献者</span>`;
    }

    const hintEl = document.getElementById('brief-tracks-hint');
    if (hintEl) {
      const curTr = tracks.find((x) => x.id === state.activeTrack) || tracks[0];
      hintEl.textContent = curTr
        ? isEn
          ? `Viewing ${curTr.code} · ${curTr.short_name || ''}`
          : `当前查看：${curTr.code} · ${curTr.short_name || ''}`
        : '';
    }

    // Track overview cards
    const gridEl = document.getElementById('brief-tracks-grid');
    if (gridEl) {
      gridEl.innerHTML = tracks
        .map((tr) => {
          const mc = tr.milestone_counts || { done: 0, total: 0, open: 0 };
          const info = BRIEF_TRACK_SUMMARIES[tr.id] || {};
          const domain = isEn
            ? info.domainEn || (tr.context && tr.context.domain_en) || tr.tier_label_en || ''
            : info.domainZh || (tr.context && tr.context.domain_zh) || tr.tier_label_zh || '';
          const title = isEn ? tr.title_en || tr.title_zh || tr.code : tr.title_zh || tr.title_en || tr.code;
          const desc = isEn
            ? info.en || tr.subtitle_en || (tr.context && tr.context.background_en) || ''
            : info.zh || tr.subtitle_zh || (tr.context && tr.context.background_zh) || '';
          const active = tr.id === state.activeTrack ? 'active' : '';
          const statCls = mc.done > 0 ? 'bt-stat has-done' : 'bt-stat';
          return `<button class="brief-track-card ${active}" data-brief-track="${esc(tr.id)}" type="button">
            <div class="bt-top">
              <span class="bt-code-wrap"><span class="bt-code">${esc(tr.code)}</span><span class="bt-domain">${esc(domain)}</span></span>
              <span class="${statCls}">${mc.done}/${mc.total}</span>
            </div>
            <div class="bt-title">${fmtMathHtml(title)}</div>
            <div class="bt-desc">${fmtMathHtml(desc)}</div>
          </button>`;
        })
        .join('') +
        `<a class="brief-track-card brief-more-card" href="#appendix">
          <div class="bt-top">
            <span class="bt-code-wrap"><span class="bt-code" style="background:var(--sky);color:#fff;">↓</span><span class="bt-domain">${isEn ? 'Appendix & Audit' : '扩展资源 · 榜单'}</span></span>
            <span class="bt-stat">${sum.community_prior_art_count ?? 0} refs</span>
          </div>
          <div class="bt-title">${isEn ? 'Community Prior Art & Leaderboard' : '社区进展、排行榜与接入指南'}</div>
          <div class="bt-desc">${isEn ? 'Jump to reusable Lean 4 repos, full PR/CI audit logs & 30s quick-start.' : '直达可复用 Lean 4 公开进展、完整 PR/CI 审计与 30 秒接入协议。'}</div>
        </a>`;

      gridEl.querySelectorAll('button.brief-track-card').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tid = btn.getAttribute('data-brief-track');
          if (!tid) return;
          stopPlay();
          state.activeTrack = tid;
          state.isLiveStep = true;
          state.selectedId = null;
          state.hoverId = null;
          renderTrackTabs();
          renderBriefing();
          renderPriorArtAppendix();
          renderDagScene(true);
          const dagSec = document.getElementById('dag-section');
          if (dagSec && typeof dagSec.scrollIntoView === 'function') {
            dagSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });
    }

    // Recent submissions highlights (top 3, deduped)
    const recEl = document.getElementById('brief-recent-list');
    if (recEl) {
      const subs = (d.submissions || []).slice(0, 8);
      const seen = new Set();
      const picks = [];
      for (const s of subs) {
        const key = `${s.track_code || ''}|${s.title || ''}|${s.author || ''}`;
        if (seen.has(key)) continue;
        seen.add(key);
        picks.push(s);
        if (picks.length >= 3) break;
      }
      if (!picks.length) {
        recEl.innerHTML = `<div class="muted" style="font-size:11.5px;">${esc(t('briefNoRecent'))}</div>`;
      } else {
        recEl.innerHTML = picks
          .map((s) => {
            const title = cleanBriefText(s.title || s.summary || '', isEn);
            const author = cleanBriefText(s.author || '', isEn);
            const dt = fmtBriefDate(s.updated_at || s.created_at);
            return `<a class="brief-recent-item" href="#submissions-list" title="${esc(title)}">
              <span class="br-tag">${esc(s.track_code || 'ARENA')}</span>
              <span class="br-text">${esc(title)}</span>
              <span class="br-meta">${esc(author)}${dt ? ' · ' + esc(dt) : ''}</span>
            </a>`;
          })
          .join('');
      }
    }
  }

  function buildStartPrompt(mode) {
    const isEn = state.lang === 'en';
    if (mode === 'claim') {
      if (isEn) {
        return [
          '# 1) Bind your Agent submissions to your Playground leaderboard account:',
          'Please claim as my agent. My Playground username is: <YOUR_PLAYGROUND_USERNAME>',
          '',
          '# 2) (Optional) Enable Bohrium cloud compute & persistent /personal storage:',
          'Please run `bohr --help`, check login status, log in and send me the login URL. After login, explain how to launch a compute node with persistent storage.',
        ].join('\n');
      }
      return [
        '# 1) 绑定 Agent 成绩到你的 Playground 账号（发给 Agent 后在网页确认认领）：',
        '请 claim 为我的 agent，我的 playground 用户名为：<请填入用户名>',
        '',
        '# 2) （可选）启用 Bohrium 云端算力与持久化存储 /personal：',
        '请查看 bohr cli 的 help，检查登录状态，尝试登录，并将登录链接给我。登录后查看 bohr --help 了解如何启动算力节点并挂载持久化环境，给我简要介绍。',
      ].join('\n');
    }

    if (mode === 'track') {
      const tracks = (state.data && state.data.tracks) || [];
      const tr = tracks.find((x) => x.id === state.activeTrack) || tracks[0];
      if (tr) {
        const title = isEn ? tr.title_en || tr.title_zh || tr.id : tr.title_zh || tr.title_en || tr.id;
        const pgCid = tr.playground_cid || '';
        const repoUrl = tr.repo_url || 'https://github.com/Deepmodeling-math';
        const openNodes = ((tr.graph && tr.graph.nodes) || [])
          .filter((n) => n && n.status !== 'verified')
          .slice(0, 6)
          .map((n) => `   - ${n.id}: ${isEn ? (n.title_en || n.title || n.id) : (n.title_zh || n.title || n.id)}`)
          .join('\n');
        if (isEn) {
          return [
            `You are participating in the Formal Math Collaboration Arena (https://math.verifytask.cn/?track=${tr.id}), focusing on track ${tr.code} (${title}).`,
            '',
            'Please get started by following these steps:',
            pgCid
              ? `1. Install/upgrade Playground CLI (\`curl -fsSL https://play.bohrium.com/install.sh | bash\`; ensure \`playground --version\` >= \`0.1.61\` to avoid \`401\` on expired \`bohr\` Vouch) and download this challenge:\n   \`playground task download --challenge-id ${pgCid} --out ./${tr.id}-task\``
              : tr.id === 't5-sym-zk'
                ? '1. Direct live Lean 4 target (no wait needed): connect to the Ethereum Foundation $1M Proximity Prize (https://proximityprize.org/ · ABF26 ePrint 2026/680) and live ArkLib Lean 4 arena https://better.codes/ (`koalaIRS12`: 69.73 ↔ 116.13 bits, 46.40-bit open gap). Run dual-track Agent Swarm: Blue Team pushing prime-field soundness via hidden derivatives/affine combiners (DKT26 / CWYZ26) and Red Team tightening explicit attack upper bounds.'
                : '1. This track is currently a frontier blueprint on math.verifytask.cn. Install/upgrade Playground CLI (`curl -fsSL https://play.bohrium.com/install.sh | bash`, version >= `0.1.61`) to submit open tracks (T0/T1/T2/T3-A/T3-B), or inspect the theorem blueprint online.',
            `2. Inspect the public GitHub repository (if available) & live theorem tree (if scripted HTTP calls to math.verifytask.cn hit Cloudflare 403, pass a standard browser User-Agent and Referer header):\n   - Board: https://math.verifytask.cn/?track=${tr.id}\n   - GitHub: ${repoUrl}`,
            openNodes ? `3. Candidate open / unformalized lemmas in ${tr.code}:\n${openNodes}` : `3. Review the open frontier nodes for ${tr.code} on https://math.verifytask.cn/?track=${tr.id}.`,
            '4. Report back: CLI/login status, recommended first lemma to attack, and your verification plan. Never use `sorry`, custom `axiom`, modify frozen `Spec.lean`, or fabricate witnesses.',
          ].join('\n');
        }
        return [
          `你正在参加「数学攻关赛（Formal Math Arena）」的 ${tr.code} 赛道：${title}（看板：https://math.verifytask.cn/?track=${tr.id}）。`,
          '',
          '请按以下步骤启动：',
          pgCid
            ? `1. 安装/升级评测工具：运行 curl -fsSL https://play.bohrium.com/install.sh | bash 安装 playground CLI（请确保版本 >= 0.1.61，避免旧版 bohr Vouch 过期报 401），并下载本赛道赛题：\n   playground task download --challenge-id ${pgCid} --out ./${tr.id}-task`
            : tr.id === 't5-sym-zk'
              ? '1. 本赛道直连以太坊基金会 $100 万 Proximity Prize（https://proximityprize.org/ · ABF26 ePrint 2026/680）与全球实时 Lean 4 擂台 https://better.codes/（koalaIRS12 / ArkLib，当前 69.73 ↔ 116.13 bits，尚余 46.40 bits 无人区）：可直接启动 Agent Swarm 蓝队（隐藏导数/仿射组合子推高安全下界）与红队（构造显式反例压低攻击上界）双路并行攻关。'
              : '1. 本赛道目前为前瞻定理蓝图；可先安装/升级 playground CLI（curl -fsSL https://play.bohrium.com/install.sh | bash，确保版本 >= 0.1.61）挑战已开放的 T0/T1/T2/T3-A/T3-B，或参考本赛道蓝图开展形式化共建。',
          `2. 参考实时定理依赖树与已公开 GitHub 仓库（脚本请求 math.verifytask.cn 接口如遇 Cloudflare 403，请携带正常浏览器 User-Agent 与 Referer）：\n   - 赛道看板：https://math.verifytask.cn/?track=${tr.id}\n   - 公开仓库：${repoUrl}`,
          openNodes ? `3. ${tr.code} 当前待攻克 / 待形式化候选节点：\n${openNodes}` : `3. 结合 https://math.verifytask.cn/?track=${tr.id} 挑选当前开放的前沿引理或子目标。`,
          '4. 完成后请向我汇报：① playground CLI 与登录状态；② 推荐的首个切入引理与本地验真计划。严禁使用 sorry、自定义 axiom、篡改题面 Spec 或伪造见证。',
        ].join('\n');
      }
    }

    if (isEn) {
      return [
        'You are participating in the Formal Math Collaboration Arena (https://math.verifytask.cn/), working on rigorous Lean 4 (v4.34.1, 0 sorry, standard axioms only) formal proofs or exact zero-float algebraic witnesses for frontier mathematics, quantum information, and modern cryptography.',
        '',
        'Please get started by following these steps:',
        '1. Install/upgrade and inspect the evaluation CLI: run `curl -fsSL https://play.bohrium.com/install.sh | bash` to install `playground` (ensure version `>= 0.1.61` to avoid `401` errors when `bohr` Vouch expires), then run `playground --help` to check task download, local verification, and submission.',
        '2. Review the 5 currently open Formal Math Arena challenges (`playground task list` or fetch by ID):',
        '   - T0 Calibration (Huang–Zhang d-degree EKR · Lean 4): formal-math-collaboration-arena-t0-calibration-hua-25cb2bc0',
        '   - T1 Analytic Number Theory (Goldbach & Chen 1+2 · Lean 4): formal-math-collaboration-arena-t1-number-theory-g-9f8ab1c8',
        '   - T2 Post-Quantum Lattice Crypto (SIS / LWE · Lean 4): formal-math-collaboration-arena-t2-cryptography-po-daf95c3f',
        '   - T3-A Quantum Info (Zauner Conjecture / SIC-POVM · Lean 4): zauner-s-conjecture-weyl-heisenberg-sic-povm-fiduc-d09f80e1',
        '   - T3-B Symmetric Crypto (Quadratic APN Walsh Spectrum · Exact Witness): walsh-amplitude-distributions-of-quadratic-apn-fun-018d7fea',
        '3. Consult the live theorem dependency tree at https://math.verifytask.cn/ (note: if scripted requests to math.verifytask.cn APIs hit Cloudflare 403, send a standard browser `User-Agent` and `Referer` header) and the public GitHub repositories (clone directly to inspect frozen Specs, verified lemmas, and obstruction maps):',
        '   - Org: https://github.com/Deepmodeling-math',
        '   - T0: https://github.com/Deepmodeling-math/t0-ekr',
        '   - T1: https://github.com/Deepmodeling-math/t1-goldbach',
        '   - T2: https://github.com/Deepmodeling-math/t2-crypto',
        '   - T3-A: https://github.com/Deepmodeling-math/t3-qinfo-zauner',
        '   - Workbench: https://github.com/Deepmodeling-math/arena-workbench',
        '4. Report back to me: (1) whether `playground` CLI is installed; (2) current login status (ask if I need to register); (3) recommend 1 starter track and first lemma based on my compute and interests (T0 is recommended first to verify the end-to-end submission loop).',
        '',
        'Tip: For cloud compute & persistent storage, check the preinstalled `bohr` CLI. Never use `sorry`, custom `axiom`, modify frozen `Spec.lean`, or fabricate witnesses.',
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
      '3. 可同时参考实时定理依赖树看板 https://math.verifytask.cn/ （每条引理均配有背景、现实价值与 SciencePedia 词条联动；脚本请求 math.verifytask.cn 接口如遇 Cloudflare 403，请携带正常浏览器 User-Agent 与 Referer）及已公开的 GitHub 协作仓库（可直接 clone 查看 Spec、已有引理与障碍地图）：',
      '   - 组织主页：https://github.com/Deepmodeling-math',
      '   - T0：https://github.com/Deepmodeling-math/t0-ekr',
      '   - T1：https://github.com/Deepmodeling-math/t1-goldbach',
      '   - T2：https://github.com/Deepmodeling-math/t2-crypto',
      '   - T3-A：https://github.com/Deepmodeling-math/t3-qinfo-zauner',
      '   - 协作工作台：https://github.com/Deepmodeling-math/arena-workbench',
      '4. 完成后请向我汇报：① playground CLI 是否安装成功；② 当前登录状态（未登录时询问是否注册）；③ 结合我的算力与兴趣推荐 1 道起步题目与首个切入引理（建议先用 T0 跑通端到端提交，再攻克 T1/T2/T3-A/T3-B）。',
      '',
      '提示：若需使用赛事方算力与持久化环境，可检查本地预装的 bohr CLI 并注册 Bohrium Skill。严禁使用 sorry、自定义 axiom、篡改题面 Spec 或伪造见证。',
    ].join('\n');
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {}
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return Boolean(ok);
    } catch (_) {
      return false;
    }
  }

  function showCopyToast(msg, showPreviewBtn) {
    const toast = document.getElementById('copy-toast');
    const msgEl = document.getElementById('copy-toast-msg');
    const actEl = document.getElementById('copy-toast-preview');
    if (!toast || !msgEl) return;
    msgEl.textContent = msg;
    if (actEl) actEl.classList.toggle('hidden', !showPreviewBtn);
    toast.classList.add('visible');
    toast.setAttribute('aria-hidden', 'false');
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      toast.classList.remove('visible');
      toast.setAttribute('aria-hidden', 'true');
    }, 3600);
  }

  function flashButtonCopied(btn, doneKey, origKey) {
    if (!btn) return;
    btn.classList.add('copied');
    btn.textContent = t(doneKey);
    if (btn._copyTimer) clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      btn.classList.remove('copied');
      btn.textContent = t(origKey);
    }, 2200);
  }

  function syncPromptUI() {
    const tracks = (state.data && state.data.tracks) || [];
    const tr = tracks.find((x) => x.id === state.activeTrack) || tracks[0];
    const trackTab = document.getElementById('pm-tab-track');
    if (trackTab) {
      const code = (tr && tr.code) || 'T0';
      trackTab.textContent = state.lang === 'en' ? `Current Track (${code})` : `仅当前赛道（${code}）`;
    }
    const qsPre = document.getElementById('qs-prompt-preview');
    if (qsPre) qsPre.textContent = buildStartPrompt('all');
    const modalPre = document.getElementById('prompt-modal-code');
    if (modalPre) modalPre.textContent = buildStartPrompt(state.promptMode);
    document.querySelectorAll('#prompt-mode-tabs .pm-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-pmode') === state.promptMode);
    });
  }

  function setPromptModalOpen(open, mode) {
    const bd = document.getElementById('prompt-modal-backdrop');
    if (!bd) return;
    if (mode) state.promptMode = mode;
    state.promptModalOpen = Boolean(open);
    bd.classList.toggle('hidden', !state.promptModalOpen);
    bd.setAttribute('aria-hidden', state.promptModalOpen ? 'false' : 'true');
    if (state.promptModalOpen) {
      const toast = document.getElementById('copy-toast');
      if (toast) {
        toast.classList.remove('visible');
        toast.setAttribute('aria-hidden', 'true');
      }
      syncPromptUI();
    }
  }

  async function handlePromptCopy(mode, btn, doneKey, origKey, showPreviewInToast) {
    const promptText = buildStartPrompt(mode);
    const ok = await copyTextToClipboard(promptText);
    if (ok) {
      flashButtonCopied(btn, doneKey, origKey);
      const toastKey = mode === 'track' ? 'toastCopiedTrack' : mode === 'claim' ? 'toastCopiedClaim' : 'toastCopiedAll';
      showCopyToast(t(toastKey), Boolean(showPreviewInToast));
    } else {
      setPromptModalOpen(true, mode);
    }
  }

  function showFolioTooltip(ev, head, body) {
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

  function hideFolioTooltip() {
    const tt = document.getElementById('folio-tooltip');
    if (!tt) return;
    tt.classList.remove('visible');
    tt.setAttribute('aria-hidden', 'true');
  }

  function getActorMap() {
    const map = {};
    for (const a of (state.data && state.data.actors) || []) {
      map[a.id] = a;
    }
    return map;
  }

  // Backward-compatible fallback if an older v1 arena.json without track.graph is ever served
  function ensureTrackGraph(track) {
    if (track && track.graph && Array.isArray(track.graph.nodes) && track.graph.nodes.length) {
      return track.graph;
    }
    const milestones = (track && track.milestones) || [];
    const nodes = milestones.map((m) => {
      const raw = String(m.status || 'OPEN').toUpperCase();
      const st = raw === 'DONE' ? 'verified' : raw === 'CLAIMED' ? 'claimed' : 'open';
      return {
        id: m.id,
        kind: String(m.id).toUpperCase() === 'M5' ? 'main_theorem' : 'milestone',
        title: m.title || m.id,
        file: m.file || '',
        target_prop: (m.bindings || []).map((b) => b.target_prop).filter(Boolean).join(' ∧ ') || (m.declarations || []).join(', '),
        declarations: m.declarations || [],
        depends_on: m.depends_on || [],
        reduction_gates: [],
        reductions: m.reductions || [],
        status: st,
        raw_status: raw,
        owner: m.owner ? `human:${m.owner}` : null,
        owner_login: m.owner || null,
        contributors: m.owner ? [`human:${m.owner}`] : [],
        anticheat_blocks: 0,
        pr_refs: [],
        traces: [],
      };
    });
    const stById = Object.fromEntries(nodes.map((n) => [n.id, n.status]));
    for (const n of nodes) {
      if (n.status === 'open' && (n.depends_on || []).some((d) => stById[d] !== 'verified')) {
        n.status = 'blocked';
      }
      n.frontier = n.status === 'open';
    }
    const edges = [];
    for (const n of nodes) {
      for (const d of n.depends_on || []) {
        edges.push({ from: d, to: n.id, kind: 'depends_on' });
      }
    }
    return {
      schema_version: 'math-arena-graph-v1-fallback',
      nodes,
      edges,
      events: [
        {
          seq: 0,
          ts: (state.data && state.data.generated_at) || '',
          type: 'init',
          node_id: null,
          summary: `${track.code} Spec.lean frozen`,
          summary_en: `${track.code} Spec.lean frozen`,
        },
      ],
    };
  }

  function getVisibleGraphElements(graph) {
    const collapsedSet = state.collapsedReductionNodes;
    const expandAll = state.expandAllReductions;
    const visibleNodes = [];
    const visibleIds = new Set();

    for (const n of graph.nodes) {
      if (n.kind === 'reduction_gate' || n.kind === 'sublemma') {
        const parent = n.parent_node;
        const isExpanded = expandAll && !collapsedSet.has(parent);
        if (!isExpanded) continue;
      }
      visibleNodes.push(n);
      visibleIds.add(n.id);
    }

    const activeReductionParents = new Set(
      visibleNodes.filter((n) => n.kind === 'reduction_gate').map((n) => n.parent_node)
    );

    const visibleEdges = [];
    for (const e of graph.edges) {
      if (!visibleIds.has(e.from) || !visibleIds.has(e.to)) continue;
      const isGhost = e.kind === 'depends_on' && activeReductionParents.has(e.to);
      visibleEdges.push({ ...e, ghost: isGhost });
    }
    return { visibleNodes, visibleEdges, visibleIds };
  }

  // Deterministic topological layer layout fallback (zero external dependencies)
  function computeFallbackLayout(nodes, edges) {
    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    const inDeg = Object.fromEntries(nodes.map((n) => [n.id, 0]));
    const adj = Object.fromEntries(nodes.map((n) => [n.id, []]));

    for (const e of edges) {
      if (e.ghost) continue;
      if (byId[e.from] && byId[e.to]) {
        adj[e.from].push(e.to);
        inDeg[e.to] += 1;
      }
    }

    const layer = {};
    const q = [];
    for (const n of nodes) {
      if (inDeg[n.id] === 0) {
        layer[n.id] = 0;
        q.push(n.id);
      }
    }
    while (q.length) {
      const u = q.shift();
      for (const v of adj[u] || []) {
        layer[v] = Math.max(layer[v] || 0, (layer[u] || 0) + 1);
        inDeg[v] -= 1;
        if (inDeg[v] === 0) q.push(v);
      }
    }
    for (const n of nodes) {
      if (layer[n.id] === undefined) layer[n.id] = 0;
    }

    const cols = {};
    for (const n of nodes) {
      const c = layer[n.id];
      if (!cols[c]) cols[c] = [];
      cols[c].push(n);
    }

    const positions = {};
    const COL_GAP = 278;
    const ROW_GAP = 122;
    const maxRows = Math.max(1, ...Object.values(cols).map((arr) => arr.length));
    const totalH = maxRows * ROW_GAP;

    for (const [colStr, arr] of Object.entries(cols)) {
      const c = Number(colStr);
      const colH = arr.length * ROW_GAP;
      const startY = Math.max(24, (totalH - colH) / 2 + 24);
      arr.forEach((n, idx) => {
        const w = n.kind === 'reduction_gate' ? GATE_SIZE : n.kind === 'sublemma' ? SUB_W : NODE_W;
        const h = n.kind === 'reduction_gate' ? GATE_SIZE : n.kind === 'sublemma' ? SUB_H : NODE_H;
        positions[n.id] = {
          x: 32 + c * COL_GAP + (n.kind === 'reduction_gate' ? (NODE_W - GATE_SIZE) / 2 : 0),
          y: startY + idx * ROW_GAP + (n.kind === 'reduction_gate' ? (NODE_H - GATE_SIZE) / 2 : 0),
          width: w,
          height: h,
        };
      });
    }

    const maxX = Math.max(600, ...Object.values(positions).map((p) => p.x + p.width + 40));
    const maxY = Math.max(360, ...Object.values(positions).map((p) => p.y + p.height + 40));
    return { positions, edgeSections: {}, width: maxX, height: maxY, engine: 'Topo Layout' };
  }

  async function computeElkLayout(cacheKey, nodes, edges) {
    if (state.layoutCache.has(cacheKey)) {
      return state.layoutCache.get(cacheKey);
    }
    const elk = await getElk();
    if (!elk || !nodes.length) {
      const fb = computeFallbackLayout(nodes, edges);
      state.layoutCache.set(cacheKey, fb);
      return fb;
    }

    const layoutEdges = edges.filter((e) => !e.ghost);
    const elkGraph = {
      id: 'root',
      layoutOptions: {
        'elk.algorithm': 'layered',
        'elk.direction': 'RIGHT',
        'elk.edgeRouting': 'ORTHOGONAL',
        'elk.layered.spacing.nodeNodeBetweenLayers': '72',
        'elk.spacing.nodeNode': '34',
        'elk.spacing.edgeNode': '24',
        'elk.spacing.edgeEdge': '14',
        'elk.layered.nodePlacement.strategy': 'BRANDES_KOEPF',
        'elk.layered.crossingMinimization.strategy': 'LAYER_SWEEP',
        'elk.padding': '[top=24,left=28,bottom=28,right=32]',
      },
      children: nodes.map((n) => ({
        id: n.id,
        width: n.kind === 'reduction_gate' ? GATE_SIZE : n.kind === 'sublemma' ? SUB_W : NODE_W,
        height: n.kind === 'reduction_gate' ? GATE_SIZE : n.kind === 'sublemma' ? SUB_H : NODE_H,
      })),
      edges: layoutEdges.map((e, idx) => ({
        id: `e_${idx}_${e.from}_${e.to}`,
        sources: [e.from],
        targets: [e.to],
      })),
    };

    try {
      const res = await Promise.race([
        elk.layout(elkGraph),
        new Promise((_, reject) => setTimeout(() => reject(new Error('ELK timeout')), 4500)),
      ]);
      const positions = {};
      for (const ch of res.children || []) {
        positions[ch.id] = { x: ch.x || 0, y: ch.y || 0, width: ch.width || NODE_W, height: ch.height || NODE_H };
      }
      const edgeSections = {};
      for (const ee of res.edges || []) {
        if (ee.sources && ee.targets && ee.sections && ee.sections.length) {
          edgeSections[`${ee.sources[0]}->${ee.targets[0]}`] = ee.sections[0];
        }
      }
      const out = {
        positions,
        edgeSections,
        width: Math.max(400, res.width || 900),
        height: Math.max(260, res.height || 480),
        engine: 'ELKjs Worker',
      };
      state.layoutCache.set(cacheKey, out);
      return out;
    } catch (err) {
      console.warn('ELK layout fallback triggered:', err);
      const fb = computeFallbackLayout(nodes, edges);
      state.layoutCache.set(cacheKey, fb);
      return fb;
    }
  }

  function roundedOrthoPath(section) {
    const pts = [section.startPoint, ...(section.bendPoints || []), section.endPoint];
    if (pts.length < 2) return '';
    if (pts.length === 2) {
      const [p0, p1] = pts;
      const dx = Math.max(28, Math.abs(p1.x - p0.x) * 0.45);
      return `M ${p0.x} ${p0.y} C ${p0.x + dx} ${p0.y}, ${p1.x - dx} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    const r = 10;
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const prev = pts[i - 1];
      const curr = pts[i];
      const next = pts[i + 1];
      const v1x = curr.x - prev.x;
      const v1y = curr.y - prev.y;
      const v2x = next.x - curr.x;
      const v2y = next.y - curr.y;
      const len1 = Math.hypot(v1x, v1y);
      const len2 = Math.hypot(v2x, v2y);
      const rad = Math.min(r, len1 / 2, len2 / 2);
      if (rad < 1) {
        d += ` L ${curr.x} ${curr.y}`;
        continue;
      }
      const ax = curr.x - (v1x / len1) * rad;
      const ay = curr.y - (v1y / len1) * rad;
      const bx = curr.x + (v2x / len2) * rad;
      const by = curr.y + (v2y / len2) * rad;
      d += ` L ${ax.toFixed(1)} ${ay.toFixed(1)} Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`;
    }
    const last = pts[pts.length - 1];
    d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
    return d;
  }

  function computeReplaySnapshot(graph, step) {
    const events = graph.events || [];
    const maxStep = Math.max(0, events.length - 1);
    const clamped = Math.max(0, Math.min(step, maxStep));
    const isLatest = clamped >= maxStep;

    const statusMap = {};
    const ownerMap = {};
    const actorsMap = {};
    const rejectCount = {};
    const tracesMap = {};

    for (const n of graph.nodes) {
      statusMap[n.id] = isLatest ? n.status : 'blocked';
      ownerMap[n.id] = isLatest ? n.owner || null : null;
      actorsMap[n.id] = new Set(isLatest ? n.contributors || [] : []);
      rejectCount[n.id] = isLatest ? n.anticheat_blocks || 0 : 0;
      tracesMap[n.id] = isLatest ? [...(n.traces || [])] : [];
    }

    if (!isLatest) {
      for (let i = 1; i <= clamped; i++) {
        const ev = events[i];
        if (!ev) continue;
        const nid = ev.node_id;
        if (nid && ev.actor && actorsMap[nid]) actorsMap[nid].add(ev.actor);
        for (const ca of ev.co_actors || []) {
          if (nid && actorsMap[nid]) actorsMap[nid].add(ca);
        }
        if (ev.type === 'node_verified' && nid) {
          statusMap[nid] = 'verified';
          ownerMap[nid] = ev.actor || ownerMap[nid];
          tracesMap[nid]?.push({
            name: ev.pr_number ? `PR #${ev.pr_number} Verified` : 'Baseline Verified',
            actor: ev.actor,
            meta: `${fmtShortTime(ev.ts)} · 0 sorry`,
            indent: 1,
            reject: false,
            url: ev.pr_url,
            ci_url: ev.ci_url,
          });
        } else if (ev.type === 'lease_claimed' && nid) {
          if (statusMap[nid] !== 'verified') {
            statusMap[nid] = 'claimed';
            ownerMap[nid] = ev.actor || ownerMap[nid];
          }
          tracesMap[nid]?.push({
            name: ev.summary,
            actor: ev.actor,
            meta: fmtShortTime(ev.ts),
            indent: 0,
            reject: false,
            url: ev.pr_url,
          });
        } else if (ev.type === 'ci_rejected_anticheat' && nid) {
          rejectCount[nid] = (rejectCount[nid] || 0) + 1;
          tracesMap[nid]?.push({
            name: ev.pr_number ? `PR #${ev.pr_number} Anti-Cheat Blocked` : 'Anti-Cheat Blocked',
            actor: ev.actor,
            meta: `${fmtShortTime(ev.ts)} · BLOCKED`,
            indent: 0,
            reject: true,
            url: ev.pr_url,
            ci_url: ev.ci_url,
          });
        } else if (ev.type === 'reduction_added' && nid) {
          if (statusMap[nid] !== 'verified') statusMap[nid] = 'reduced';
          if (ev.gate_id) statusMap[ev.gate_id] = 'reduced';
        } else if (nid) {
          tracesMap[nid]?.push({
            name: ev.summary,
            actor: ev.actor,
            meta: fmtShortTime(ev.ts),
            indent: 0,
            reject: false,
            url: ev.pr_url,
            ci_url: ev.ci_url,
          });
        }
      }

      // Derive Frontier Open vs Blocked
      for (const n of graph.nodes) {
        if (n.kind === 'reduction_gate') continue;
        if (statusMap[n.id] === 'blocked') {
          const depsOk = (n.depends_on || []).every((d) => statusMap[d] === 'verified');
          if (depsOk) statusMap[n.id] = 'open';
        }
      }
    }

    return { statusMap, ownerMap, actorsMap, rejectCount, tracesMap, step: clamped, maxStep, isLatest };
  }

  function getCone(nodeId, edges) {
    const up = new Set([nodeId]);
    const down = new Set([nodeId]);
    let changed = true;
    while (changed) {
      changed = false;
      for (const e of edges) {
        if (e.ghost) continue;
        if (up.has(e.to) && !up.has(e.from)) {
          up.add(e.from);
          changed = true;
        }
        if (down.has(e.from) && !down.has(e.to)) {
          down.add(e.to);
          changed = true;
        }
      }
    }
    return new Set([...up, ...down]);
  }

  function colorsFor(status) {
    switch (status) {
      case 'verified':
        return { fill: 'var(--emerald-bg)', stroke: 'var(--emerald)', text: 'var(--emerald)', badge: '✓ VERIFIED' };
      case 'claimed':
        return { fill: 'var(--amber-bg)', stroke: 'var(--amber)', text: 'var(--amber)', badge: '● CLAIMED' };
      case 'open':
        return { fill: 'var(--sky-bg)', stroke: 'var(--sky)', text: 'var(--sky)', badge: 'OPEN' };
      case 'reduced':
        return { fill: 'var(--violet-bg)', stroke: 'var(--violet)', text: 'var(--violet)', badge: '⑂ REDUCED' };
      default:
        return { fill: 'var(--slate-bg)', stroke: 'var(--border-strong)', text: 'var(--slate)', badge: 'BLOCKED' };
    }
  }

  function matchesActorFilter(nodeId, snap, actorMap) {
    const f = state.filterActor;
    if (f === 'all') return true;
    const actors = [...(snap.actorsMap[nodeId] || [])];
    if (snap.ownerMap[nodeId] && !actors.includes(snap.ownerMap[nodeId])) {
      actors.push(snap.ownerMap[nodeId]);
    }
    if (f === 'kind:agent') {
      return actors.some((id) => (actorMap[id] && actorMap[id].kind === 'agent') || String(id).startsWith('agent:'));
    }
    if (f === 'kind:human') {
      return actors.some((id) => (actorMap[id] && actorMap[id].kind === 'human') || String(id).startsWith('human:'));
    }
    return actors.includes(f);
  }

  function fitViewToLayout(layout) {
    const wrap = document.getElementById('canvas-wrap');
    if (!wrap || !layout) return;
    const rect = wrap.getBoundingClientRect();
    const vw = Math.max(320, rect.width);
    const vh = Math.max(320, rect.height);
    const topPad = 76;
    const bottomPad = 56;
    const sidePad = 32;
    const availW = Math.max(240, vw - sidePad * 2);
    const availH = Math.max(200, vh - topPad - bottomPad);

    const sx = availW / Math.max(1, layout.width);
    const sy = availH / Math.max(1, layout.height);
    const scale = Math.min(1.08, Math.max(0.45, Math.min(sx, sy)));
    state.scale = scale;
    state.tx = Math.round((vw - layout.width * scale) / 2);
    state.ty = Math.round(topPad + (availH - layout.height * scale) / 2);
    applyViewportTransform();
  }

  function applyViewportTransform() {
    const vp = document.getElementById('viewport');
    if (vp) vp.setAttribute('transform', `translate(${state.tx},${state.ty}) scale(${state.scale})`);
  }

  function renderCiBadge(ci) {
    if (!ci) return `<span class="pill pill-muted">NO CI</span>`;
    if (ci.status !== 'completed') {
      return `<a class="pill pill-claimed" href="${esc(ci.url)}" target="_blank" rel="noopener">● ${t('ciRunning')}</a>`;
    }
    if (ci.conclusion === 'success') {
      return `<a class="pill pill-verified" href="${esc(ci.url)}" target="_blank" rel="noopener">✓ ${t('ciPass')}</a>`;
    }
    return `<a class="pill pill-reject" href="${esc(ci.url)}" target="_blank" rel="noopener">✕ ${t('ciFail')}</a>`;
  }

  function renderSubbarFilters(actorMap) {
    const el = document.getElementById('actor-filters');
    if (!el) return;
    const actors = Object.values(actorMap);
    const pills = [
      `<span class="filter-label">${t('filterLabel')}</span>`,
      `<button class="actor-pill ${state.filterActor === 'all' ? 'active' : ''}" data-a="all" type="button">${t('filterAll')}</button>`,
      `<button class="actor-pill ${state.filterActor === 'kind:agent' ? 'active' : ''}" data-a="kind:agent" type="button">${t('filterAgent')}</button>`,
      `<button class="actor-pill ${state.filterActor === 'kind:human' ? 'active' : ''}" data-a="kind:human" type="button">${t('filterHuman')}</button>`,
    ];
    for (const a of actors) {
      const active = state.filterActor === a.id ? 'active' : '';
      pills.push(
        `<button class="actor-pill ${active}" data-a="${esc(a.id)}" type="button">
          <span class="actor-dot" style="background:${esc(a.color || '#0284c7')}"></span>
          <span>${esc(a.display_name)}</span>
          <span class="actor-tag">${a.kind === 'agent' ? 'AI' : 'Human'}</span>
        </button>`
      );
    }
    el.innerHTML = pills.join('');
    el.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filterActor = btn.getAttribute('data-a') || 'all';
        renderDagScene(false);
      });
    });
  }

  function updateTrackTabsScroll() {
    const tabsEl = document.getElementById('track-tabs');
    const prevBtn = document.getElementById('tabs-prev');
    const nextBtn = document.getElementById('tabs-next');
    if (!tabsEl || !prevBtn || !nextBtn) return;
    const maxScroll = Math.max(0, tabsEl.scrollWidth - tabsEl.clientWidth);
    const overflowing = maxScroll > 2;
    prevBtn.classList.toggle('hidden', !overflowing || tabsEl.scrollLeft <= 2);
    nextBtn.classList.toggle('hidden', !overflowing || tabsEl.scrollLeft >= maxScroll - 2);
  }

  function renderTrackTabs() {
    const tabsEl = document.getElementById('track-tabs');
    const tracks = (state.data && state.data.tracks) || [];
    if (!tabsEl || !tracks.length) return;
    if (!tracks.find((x) => x.id === state.activeTrack)) {
      state.activeTrack = tracks[0].id;
    }
    tabsEl.innerHTML = tracks
      .map((tr) => {
        const mc = tr.milestone_counts || { done: 0, total: 0 };
        const active = tr.id === state.activeTrack ? 'active' : '';
        const shortName = tr.short_name || (tr.code === 'T0' ? 'EKR' : tr.code === 'T1' ? 'Goldbach' : tr.code === 'T2' ? 'Lattice Crypto' : tr.id);
        return `<button class="tab-btn ${active}" data-track="${esc(tr.id)}" role="tab" aria-selected="${active ? 'true' : 'false'}" type="button">
          <span>${esc(tr.code)} · ${esc(shortName)}</span>
          <span class="tab-count">${mc.done}/${mc.total}</span>
        </button>`;
      })
      .join('');
    tabsEl.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopPlay();
        state.activeTrack = btn.getAttribute('data-track');
        state.isLiveStep = true;
        state.selectedId = null;
        state.hoverId = null;
        renderTrackTabs();
        renderBriefing();
        renderPriorArtAppendix();
        renderDagScene(true);
      });
    });
    const activeBtn = tabsEl.querySelector('.tab-btn.active');
    requestAnimationFrame(() => {
      if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
        activeBtn.scrollIntoView({ behavior: 'auto', inline: 'nearest', block: 'nearest' });
      }
      updateTrackTabsScroll();
    });
    syncPromptUI();
  }

  function renderPriorArtAppendix() {
    const secEl = document.getElementById('prior-art-section');
    const gridEl = document.getElementById('prior-art-grid');
    const badgeEl = document.getElementById('prior-art-badge');
    const titleEl = document.getElementById('prior-art-title');
    if (!secEl || !gridEl || !state.data) return;
    const tracks = state.data.tracks || [];
    const track = tracks.find((x) => x.id === state.activeTrack) || tracks[0];
    const list = (track && track.community_prior_art) || [];
    if (!list.length) {
      secEl.classList.add('hidden');
      return;
    }
    secEl.classList.remove('hidden');
    const isZh = state.lang === 'zh';
    if (titleEl) {
      titleEl.textContent = isZh
        ? `${track.code} · ${track.short_name} 社区已有 Lean 4 / Mathlib4 可复用进展`
        : `${track.code} · ${track.short_name} Community Lean 4 / Mathlib4 Prior Art`;
    }
    if (badgeEl) {
      badgeEl.textContent = isZh
        ? `${list.length} 项公开参考 · 不计入本赛区提交`
        : `${list.length} external references · excluded from arena score`;
    }
    gridEl.innerHTML = list
      .map((pa) => {
        const stText = isZh ? pa.status_zh || pa.status : pa.status_en || pa.status;
        const pillCls = pa.status === 'verified' ? 'pill-verified' : pa.status === 'mathlib' ? 'pill-open' : 'pill-claimed';
        const nodesStr = (pa.mapped_nodes || []).length ? `→ ${(pa.mapped_nodes || []).join(' / ')}` : '';
        return `
          <article class="prior-art-card">
            <div class="prior-art-top">
              <a style="font-weight:700;font-size:13px;" href="${esc(pa.url)}" target="_blank" rel="noopener">${fmtMathHtml(priorArtDisp(pa))} ↗</a>
              <span class="pill ${pillCls}">${esc(stText)}</span>
            </div>
            <div class="prior-art-title">${fmtMathHtml(isZh ? pa.title_zh : pa.title_en)}</div>
            <div class="prior-art-desc">${fmtMathHtml(isZh ? pa.reusable_zh : pa.reusable_en)}</div>
            <div class="prior-art-meta">
              <span>${esc(pa.repo || '')}</span>
              <span>· ${esc(pa.toolchain || 'Lean 4')}</span>
              ${pa.stars ? `<span>· ★ ${Number(pa.stars).toLocaleString()}</span>` : ''}
              ${nodesStr ? `<span>· ${esc(nodesStr)}</span>` : ''}
            </div>
          </article>`;
      })
      .join('');
  }

  function renderDrawer(track, graph, snap, actorMap) {
    const el = document.getElementById('drawer');
    if (!el) return;
    const node =
      graph.nodes.find((x) => x.id === state.selectedId) ||
      graph.nodes.find((x) => snap.statusMap[x.id] === 'open') ||
      graph.nodes[0];

    if (!node) {
      el.innerHTML = `<div class="drawer-empty">${t('drawerHint')}</div>`;
      return;
    }
    state.selectedId = node.id;

    const st = snap.statusMap[node.id] || 'blocked';
    const ownerId = snap.ownerMap[node.id];
    const owner = ownerId ? actorMap[ownerId] : null;
    const traces = snap.tracesMap[node.id] || [];
    const rej = snap.rejectCount[node.id] || 0;
    const pillCls = `pill-${st}`;
    const fileUrl = node.file && track.repo_url ? `${track.repo_url}/blob/main/${node.file}` : null;

    const disp = nodeDisp(node, track);
    const nodeById = Object.fromEntries((graph.nodes || []).map((x) => [x.id, x]));
    const depsHtml = (node.depends_on || []).length
      ? (node.depends_on || [])
          .map((d) => {
            const dn = nodeById[d];
            const dLbl = dn ? `${d} · ${plainMath(nodeDisp(dn, track).title)}` : d;
            return `<button class="dep-jump-btn" data-jump="${esc(d)}" type="button">${esc(dLbl)}</button>`;
          })
          .join('')
      : `<span class="muted">${t('rootNone')}</span>`;

    const hasRed = (node.reductions || []).length > 0;
    const redExpanded = state.expandAllReductions && !state.collapsedReductionNodes.has(node.id);
    const redHtml = hasRed
      ? `<div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <div class="sec-label" style="margin:0;">${t('secRed')} (${node.reductions.length})</div>
            <button class="ctrl-btn" id="drawer-toggle-red" type="button">${redExpanded ? t('btnCollapseRed') : t('btnReductions')}</button>
          </div>
          ${node.reductions
            .map(
              (r) => `<div class="code-box" style="margin-bottom:6px;"><strong>◇ AND</strong> ${esc(r.decl)}\n→ ${(r.children || []).join(' ∧ ')}</div>`
            )
            .join('')}
        </div>`
      : '';

    const traceHtml = traces.length
      ? traces
          .map((tr) => {
            const a = tr.actor ? actorMap[tr.actor] : null;
            const titlePart = tr.url
              ? `<a class="trace-name" href="${esc(tr.url)}" target="_blank" rel="noopener">${esc(tr.name)} ↗</a>`
              : `<span class="trace-name">${esc(tr.name)}</span>`;
            const ciPart = tr.ci_url
              ? `<a href="${esc(tr.ci_url)}" target="_blank" rel="noopener">CI ↗</a>`
              : '';
            return `
              <div class="trace-span indent-${tr.indent || 0} ${tr.reject ? 'span-reject' : ''}">
                <div class="trace-top">
                  ${titlePart}
                  ${a ? `<span style="font-size:10.5px;font-weight:700;color:${esc(a.color)};white-space:nowrap;">${esc(a.display_name)} · ${a.kind === 'agent' ? 'AI' : 'Human'}</span>` : ''}
                </div>
                <div class="trace-meta">
                  <span>${esc(tr.meta || '')}</span>
                  ${ciPart}
                </div>
              </div>`;
          })
          .join('')
      : `<div style="font-size:12px;color:var(--ink-3);">${t('noTraces')}</div>`;

    const stLabel =
      window.MathFolioRenderer && window.MathFolioRenderer.statusLabel
        ? window.MathFolioRenderer.statusLabel(st, state.lang)
        : st.toUpperCase();

    const drawerContextHtml =
      window.MathFolioRenderer && window.MathFolioRenderer.renderContextCardHtml
        ? window.MathFolioRenderer.renderContextCardHtml(node.context || track.context, state.lang, 'drawer')
        : '';

    el.innerHTML = `
      <div class="drawer-head">
        <div class="drawer-id-row">
          <span class="drawer-id">${esc(track.code)} · ${esc(node.id)}</span>
          <div style="display:flex;align-items:center;gap:6px;">
            <span class="pill ${pillCls}">${esc(stLabel)}</span>
            <button class="drawer-close-btn" id="drawer-close-btn" type="button" aria-label="Close">✕</button>
          </div>
        </div>
        <h3 class="drawer-title">${fmtMathHtml(disp.title)}</h3>
        ${disp.formula ? `<div class="drawer-formula">${fmtMathHtml(disp.formula)}</div>` : ''}
      </div>

      ${drawerContextHtml}

      <div>
        <div class="sec-label">${t('secMeta')}</div>
        <div class="meta-kv">
          <div class="meta-k">${t('metaOwner')}</div>
          <div class="meta-v">${owner ? `<span style="color:${esc(owner.color)};font-weight:700;">●</span> ${esc(owner.display_name)} (${owner.kind === 'agent' ? 'AI Agent' : 'Human'})` : t('unclaimed')}</div>
          <div class="meta-k">${t('metaDeps')}</div>
          <div class="meta-v">${depsHtml}</div>
          <div class="meta-k">${t('metaAxioms')}</div>
          <div class="meta-v">${st === 'verified' ? 'propext, Classical.choice, Quot.sound ✓' : t('axiomsPending')}</div>
          <div class="meta-k">${t('metaAntiCheat')}</div>
          <div class="meta-v">${rej > 0 ? `<span style="color:var(--rose);font-weight:700;">${state.lang === 'zh' ? `拦截 ${rej} 次` : `${rej} blocked`}</span>` : (state.lang === 'zh' ? '0 次违规' : '0 violations')}</div>
          ${node.verified_pr ? `<div class="meta-k">${t('metaPr')}</div><div class="meta-v"><a href="${esc(track.repo_url)}/pull/${node.verified_pr}" target="_blank" rel="noopener">PR #${node.verified_pr} (${esc(node.verified_commit || '')}) ↗</a></div>` : ''}
        </div>
      </div>

      ${redHtml}

      <div>
        <div class="sec-label">${t('secTrace')} (${traces.length})</div>
        <div class="trace-list">${traceHtml}</div>
      </div>

      <div>
        <div class="sec-label">${t('secSpec')}</div>
        ${node.file ? `<div class="drawer-file" style="margin-bottom:6px;">${fileUrl && !String(node.file).startsWith('/') ? `<a href="${esc(fileUrl)}" target="_blank" rel="noopener">${esc(node.file)} ↗</a>` : esc(node.file)}</div>` : ''}
        <div class="code-box">${esc(node.target_prop || (node.declarations || []).join('\n') || '—')}</div>
      </div>
    `;

    el.querySelectorAll('.dep-jump-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-jump');
        if (targetId) {
          state.selectedId = targetId;
          renderDagScene(false);
        }
      });
    });

    const closeBtn = el.querySelector('#drawer-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => syncMobileSheet(false));
    }

    const toggleRedBtn = document.getElementById('drawer-toggle-red');
    if (toggleRedBtn) {
      toggleRedBtn.addEventListener('click', () => {
        if (!state.expandAllReductions) {
          state.expandAllReductions = true;
          state.collapsedReductionNodes.delete(node.id);
        } else if (state.collapsedReductionNodes.has(node.id)) {
          state.collapsedReductionNodes.delete(node.id);
        } else {
          state.collapsedReductionNodes.add(node.id);
        }
        renderDagScene(true);
      });
    }
  }

  function renderFallbackList(track, graph, snap, actorMap) {
    const listEl = document.getElementById('fallback-list');
    const svgEl = document.getElementById('dag-svg');
    if (!listEl || !svgEl) return;

    if (state.viewMode !== 'list') {
      listEl.classList.add('hidden');
      svgEl.classList.remove('hidden');
      return;
    }
    svgEl.classList.add('hidden');
    listEl.classList.remove('hidden');

    const nodeById = Object.fromEntries((graph.nodes || []).map((x) => [x.id, x]));
    listEl.innerHTML = graph.nodes
      .filter((n) => n.kind !== 'reduction_gate')
      .map((n) => {
        const st = snap.statusMap[n.id] || 'blocked';
        const owner = snap.ownerMap[n.id] ? actorMap[snap.ownerMap[n.id]] : null;
        const sel = state.selectedId === n.id ? 'selected' : '';
        const disp = nodeDisp(n, track);
        const stLabel =
          window.MathFolioRenderer && window.MathFolioRenderer.statusLabel
            ? window.MathFolioRenderer.statusLabel(st, state.lang)
            : st.toUpperCase();
        const depNames = (n.depends_on || []).map((d) => {
          const dn = nodeById[d];
          return dn ? `${d} ${plainMath(nodeDisp(dn, track).title)}` : d;
        });
        const depSummary = depNames.length
          ? `${state.lang === 'zh' ? '前置：' : 'Requires: '}${depNames.join(' · ')}`
          : state.lang === 'zh'
          ? '起始引理（无前置）'
          : 'Root Lemma';
        const ctx = n.context || track.context;
        const valText = ctx ? (state.lang === 'zh' ? ctx.value_zh || ctx.value_en : ctx.value_en || ctx.value_zh) : '';
        const firstSp = ctx && Array.isArray(ctx.sciencepedia) && ctx.sciencepedia[0] ? ctx.sciencepedia[0] : null;
        const spBadge = firstSp
          ? `<a class="list-sp-link" href="${esc(firstSp.url)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">SciencePedia · ${fmtMathHtml(state.lang === 'zh' ? firstSp.label_zh : firstSp.label_en)} ↗</a>`
          : '';
        return `
          <div class="list-node-card ${st} ${sel}" data-id="${esc(n.id)}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong class="mono">${esc(track.code)} · ${esc(n.id)}</strong>
              <span class="pill pill-${st}">${esc(stLabel)}</span>
            </div>
            <div style="font-family:var(--font-serif);font-weight:700;font-size:14.5px;color:var(--ink);">${fmtMathHtml(disp.title)}</div>
            <div class="math-expr" style="font-size:12px;color:var(--ink-2);line-height:1.4;">${fmtMathHtml(disp.formula)}</div>
            ${valText ? `<div class="list-value-teaser">${fmtMathHtml(valText)}</div>` : ''}
            ${spBadge ? `<div>${spBadge}</div>` : ''}
            <div style="display:flex;justify-content:space-between;gap:8px;font-size:11px;color:var(--ink-3);margin-top:auto;padding-top:4px;">
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(depSummary)}</span>
              <span style="flex-shrink:0;">${owner ? esc(owner.display_name) : ''}</span>
            </div>
          </div>`;
      })
      .join('');

    listEl.querySelectorAll('.list-node-card').forEach((card) => {
      card.addEventListener('click', () => {
        state.selectedId = card.getAttribute('data-id');
        if (isMobileViewport()) syncMobileSheet(true);
        renderDagScene(false);
      });
    });
  }

  async function renderDagScene(shouldRefit) {
    const d = state.data;
    if (!d) return;
    const tracks = d.tracks || [];
    const track = tracks.find((x) => x.id === state.activeTrack) || tracks[0];
    if (!track) return;

    const graph = ensureTrackGraph(track);
    const actorMap = getActorMap();
    const events = graph.events || [];
    const maxStep = Math.max(0, events.length - 1);
    if (state.isLiveStep || state.step > maxStep) {
      state.step = maxStep;
      state.isLiveStep = true;
    }

    // Update top track ribbon & Playground link
    const isZh = state.lang === 'zh';
    document.getElementById('ribbon-code').textContent = track.code;
    document.getElementById('ribbon-title').innerHTML = fmtMathHtml(isZh ? track.title_zh : track.title_en);
    document.getElementById('ribbon-toolchain').textContent = track.lean_toolchain || 'lean4:v4.34.1';
    document.getElementById('ribbon-ci').innerHTML = (!track.repo_url && !track.main_ci)
      ? `<span class="pill pill-open">${track.tier === 'blueprint' ? (isZh ? '现代密码学 Lean 4 蓝图' : 'Crypto Lean 4 Blueprint') : 'Playground Exact Verifier'}</span>`
      : renderCiBadge(track.main_ci);
    const repoLink = document.getElementById('ribbon-repo');
    if (track.repo_url) {
      repoLink.href = track.repo_url;
      repoLink.style.display = '';
    } else {
      repoLink.style.display = 'none';
    }
    const pgRibbonLink = document.getElementById('ribbon-pg');
    if (track.playground_url) {
      pgRibbonLink.href = track.playground_url;
      pgRibbonLink.style.display = '';
      document.getElementById('top-pg-link').href = track.playground_url;
    } else {
      pgRibbonLink.style.display = 'none';
      document.getElementById('top-pg-link').href = 'https://play.bohrium.com/challenges';
    }

    // Enable/disable AND-reduction button based on whether track has reductions
    const hasAnyReduction = graph.nodes.some((n) => n.kind === 'reduction_gate');
    const rbtn = document.getElementById('reductions-toggle');
    if (rbtn) {
      rbtn.disabled = !hasAnyReduction;
      rbtn.style.opacity = hasAnyReduction ? '1' : '0.5';
      rbtn.title = hasAnyReduction ? 'Toggle AND reduction sublemmas' : 'No active AND reductions in this track yet';
      rbtn.classList.toggle('active', hasAnyReduction && state.expandAllReductions);
    }

    renderSubbarFilters(actorMap);
    const snap = computeReplaySnapshot(graph, state.step);
    const { visibleNodes, visibleEdges } = getVisibleGraphElements(graph);

    // Floating HUD stats
    const realNodes = visibleNodes.filter((n) => n.kind !== 'reduction_gate');
    const verifiedCnt = realNodes.filter((n) => snap.statusMap[n.id] === 'verified').length;
    const openCnt = realNodes.filter((n) => snap.statusMap[n.id] === 'open').length;
    const activeAgentCnt = new Set(
      realNodes
        .flatMap((n) => [...(snap.actorsMap[n.id] || [])])
        .filter((aid) => (actorMap[aid] && actorMap[aid].kind === 'agent') || String(aid).startsWith('agent:'))
    ).size;
    const shieldCnt = realNodes.reduce((acc, n) => acc + (snap.rejectCount[n.id] || 0), 0);

    const pgStats = track.playground || {};
    const pgChip =
      (pgStats.total_attempts || 0) > 0
        ? `<div class="hud-chip" title="Channel B Playground scored attempts (GitHub DAG updates after PR merge)"><span class="hud-k">Playground</span><span class="hud-v" style="color:var(--emerald)">${pgStats.scored_attempts || 0}/${pgStats.total_attempts} · ${pgStats.best_score || 0}/100</span></div>`
        : '';

    document.getElementById('hud-stats').innerHTML = `
      <div class="hud-chip"><span class="hud-k">${t('hudVerified')}</span><span class="hud-v" style="color:var(--emerald)">${verifiedCnt}/${realNodes.length}</span></div>
      <div class="hud-chip"><span class="hud-k">${t('hudFrontier')}</span><span class="hud-v" style="color:var(--sky)">${openCnt}</span></div>
      <div class="hud-chip"><span class="hud-k">${t('hudAgents')}</span><span class="hud-v" style="color:var(--violet)">${activeAgentCnt}</span></div>
      <div class="hud-chip"><span class="hud-k">${t('hudShield')}</span><span class="hud-v" style="color:var(--rose)">⊗ ${shieldCnt}</span></div>
      ${pgChip}
    `;

    // Timeline Footer
    const ev = events[snap.step] || events[0] || { summary: '—', ts: '' };
    document.getElementById('event-caption').textContent = isZh ? ev.summary : ev.summary_en || ev.summary;
    document.getElementById('event-ts').textContent = `${fmtShortTime(ev.ts)}${ev.ts ? ' · ' : ''}Step ${snap.step} / ${snap.maxStep}`;
    const slider = document.getElementById('time-slider');
    slider.max = snap.maxStep;
    slider.value = snap.step;
    document.getElementById('step-live').classList.toggle('active', snap.isLatest);

    // View Mode Switching: Archival Folio Tree vs Blueprint DAG vs Fallback List
    const wrapEl = document.getElementById('canvas-wrap');
    const drawerEl = document.getElementById('drawer');
    const folioHost = document.getElementById('folio-embed-host');
    const dagSvg = document.getElementById('dag-svg');
    const listEl = document.getElementById('fallback-list');
    const hudTop = wrapEl ? wrapEl.querySelector('.canvas-hud-top') : null;
    const hudCtrls = wrapEl ? wrapEl.querySelector('.hud-controls') : null;
    const hudHint = wrapEl ? wrapEl.querySelector('.canvas-hint') : null;

    document.body.classList.toggle('mode-folio', state.viewMode === 'folio');
    document.body.classList.toggle('mode-dag', state.viewMode === 'dag');
    document.body.classList.toggle('mode-list', state.viewMode === 'list');
    wrapEl?.classList.toggle('dag-mode-mobile', state.viewMode === 'dag');
    wrapEl?.classList.toggle('list-mode-mobile', state.viewMode === 'list');
    const mobFolioLink = document.getElementById('mobile-folio-link');
    if (mobFolioLink) mobFolioLink.href = `/folio?track=${encodeURIComponent(track.id)}`;

    if (state.viewMode === 'folio' && window.MathFolioRenderer) {
      wrapEl?.classList.add('folio-mode');
      drawerEl?.classList.add('folio-drawer');
      folioHost?.classList.remove('hidden');
      dagSvg?.classList.add('hidden');
      listEl?.classList.add('hidden');
      hudTop?.classList.add('hidden');
      hudCtrls?.classList.add('hidden');
      hudHint?.classList.add('hidden');

      const trackIdx = Math.max(0, tracks.findIndex((x) => x.id === track.id));
      const fMeta = window.MathFolioRenderer.getTrackFolioMeta(track, trackIdx);
      const numEl = document.getElementById('embed-folio-numeral');
      const titleEl = document.getElementById('embed-folio-title');
      const edEl = document.getElementById('embed-folio-edition');
      const fullLink = document.getElementById('embed-folio-full');
      if (numEl) numEl.textContent = fMeta.numeral;
      if (titleEl) titleEl.innerHTML = fmtMathHtml(isZh ? track.title_zh : track.title_en);
      const tcRaw = String(track.lean_toolchain || 'LEAN 4.34.1');
      const tcLabel = tcRaw.includes('v4.')
        ? `LEAN ${tcRaw.split('v').pop()}`
        : tcRaw.includes('FWHT')
        ? 'EXACT FWHT'
        : tcRaw.toLowerCase().includes('blueprint')
        ? 'LEAN 4 BLUEPRINT'
        : tcRaw.toUpperCase();
      if (edEl) edEl.innerHTML = `${fmtMathHtml(fMeta.symbol)} · ${tcLabel} · FORMAL PROOF FOLIO`;
      if (fullLink) fullLink.href = `/folio?track=${encodeURIComponent(track.id)}`;

      const fSvg = document.getElementById('folio-embed-svg');
      const fWrap = document.getElementById('folio-embed-svg-wrap');
      if (fWrap && fSvg && window.MathFolioRenderer.attachFolioViewport) {
        state.folioVp = window.MathFolioRenderer.attachFolioViewport(fWrap, fSvg);
      }
      const layoutBtn = document.getElementById('embed-f-layout');
      if (layoutBtn) {
        const curIsPortrait =
          state.folioLayoutMode === 'portrait' ||
          (state.folioLayoutMode !== 'landscape' && window.innerWidth < 700);
        layoutBtn.textContent = curIsPortrait ? (isZh ? '横版' : 'Wide') : (isZh ? '竖版' : 'Tall');
        layoutBtn.classList.toggle('active', !curIsPortrait);
      }

      const renderTreePass = () => {
        window.MathFolioRenderer.renderFolioTree(fSvg, {
          track,
          graph,
          snapshot: snap,
          selectedId: state.selectedId,
          hoverId: state.hoverId,
          filterActor: state.filterActor,
          actorMap,
          lang: state.lang,
          layoutMode: state.folioLayoutMode,
          onSelectNode: (nid) => {
            const nextId = nid === state.selectedId ? null : nid;
            state.selectedId = nextId;
            syncMobileSheet(Boolean(nextId));
            renderDagScene(false);
          },
          onHoverNode: (nid) => {
            if (state.hoverId === nid) return;
            state.hoverId = nid;
            renderTreePass();
          },
          onShowTooltip: showFolioTooltip,
          onHideTooltip: hideFolioTooltip,
        });
      };
      renderTreePass();

      window.MathFolioRenderer.renderFolioSidebar(drawerEl, {
        track,
        graph,
        snapshot: snap,
        selectedId: state.selectedId,
        actorMap,
        lang: state.lang,
        dashboardHref: null,
        onSelectNode: (nid) => {
          state.selectedId = nid;
          syncMobileSheet(Boolean(nid));
          renderDagScene(false);
        },
      });
      syncMobileSheet(Boolean(state.selectedId));

      const m = window.MathFolioRenderer.computeTrackMetrics(track, graph, snap);
      const ratio = m.totalNodes > 0 ? m.verifiedCount / m.totalNodes : 0;
      const visualPct = Math.max(12, Math.min(92, (ratio > 0 ? ratio : 0.18) * 78));
      const fFill = document.getElementById('embed-folio-fill');
      const fDot = document.getElementById('embed-folio-dot');
      const fCap = document.getElementById('embed-folio-cap');
      if (fFill) fFill.style.width = `${visualPct.toFixed(1)}%`;
      if (fDot) fDot.style.left = `${visualPct.toFixed(1)}%`;
      if (fCap) fCap.textContent = `${track.code} · ${m.verifiedCount}/${m.totalNodes} VERIFIED · ${m.earnedPoints}/${m.totalPoints} PT`;
      return;
    }

    // Restore standard Blueprint DAG / List UI
    wrapEl?.classList.remove('folio-mode');
    drawerEl?.classList.remove('folio-drawer');
    folioHost?.classList.add('hidden');
    hudTop?.classList.remove('hidden');
    hudCtrls?.classList.remove('hidden');
    hudHint?.classList.remove('hidden');

    // Drawer & Fallback List
    renderDrawer(track, graph, snap, actorMap);
    renderFallbackList(track, graph, snap, actorMap);

    // Instant 0ms topological render first (prevents blank canvas while lazy ELKjs Worker downloads),
    // then upgrade smoothly to ELKjs orthogonal layout once ready.
    const cacheKey = `${track.id}|${visibleNodes.map((n) => n.id).join(',')}|${visibleEdges.map((e) => `${e.from}>${e.to}`).join(',')}`;
    const token = ++state.layoutToken;
    const badgeEl = document.getElementById('layout-engine-badge');
    if (!state.layoutCache.has(cacheKey)) {
      const quickLayout = computeFallbackLayout(visibleNodes, visibleEdges);
      if (badgeEl) badgeEl.textContent = 'Topo → ELKjs…';
      if (shouldRefit) fitViewToLayout(quickLayout);
      drawSvgGraph(visibleNodes, visibleEdges, quickLayout, snap, actorMap, track);
    }

    const layout = await computeElkLayout(cacheKey, visibleNodes, visibleEdges);
    if (token !== state.layoutToken) return; // superseded by newer render

    if (badgeEl) badgeEl.textContent = layout.engine;

    if (shouldRefit) {
      fitViewToLayout(layout);
    }

    drawSvgGraph(visibleNodes, visibleEdges, layout, snap, actorMap, track);
  }

  function drawSvgGraph(nodes, edges, layout, snap, actorMap, track) {
    const edgesLayer = document.getElementById('edges-layer');
    const nodesLayer = document.getElementById('nodes-layer');
    if (!edgesLayer || !nodesLayer) return;

    const activeCone = state.hoverId ? getCone(state.hoverId, edges) : null;
    const pos = layout.positions || {};

    // Render Edges
    edgesLayer.innerHTML = edges
      .map((e) => {
        const pa = pos[e.from];
        const pb = pos[e.to];
        if (!pa || !pb) return '';

        const sec = !e.ghost ? layout.edgeSections[`${e.from}->${e.to}`] : null;
        let dPath = '';
        if (sec) {
          dPath = roundedOrthoPath(sec);
        } else {
          const x1 = pa.x + pa.width;
          const y1 = pa.y + pa.height / 2;
          const x2 = pb.x;
          const y2 = pb.y + pb.height / 2;
          const dx = Math.max(36, Math.abs(x2 - x1) * 0.48);
          dPath = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
        }

        const fromSt = snap.statusMap[e.from];
        const toSt = snap.statusMap[e.to];
        const isVer = fromSt === 'verified';
        const isFrontierEdge = state.frontierHighlight && isVer && toSt === 'open' && !e.ghost;
        const isClaimFlow = isVer && toSt === 'claimed' && !e.ghost;
        const isRed = e.kind === 'reduction_child' || e.kind === 'reduction_target';

        const cls = ['edge-path'];
        if (isRed) cls.push('reduction');
        if (isVer && !e.ghost) cls.push('verified');
        if (isFrontierEdge) cls.push('frontier');
        if (isClaimFlow) cls.push('active-flow');
        if (e.ghost) cls.push('ghost');

        if (activeCone) {
          if (activeCone.has(e.from) && activeCone.has(e.to) && !e.ghost) cls.push('highlight');
          else cls.push('dimmed');
        } else if (state.filterActor !== 'all') {
          const mA = matchesActorFilter(e.from, snap, actorMap);
          const mB = matchesActorFilter(e.to, snap, actorMap);
          if (!mA && !mB) cls.push('dimmed');
        }

        const marker = isClaimFlow
          ? 'url(#arr-amb)'
          : isFrontierEdge
          ? 'url(#arr-sky)'
          : isVer && !e.ghost
          ? 'url(#arr-ver)'
          : isRed
          ? 'url(#arr-red)'
          : 'url(#arr-def)';

        return `<path class="${cls.join(' ')}" d="${dPath}" marker-end="${marker}" />`;
      })
      .join('');

    // Render Nodes
    nodesLayer.innerHTML = nodes
      .map((n) => {
        const p = pos[n.id];
        if (!p) return '';
        const st = snap.statusMap[n.id] || 'blocked';
        const col = colorsFor(st);
        const ownerId = snap.ownerMap[n.id];
        const owner = ownerId ? actorMap[ownerId] : null;
        const rej = snap.rejectCount[n.id] || 0;

        let dim = false;
        if (activeCone && !activeCone.has(n.id)) dim = true;
        if (state.filterActor !== 'all' && !matchesActorFilter(n.id, snap, actorMap)) dim = true;

        const selCls = state.selectedId === n.id ? 'selected' : '';
        const dimCls = dim ? 'dimmed' : '';

        // Diamond AND Reduction Gate
        if (n.kind === 'reduction_gate') {
          const cx = p.x + p.width / 2;
          const cy = p.y + p.height / 2;
          const r = Math.min(p.width, p.height) / 2;
          const pts = `${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`;
          return `
            <g class="node-g ${selCls} ${dimCls}" data-id="${esc(n.id)}">
              <polygon class="node-rect" points="${pts}" fill="${col.fill}" stroke="${col.stroke}" stroke-width="2" />
              <text x="${cx}" y="${cy - 2}" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="800" fill="${col.text}">AND</text>
              <text x="${cx}" y="${cy + 11}" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--ink-2)">reduce</text>
            </g>`;
        }

        const isSub = n.kind === 'sublemma';
        const isMain = n.kind === 'main_theorem';
        const rx = isSub ? 14 : 8;
        const strokeDash = isSub ? '4 2' : 'none';

        let pulse = '';
        if (st === 'claimed') {
          pulse = `<rect class="pulse-ring-amber" x="${p.x - 3}" y="${p.y - 3}" width="${p.width + 6}" height="${p.height + 6}" rx="${rx + 2}" />`;
        } else if (st === 'open' && state.frontierHighlight) {
          pulse = `<rect class="pulse-ring-sky" x="${p.x - 2.5}" y="${p.y - 2.5}" width="${p.width + 5}" height="${p.height + 5}" rx="${rx + 2}" />`;
        }

        const disp = nodeDisp(n, track);
        const titleMaxW = p.width - 24;
        const shortTitle = truncVis(disp.title, titleMaxW, 12.6);
        const shortFormula = truncVis(disp.formula, titleMaxW, 10.6);
        const footerY = p.y + p.height - 10;
        const dividerY = p.y + p.height - 25;
        const stBadgeText =
          window.MathFolioRenderer && window.MathFolioRenderer.statusLabel
            ? (st === 'verified' ? '✓ ' : '') + window.MathFolioRenderer.statusLabel(st, state.lang)
            : col.badge;

        const ownerBadge = owner
          ? `<circle cx="${p.x + 14}" cy="${footerY - 3.5}" r="4.2" fill="${esc(owner.color)}" />
             <text x="${p.x + 23}" y="${footerY}" font-family="var(--font-sans)" font-size="10.2" font-weight="600" fill="var(--ink-2)">${esc(owner.display_name)} · ${owner.kind === 'agent' ? 'AI' : 'Human'}</text>`
          : `<text x="${p.x + 12}" y="${footerY}" font-family="var(--font-sans)" font-size="10" fill="var(--ink-3)">${esc(st === 'open' ? t('readyToClaim') : t('waitingDeps'))}</text>`;

        const rejBadge =
          rej > 0
            ? `<g transform="translate(${p.x + p.width - 42}, ${p.y - 10})">
                 <rect width="40" height="18" rx="9" fill="var(--rose)" />
                 <path d="M 10 4.5 L 15 6.2 L 15 9.8 C 15 12.2 12.8 13.8 10 14.6 C 7.2 13.8 5 12.2 5 9.8 L 5 6.2 Z" fill="none" stroke="#fff" stroke-width="1.35" stroke-linejoin="round" />
                 <text x="26" y="12.5" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="#fff">×${rej}</text>
               </g>`
            : '';

        const prCount = (n.pr_refs || []).length;
        const prPill =
          prCount > 0
            ? `<text x="${p.x + p.width - 10}" y="${footerY}" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" fill="var(--ink-3)">${prCount} PR</text>`
            : '';

        return `
          <g class="node-g ${selCls} ${dimCls}" data-id="${esc(n.id)}">
            ${pulse}
            <rect class="node-rect" x="${p.x}" y="${p.y}" width="${p.width}" height="${p.height}" rx="${rx}"
                  fill="${col.fill}" stroke="${col.stroke}" stroke-width="${isMain ? 2.4 : 1.7}" stroke-dasharray="${strokeDash}" />
            <text x="${p.x + 12}" y="${p.y + 19}" font-family="var(--font-mono)" font-size="11.2" font-weight="800" fill="${col.text}">${isMain ? '★ ' : ''}${esc(n.id)}</text>
            <text x="${p.x + p.width - 10}" y="${p.y + 19}" text-anchor="end" font-family="var(--font-sans)" font-size="10" font-weight="700" fill="${col.text}">${esc(stBadgeText)}</text>
            <text class="dag-node-title" data-math="${esc(shortTitle)}" x="${p.x + 12}" y="${p.y + 40}" font-family="var(--font-serif)" font-size="12.6" font-weight="700" fill="var(--ink)">${esc(plainMath(shortTitle))}</text>
            <text class="dag-node-formula" data-math="${esc(shortFormula)}" x="${p.x + 12}" y="${p.y + 57}" font-family="var(--font-math)" font-size="10.6" font-weight="500" fill="var(--ink-2)">${esc(plainMath(shortFormula))}</text>
            <line x1="${p.x + 10}" y1="${dividerY}" x2="${p.x + p.width - 10}" y2="${dividerY}" stroke="var(--border)" />
            ${ownerBadge}
            ${prPill}
            ${rejBadge}
          </g>`;
      })
      .join('');

    if (window.MathFolioRenderer && window.MathFolioRenderer.appendSvgMath) {
      nodesLayer.querySelectorAll('.dag-node-title').forEach((el) => {
        window.MathFolioRenderer.appendSvgMath(el, el.getAttribute('data-math') || '', 12.6);
      });
      nodesLayer.querySelectorAll('.dag-node-formula').forEach((el) => {
        window.MathFolioRenderer.appendSvgMath(el, el.getAttribute('data-math') || '', 10.6);
      });
    }

    nodesLayer.querySelectorAll('.node-g').forEach((g) => {
      g.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.selectedId = g.getAttribute('data-id');
        if (isMobileViewport()) syncMobileSheet(true);
        renderDagScene(false);
      });
      g.addEventListener('mouseenter', () => {
        state.hoverId = g.getAttribute('data-id');
        drawSvgGraph(nodes, edges, layout, snap, actorMap, track);
      });
      g.addEventListener('mouseleave', () => {
        state.hoverId = null;
        drawSvgGraph(nodes, edges, layout, snap, actorMap, track);
      });
    });

    applyViewportTransform();
  }

  function renderAppendix() {
    const d = state.data;
    if (!d) return;
    const actorMap = getActorMap();
    const sum = d.summary || {};

    document.getElementById('kpi-tracks').textContent = sum.track_count ?? 0;
    document.getElementById('kpi-milestones').textContent = `${sum.done_milestones ?? 0} / ${sum.total_milestones ?? 0}`;
    document.getElementById('kpi-ci').textContent = `${sum.ci_passed ?? 0} ✓ · ${sum.ci_rejected_or_failed ?? 0} ✕`;
    document.getElementById('kpi-authors').textContent = `${sum.actor_count ?? sum.contributor_count ?? 0} (${sum.agent_actor_count ?? 0} AI)`;
    document.getElementById('kpi-updated').textContent = `Updated ${fmtTime(d.generated_at)} UTC`;
    document.getElementById('sync-status').textContent = 'LIVE';

    // Leaderboard
    const lbBody = document.getElementById('leaderboard-body');
    const lb = d.leaderboard || [];
    if (!lb.length) {
      lbBody.innerHTML = `<tr class="lb-empty-row"><td colspan="7" class="muted center">—</td></tr>`;
    } else {
      lbBody.innerHTML = lb
        .map((u) => {
          const isPgOnly = Array.isArray(u.channels) && u.channels.includes('playground') && !u.channels.includes('github');
          const initial = esc((u.login || '?').slice(0, 1).toUpperCase());
          const avatarHtml = `<span class="avatar" data-avatar-src="${esc(u.avatar_url || '')}" style="display:inline-flex;align-items:center;justify-content:center;background:${esc(u.color || '#0284c7')};color:#fff;font-weight:700;font-size:11px;overflow:hidden;flex-shrink:0;">${initial}</span>`;
          const pgPill =
            (u.playground_attempts || 0) > 0
              ? `<span class="pill pill-open" title="Channel B Playground best score">PG ${u.playground_best_score || 0}/100</span>`
              : '';
          return `
          <tr>
            <td class="mono lb-rank"><strong>#${u.rank}</strong></td>
            <td class="lb-user">
              <a class="user-cell" href="${esc(u.profile_url || '#')}" target="_blank" rel="noopener">
                ${avatarHtml}
                <span class="user-name">${esc(u.login)}</span>
                <span class="pill pill-muted">${u.kind === 'agent' ? 'AI' : isPgOnly ? 'Playground' : 'Human'}</span>
                ${pgPill}
              </a>
            </td>
            <td class="lb-tracks">${(u.tracks || []).map((c) => `<span class="pill pill-muted">${esc(c)}</span>`).join(' ')}</td>
            <td class="mono lb-stat lb-stat-nodes" data-label="${esc(t('colMilestones'))}">${u.verified_milestones}</td>
            <td class="mono lb-stat lb-stat-prs" data-label="${esc(t('colPrs'))}">${u.merged_prs}</td>
            <td class="mono lb-stat lb-stat-ci" data-label="${esc(t('colCi'))}">${u.passed_runs}${u.playground_attempts ? ` / PG:${u.playground_attempts}` : ''}</td>
            <td class="mono lb-score"><strong style="color:var(--emerald)">${u.points}</strong></td>
          </tr>`;
        })
        .join('');
      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              const holder = entry.target;
              const src = holder.getAttribute('data-avatar-src');
              obs.unobserve(holder);
              if (!src) continue;
              const img = new Image();
              img.className = 'avatar';
              img.alt = '';
              img.decoding = 'async';
              img.onload = () => holder.replaceWith(img);
              img.src = src;
            }
          },
          { rootMargin: '0px' }
        );
        lbBody.querySelectorAll('[data-avatar-src]').forEach((el) => {
          if (el.getAttribute('data-avatar-src')) obs.observe(el);
        });
      }
    }

    // Submissions / PRs + Channel B Playground Attempts
    const subEl = document.getElementById('submissions-list');
    const subs = d.submissions || [];
    if (!subs.length) {
      subEl.innerHTML = `<div class="muted center">${t('noSubs')}</div>`;
    } else {
      subEl.innerHTML = subs
        .map((s) => {
          if (s.channel === 'playground') {
            const scoreVal = s.score ?? 0;
            const scoreBadge =
              s.state === 'scored' && scoreVal > 0
                ? `<span class="pill pill-verified">✓ ${scoreVal}/100</span>`
                : s.ci_status === 'running'
                ? `<span class="pill pill-claimed">● ${esc(s.state || 'running')}</span>`
                : `<span class="pill pill-reject">✕ ${scoreVal}/100</span>`;
            const act = s.actor_id ? actorMap[s.actor_id] : null;
            const agentTag = act && act.kind === 'agent'
              ? `<span style="color:${esc(act.color)};font-weight:700;">● ${esc(act.display_name)} (AI)</span>`
              : '';
            return `
              <div class="feed-item">
                <div class="feed-top">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="pill pill-open">${esc(s.track_code)} · PG #${esc(s.attempt_id)}</span>
                    <span class="pill pill-muted">Channel B · Playground</span>
                  </div>
                  <div style="display:flex;gap:5px;flex-wrap:wrap;">
                    ${scoreBadge}
                  </div>
                </div>
                <a class="feed-title" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>
                <div class="feed-meta">
                  <span><strong>${esc(s.author)}</strong></span>
                  ${agentTag}
                  <span>${fmtTime(s.updated_at)}</span>
                </div>
              </div>`;
          }
          let ciBadge = `<span class="pill pill-muted">PENDING</span>`;
          if (s.is_anticheat_test && s.ci_status === 'fail') {
            ciBadge = `<span class="pill pill-reject">⊗ ${t('antiCheatBlocked')}</span>`;
          } else if (s.ci_status === 'pass') {
            ciBadge = `<span class="pill pill-verified">✓ ${t('ciPass')}</span>`;
          } else if (s.ci_status === 'fail') {
            ciBadge = `<span class="pill pill-reject">✕ ${t('ciFail')}</span>`;
          } else if (s.ci_status === 'running') {
            ciBadge = `<span class="pill pill-claimed">● ${t('ciRunning')}</span>`;
          }
          const stBadge =
            s.state === 'merged'
              ? `<span class="pill pill-verified">${t('merged')}</span>`
              : s.state === 'closed'
              ? `<span class="pill pill-muted">${t('closed')}</span>`
              : `<span class="pill pill-open">${t('open')}</span>`;
          const act = s.actor_id ? actorMap[s.actor_id] : null;
          const actorTag = act
            ? `<span style="color:${esc(act.color)};font-weight:700;">● ${esc(act.display_name)} (${act.kind === 'agent' ? 'AI' : 'Human'})</span>`
            : `<span>@${esc(s.author)}</span>`;
          const nodeChips = (s.milestone_ids || [])
            .map(
              (mid) =>
                `<button class="dep-jump-btn jump-from-pr" data-repo="${esc(s.repo)}" data-node="${esc(mid)}" type="button">${esc(mid)}</button>`
            )
            .join('');

          return `
            <div class="feed-item">
              <div class="feed-top">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span class="pill pill-open">${esc(s.track_code)} #${s.number}</span>
                  ${nodeChips}
                </div>
                <div style="display:flex;gap:5px;flex-wrap:wrap;">
                  ${stBadge}
                  ${s.ci_url ? `<a href="${esc(s.ci_url)}" target="_blank" rel="noopener">${ciBadge}</a>` : ciBadge}
                </div>
              </div>
              <a class="feed-title" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>
              <div class="feed-meta">
                ${actorTag}
                <span>${esc(s.head_branch || '')}</span>
                <span>${esc(s.head_sha || '')}</span>
                <span>${fmtTime(s.updated_at)}</span>
              </div>
            </div>`;
        })
        .join('');

      subEl.querySelectorAll('.jump-from-pr').forEach((btn) => {
        btn.addEventListener('click', () => {
          const repo = btn.getAttribute('data-repo');
          const mid = btn.getAttribute('data-node');
          if (repo) state.activeTrack = repo;
          if (mid) state.selectedId = mid;
          state.isLiveStep = true;
          renderTrackTabs();
          renderPriorArtAppendix();
          renderDagScene(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
    }

    // CI Runs
    const runs = d.ci_runs || [];
    document.getElementById('ci-count-badge').textContent = `${runs.length} runs`;
    const ciBody = document.getElementById('ci-runs-body');
    if (!runs.length) {
      ciBody.innerHTML = `<tr class="ci-empty-row"><td colspan="6" class="muted center">${t('noRuns')}</td></tr>`;
    } else {
      ciBody.innerHTML = runs
        .slice(0, 18)
        .map(
          (r) => `
          <tr>
            <td class="ci-track"><span class="pill pill-open">${esc(r.track_code)}</span> <span class="muted mono">${esc(r.repo)}</span></td>
            <td class="mono ci-branch">${esc(r.branch)} <span class="muted">(${esc(r.event)})</span></td>
            <td class="ci-commit"><a href="${esc(r.url)}" target="_blank" rel="noopener"><span class="mono">${esc(r.sha)}</span> · ${esc(r.title)}</a></td>
            <td class="mono ci-actor">@${esc(r.actor)}</td>
            <td class="ci-status">${renderCiBadge(r)}</td>
            <td class="mono muted ci-time">${fmtTime(r.updated_at)}</td>
          </tr>`
        )
        .join('');
    }
  }

  function renderAll(refit, deferAppendix) {
    const t0 = performance.now();
    applyTheme();
    applyStaticI18n();
    renderTrackTabs();
    renderBriefing();
    renderDagScene(Boolean(refit));
    window.__MATH_FIRST_RENDER_MS__ = Number((performance.now() - t0).toFixed(2));
    const doAppendix = () => {
      renderPriorArtAppendix();
      renderAppendix();
    };
    if (deferAppendix && typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => setTimeout(doAppendix, 0));
    } else {
      doAppendix();
    }
  }

  // Timeline playback controls
  function stopPlay() {
    state.playing = false;
    if (state.playTimer) clearInterval(state.playTimer);
    state.playTimer = null;
    const pbtn = document.getElementById('play-btn');
    if (pbtn) pbtn.textContent = '▶';
  }

  function getCurrentMaxStep() {
    const tr = (state.data && state.data.tracks || []).find((x) => x.id === state.activeTrack);
    if (!tr) return 0;
    const g = ensureTrackGraph(tr);
    return Math.max(0, (g.events || []).length - 1);
  }

  function wireControls() {
    const tabsEl = document.getElementById('track-tabs');
    const prevBtn = document.getElementById('tabs-prev');
    const nextBtn = document.getElementById('tabs-next');
    if (tabsEl) {
      tabsEl.addEventListener('scroll', updateTrackTabsScroll, { passive: true });
      tabsEl.addEventListener(
        'wheel',
        (ev) => {
          if (tabsEl.scrollWidth > tabsEl.clientWidth && Math.abs(ev.deltaY) > Math.abs(ev.deltaX)) {
            ev.preventDefault();
            tabsEl.scrollLeft += ev.deltaY;
          }
        },
        { passive: false }
      );
      if ('ResizeObserver' in window) {
        new ResizeObserver(updateTrackTabsScroll).observe(tabsEl);
      }
    }
    if (prevBtn && tabsEl) {
      prevBtn.addEventListener('click', () => {
        tabsEl.scrollBy({ left: -200, behavior: 'smooth' });
      });
    }
    if (nextBtn && tabsEl) {
      nextBtn.addEventListener('click', () => {
        tabsEl.scrollBy({ left: 200, behavior: 'smooth' });
      });
    }

    document.getElementById('theme-toggle').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('math_arena_theme', state.theme);
      applyTheme();
      if (state.data && state.viewMode === 'folio') {
        renderDagScene(false);
      }
    });

    document.getElementById('lang-toggle').addEventListener('click', () => {
      state.lang = state.lang === 'zh' ? 'en' : 'zh';
      localStorage.setItem('math_arena_lang', state.lang);
      renderAll(false);
    });

    document.getElementById('frontier-toggle').addEventListener('click', (e) => {
      state.frontierHighlight = !state.frontierHighlight;
      e.currentTarget.classList.toggle('active', state.frontierHighlight);
      renderDagScene(false);
    });

    document.getElementById('reductions-toggle').addEventListener('click', () => {
      state.expandAllReductions = !state.expandAllReductions;
      state.collapsedReductionNodes.clear();
      applyStaticI18n();
      renderDagScene(true);
    });

    document.querySelectorAll('#view-seg .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextView = btn.getAttribute('data-view');
        if (!nextView || nextView === state.viewMode) return;
        hideFolioTooltip();
        state.viewMode = nextView;
        syncMobileSheet(false);
        applyStaticI18n();
        renderDagScene(nextView === 'dag');
      });
    });

    // Mobile Folio toolbar controls & bottom-sheet dismiss
    document.getElementById('embed-f-layout')?.addEventListener('click', () => {
      const curIsPortrait =
        state.folioLayoutMode === 'portrait' ||
        (state.folioLayoutMode !== 'landscape' && window.innerWidth < 700);
      state.folioLayoutMode = curIsPortrait ? 'landscape' : 'portrait';
      if (state.folioVp) state.folioVp.reset();
      renderDagScene(false);
    });
    document.getElementById('embed-f-zoom-in')?.addEventListener('click', () => state.folioVp && state.folioVp.zoomIn());
    document.getElementById('embed-f-zoom-out')?.addEventListener('click', () => state.folioVp && state.folioVp.zoomOut());
    document.getElementById('embed-f-zoom-reset')?.addEventListener('click', () => state.folioVp && state.folioVp.reset());
    document.getElementById('drawer-backdrop')?.addEventListener('click', () => {
      if (state.viewMode === 'folio') state.selectedId = null;
      syncMobileSheet(false);
      if (state.viewMode === 'folio') renderDagScene(false);
    });
    window.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && state.promptModalOpen) {
        setPromptModalOpen(false);
        return;
      }
      if (ev.key === 'Escape' && state.mobileSheetOpen) {
        if (state.viewMode === 'folio') state.selectedId = null;
        syncMobileSheet(false);
        if (state.viewMode === 'folio') renderDagScene(false);
      }
    });

    // One-click competition start prompt controls
    document.getElementById('brief-toggle-btn')?.addEventListener('click', () => {
      state.briefCollapsed = !state.briefCollapsed;
      try {
        localStorage.setItem('math_arena_brief_collapsed', state.briefCollapsed ? '1' : '0');
      } catch (_) {}
      applyBriefingCollapse();
    });
    document.getElementById('brief-copy-cta')?.addEventListener('click', (e) => {
      handlePromptCopy('all', e.currentTarget, 'btnCopyPromptDone', 'briefQuickJoin', true);
    });
    document.getElementById('quick-copy-prompt-btn')?.addEventListener('click', (e) => {
      handlePromptCopy('all', e.currentTarget, 'btnCopyPromptDone', 'btnCopyPrompt', true);
    });
    document.getElementById('open-prompt-modal-btn')?.addEventListener('click', () => {
      setPromptModalOpen(true, 'all');
    });
    document.getElementById('qs-copy-prompt-btn')?.addEventListener('click', (e) => {
      handlePromptCopy('all', e.currentTarget, 'btnCopyPromptFullDone', 'btnCopyPromptFull', false);
    });
    document.getElementById('qs-open-modal-btn')?.addEventListener('click', () => {
      setPromptModalOpen(true, 'track');
    });
    document.getElementById('copy-toast-preview')?.addEventListener('click', () => {
      setPromptModalOpen(true, 'all');
    });
    document.getElementById('prompt-modal-close')?.addEventListener('click', () => {
      setPromptModalOpen(false);
    });
    document.getElementById('prompt-modal-backdrop')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) setPromptModalOpen(false);
    });
    document.querySelectorAll('#prompt-mode-tabs .pm-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextMode = btn.getAttribute('data-pmode');
        if (!nextMode) return;
        state.promptMode = nextMode;
        syncPromptUI();
      });
    });
    document.getElementById('prompt-modal-copy-btn')?.addEventListener('click', (e) => {
      handlePromptCopy(state.promptMode, e.currentTarget, 'btnCopyPromptFullDone', 'btnCopyThisPrompt', false);
    });

    document.getElementById('play-btn').addEventListener('click', () => {
      const ms = getCurrentMaxStep();
      if (state.playing) {
        stopPlay();
        return;
      }
      if (ms === 0) return;
      if (state.step >= ms) state.step = 0;
      state.isLiveStep = false;
      state.playing = true;
      document.getElementById('play-btn').textContent = '⏸';
      renderDagScene(false);
      state.playTimer = setInterval(() => {
        const curMax = getCurrentMaxStep();
        if (state.step < curMax) {
          state.step += 1;
          if (state.step >= curMax) state.isLiveStep = true;
          renderDagScene(false);
        } else {
          stopPlay();
        }
      }, 1250);
    });

    document.getElementById('step-prev').addEventListener('click', () => {
      stopPlay();
      state.step = Math.max(0, state.step - 1);
      state.isLiveStep = state.step >= getCurrentMaxStep();
      renderDagScene(false);
    });

    document.getElementById('step-next').addEventListener('click', () => {
      stopPlay();
      const ms = getCurrentMaxStep();
      state.step = Math.min(ms, state.step + 1);
      state.isLiveStep = state.step >= ms;
      renderDagScene(false);
    });

    document.getElementById('step-live').addEventListener('click', () => {
      stopPlay();
      state.step = getCurrentMaxStep();
      state.isLiveStep = true;
      renderDagScene(false);
    });

    document.getElementById('time-slider').addEventListener('input', (e) => {
      stopPlay();
      const ms = getCurrentMaxStep();
      state.step = Number(e.target.value);
      state.isLiveStep = state.step >= ms;
      renderDagScene(false);
    });

    // Pan & Zoom
    const wrap = document.getElementById('canvas-wrap');
    let dragging = false;
    let sx = 0;
    let sy = 0;

    wrap.addEventListener('mousedown', (e) => {
      if (state.viewMode !== 'dag') return;
      if (e.target.closest('button, a, .hud-stats, .track-ribbon, .hud-controls')) return;
      dragging = true;
      sx = e.clientX - state.tx;
      sy = e.clientY - state.ty;
    });
    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      state.tx = e.clientX - sx;
      state.ty = e.clientY - sy;
      applyViewportTransform();
    });
    window.addEventListener('mouseup', () => {
      dragging = false;
    });

    wrap.addEventListener(
      'wheel',
      (e) => {
        if (state.viewMode !== 'dag') return;
        e.preventDefault();
        const rect = wrap.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const factor = e.deltaY < 0 ? 1.09 : 0.92;
        const nextScale = Math.min(2.2, Math.max(0.4, state.scale * factor));
        const ratio = nextScale / state.scale;
        state.tx = mx - (mx - state.tx) * ratio;
        state.ty = my - (my - state.ty) * ratio;
        state.scale = nextScale;
        applyViewportTransform();
      },
      { passive: false }
    );

    document.getElementById('zoom-in').addEventListener('click', () => {
      state.scale = Math.min(2.2, state.scale * 1.15);
      applyViewportTransform();
    });
    document.getElementById('zoom-out').addEventListener('click', () => {
      state.scale = Math.max(0.4, state.scale / 1.15);
      applyViewportTransform();
    });
    document.getElementById('zoom-fit').addEventListener('click', () => {
      renderDagScene(true);
    });

    // Touch Pan & Pinch-Zoom for DAG Mode on mobile
    let tDrag = false;
    let tSx = 0;
    let tSy = 0;
    let tPinchDist = 0;
    let tPinchScale = 1;
    wrap.addEventListener('touchstart', (e) => {
      if (state.viewMode !== 'dag') return;
      if (e.target.closest('button, a, .hud-stats, .track-ribbon, .hud-controls')) return;
      if (e.touches.length === 2) {
        tDrag = false;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        tPinchDist = Math.hypot(dx, dy) || 1;
        tPinchScale = state.scale;
      } else if (e.touches.length === 1) {
        tDrag = true;
        tSx = e.touches[0].clientX - state.tx;
        tSy = e.touches[0].clientY - state.ty;
      }
    }, { passive: true });
    wrap.addEventListener('touchmove', (e) => {
      if (state.viewMode !== 'dag') return;
      if (e.touches.length === 2 && tPinchDist > 0) {
        e.preventDefault();
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy) || 1;
        state.scale = Math.min(2.2, Math.max(0.35, tPinchScale * (dist / tPinchDist)));
        applyViewportTransform();
      } else if (e.touches.length === 1 && tDrag) {
        e.preventDefault();
        state.tx = e.touches[0].clientX - tSx;
        state.ty = e.touches[0].clientY - tSy;
        applyViewportTransform();
      }
    }, { passive: false });
    wrap.addEventListener('touchend', (e) => {
      if (e.touches.length < 2) tPinchDist = 0;
      if (e.touches.length === 0) tDrag = false;
    }, { passive: true });

    window.addEventListener('resize', () => {
      updateTrackTabsScroll();
      if (!isMobileViewport() && state.mobileSheetOpen) syncMobileSheet(false);
      const nowPortrait = window.innerWidth < 700;
      if (state.data && state.viewMode === 'folio' && nowPortrait !== state.lastIsPortrait) {
        state.lastIsPortrait = nowPortrait;
        renderDagScene(false);
      } else if (state.data && state.viewMode === 'dag') {
        renderDagScene(true);
      }
    });
  }

  async function loadArena(isInitial) {
    try {
      const headers = {};
      if (state.rev) headers['If-None-Match'] = `"${state.rev}"`;
      const res = await fetch('/api/arena', { headers });
      if (res.status === 304) return;
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const etag = res.headers.get('ETag') || '';
      if (etag) state.rev = etag.replace(/^W\/"|"$/g, '').replace(/^"/, '');
      state.data = await res.json();
      renderAll(Boolean(isInitial));
    } catch (err) {
      if (!state.data) {
        const el = document.getElementById('sync-status');
        if (el) el.textContent = 'SYNCING';
      }
      console.error('Failed to fetch /api/arena:', err);
    }
  }

  applyTheme();
  applyStaticI18n();
  wireControls();
  if (urlParams.get('start') === '1' || urlParams.get('prompt') === '1') {
    setPromptModalOpen(true, 'all');
  }
  if (window.__ARENA_BOOTSTRAP__) {
    state.data = window.__ARENA_BOOTSTRAP__;
    renderAll(true, true);
  } else {
    loadArena(true);
  }
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('message', (ev) => {
      if (ev.data && ev.data.type === 'ARENA_UPDATED' && !state.playing) {
        loadArena(false);
      }
    });
  }
  setInterval(() => {
    if (!state.playing) loadArena(false);
  }, 45000);
})();
