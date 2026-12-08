(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const FOLIO_TRACK_META = {
    't0-ekr': {
      numeral: 'FOLIO I',
      symbol: 'EKR(n,k,d)',
      zhTag: '极值组合与 Kneser 谱闭环',
      enTag: 'Extremal Combinatorics & Kneser Spectrum',
    },
    't1-goldbach': {
      numeral: 'FOLIO II',
      symbol: '2n = p + q',
      zhTag: '筛法与加性素数引理树',
      enTag: 'Sieve Theory & Additive Primes',
    },
    't2-crypto': {
      numeral: 'FOLIO III',
      symbol: 'SIS / LWE',
      zhTag: '后量子格密码核心规约',
      enTag: 'Post-Quantum Lattice Reductions',
    },
    't3-qinfo-zauner': {
      numeral: 'FOLIO IV',
      symbol: 'SIC-POVM',
      zhTag: 'Weyl–Heisenberg 基准与充要刻画',
      enTag: 'Weyl–Heisenberg SIC-POVM Architecture',
    },
    't3-apn-walsh': {
      numeral: 'FOLIO V',
      symbol: 'F₂ⁿ APN',
      zhTag: 'Walsh 振幅分布与精确代数见证',
      enTag: 'Quadratic APN & Exact Integer FWHT',
    },
  };

  const MINERAL_PALETTE = [
    { name: 'gold', stroke: '#bc8f32', darkStroke: '#deb04e' },
    { name: 'blue', stroke: '#2d4a7a', darkStroke: '#6e98dc' },
    { name: 'crimson', stroke: '#bc452f', darkStroke: '#e47159' },
    { name: 'green', stroke: '#476b4c', darkStroke: '#75a97d' },
  ];

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) el.setAttribute(k, String(v));
    }
    return el;
  }

  function isDarkTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function colorByName(name) {
    const item = MINERAL_PALETTE.find((p) => p.name === name) || MINERAL_PALETTE[0];
    return isDarkTheme() ? item.darkStroke : item.stroke;
  }

  function getTrackFolioMeta(track, trackIndex) {
    if (track && FOLIO_TRACK_META[track.id]) {
      return FOLIO_TRACK_META[track.id];
    }
    const romans = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
    return {
      numeral: `FOLIO ${romans[trackIndex] || (trackIndex + 1)}`,
      symbol: (track && track.code) || '∀',
      zhTag: (track && track.short_name) || '形式化数学赛道',
      enTag: (track && track.short_name) || 'Formal Math Track',
    };
  }

  function baseFileName(filePath) {
    if (!filePath) return '';
    const s = String(filePath);
    if (s.includes('#')) {
      const [p, frag] = s.split('#');
      const base = p.split('/').pop() || p;
      return `${base}#${frag.slice(0, 18)}`;
    }
    return s.split('/').pop() || s;
  }

  function shortDeclName(node) {
    const decls = node.declarations || [];
    if (decls.length > 0) {
      let raw = String(decls[0]).trim();
      // For Track B signatures like "n6_quadratic_apn_nonclassical : F_2^6 -> ..."
      if (raw.includes(' : ')) {
        raw = raw.split(' : ')[0].trim();
      }
      // Keep last segment after dot if prefixed with TrackNamespace.Proofs.
      const parts = raw.split('.');
      const tail = parts[parts.length - 1] || raw;
      if (tail.length <= 30) return tail;
      return tail.slice(0, 28) + '…';
    }
    const title = String(node.title || node.id || '');
    return title.length <= 26 ? title : title.slice(0, 24) + '…';
  }

  function rootDeclName(node, track) {
    if (!node) return (track && (track.title_en || track.short_name || track.code)) || 'MainTheorem';
    const decls = node.declarations || [];
    if (decls.length > 0) {
      let raw = String(decls[0]).trim();
      if (raw.includes(' : ')) raw = raw.split(' : ')[0].trim();
      // Strip middle ".Proofs." for cleaner canonical presentation like "T0EKR.huang_zhang_d_degree_ekr"
      const compact = raw.replace(/\.Proofs\./, '.');
      return compact.length <= 44 ? compact : compact.slice(0, 42) + '…';
    }
    return node.title || node.id;
  }

  function cubicPoint(p0, p1, p2, p3, t) {
    const mt = 1 - t;
    const x =
      mt * mt * mt * p0.x +
      3 * mt * mt * t * p1.x +
      3 * mt * t * t * p2.x +
      t * t * t * p3.x;
    const y =
      mt * mt * mt * p0.y +
      3 * mt * mt * t * p1.y +
      3 * mt * t * t * p2.y +
      t * t * t * p3.y;
    return { x, y };
  }

  function computeTrackMetrics(track, graph, snapshot) {
    const nodes = (graph && graph.nodes) || [];
    const primaryNodes = nodes.filter((n) => n.kind !== 'reduction_gate' && n.kind !== 'sublemma');
    const stMap = (snapshot && snapshot.statusMap) || {};
    let verifiedCount = 0;
    let openCount = 0;
    let blockedCount = 0;
    let claimedCount = 0;
    let totalPoints = 0;
    let earnedPoints = 0;
    let totalDecls = 0;
    let totalSpecChars = 0;
    let totalPrRefs = 0;
    let totalAntiCheat = 0;

    const fileSet = new Set();
    for (const sf of (track && track.spec_files) || []) {
      if (sf) fileSet.add(sf);
    }

    for (const n of primaryNodes) {
      const st = stMap[n.id] || n.status || 'open';
      if (st === 'verified') verifiedCount += 1;
      else if (st === 'open') openCount += 1;
      else if (st === 'claimed' || st === 'reduced') claimedCount += 1;
      else blockedCount += 1;

      const pts = Number(n.points || 0);
      totalPoints += pts;
      if (st === 'verified') earnedPoints += pts;

      totalDecls += (n.declarations || []).length || 1;
      totalSpecChars += String(n.target_prop || '').length;
      totalPrRefs += (n.pr_refs || []).length;
      totalAntiCheat += Number(
        (snapshot && snapshot.rejectCount && snapshot.rejectCount[n.id]) ?? n.anticheat_blocks ?? 0
      );
      if (n.file) {
        fileSet.add(String(n.file).split('#')[0]);
      }
    }

    const eventsCount = ((graph && graph.events) || []).length;
    const pgAttempts = Number((track && track.playground && track.playground.total_attempts) || 0);
    const isLean = track && track.has_github_repo !== false;

    return {
      fileCount: fileSet.size || primaryNodes.length,
      totalNodes: primaryNodes.length,
      verifiedCount,
      openCount,
      claimedCount,
      blockedCount,
      totalPoints,
      earnedPoints,
      totalDecls,
      totalSpecChars,
      totalPrRefs,
      totalAntiCheat,
      eventsCount,
      pgAttempts,
      isLean,
    };
  }

  function pickBranchColor(node, idx, status, rejectCount, prevColorName) {
    if (status === 'verified') return 'green';
    if (rejectCount > 0) return 'crimson';
    // Harmonious alternation matching ref.png (gold -> blue -> blue/crimson -> gold -> green)
    const order = ['gold', 'blue', 'crimson', 'gold', 'blue', 'green'];
    let candidate = order[idx % order.length];
    if (candidate === prevColorName) {
      candidate = order[(idx + 1) % order.length];
    }
    return candidate;
  }

  function statusLabel(st, lang) {
    const zh = {
      verified: '已验真',
      open: '前沿开放',
      claimed: '认领中',
      reduced: 'AND 归约',
      blocked: '等待前置',
    };
    const en = {
      verified: 'Verified',
      open: 'Frontier Open',
      claimed: 'Claimed',
      reduced: 'AND-Reduced',
      blocked: 'Blocked',
    };
    return (lang === 'en' ? en[st] : zh[st]) || st;
  }

  function buildPinItems(node, track, pinCount) {
    const items = [];
    const decls = node.declarations || [];
    for (const d of decls) {
      items.push({
        kind: 'decl',
        title: d.includes(' : ') ? d.split(' : ')[0] : d.split('.').pop(),
        detail: d,
        nodeId: node.id,
      });
    }
    const traces = node.traces || [];
    for (const tr of traces) {
      items.push({
        kind: tr.reject ? 'reject' : 'trace',
        title: tr.name || 'Verification Trace',
        detail: tr.meta || '',
        nodeId: node.id,
      });
    }
    const specs = (track && track.spec_files) || [];
    let si = 0;
    while (items.length < pinCount) {
      const sf = specs[si % Math.max(1, specs.length)] || `${node.id}.Spec`;
      items.push({
        kind: 'spec',
        title: baseFileName(sf),
        detail: `Frozen specification module · ${sf}`,
        nodeId: node.id,
      });
      si += 1;
    }
    return items.slice(0, pinCount);
  }

  function renderFolioTree(svg, opts) {
    const {
      track,
      graph,
      snapshot,
      selectedId = null,
      hoverId = null,
      filterActor = 'all',
      actorMap = {},
      lang = 'zh',
      onSelectNode = () => {},
      onHoverNode = () => {},
      onShowTooltip = () => {},
      onHideTooltip = () => {},
    } = opts;

    if (!svg || !track || !graph) return;

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const priorArt = Array.isArray(track.community_prior_art) ? track.community_prior_art : [];
    const hasPriorArt = priorArt.length > 0;
    const W = 980;
    const H = hasPriorArt ? 658 : 610;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

    const allNodes = graph.nodes || [];
    const primaryNodes = allNodes.filter((n) => n.kind !== 'reduction_gate' && n.kind !== 'sublemma');
    if (!primaryNodes.length) return;

    // Identify root main theorem node (crown of the inverted tree)
    let rootNode = primaryNodes.find((n) => n.kind === 'main_theorem');
    if (!rootNode) rootNode = primaryNodes[primaryNodes.length - 1];

    const branchNodes = primaryNodes.filter((n) => n.id !== rootNode.id);
    const stMap = (snapshot && snapshot.statusMap) || {};
    const rejectMap = (snapshot && snapshot.rejectCount) || {};
    const actorsMap = (snapshot && snapshot.actorsMap) || {};

    const metrics = computeTrackMetrics(track, graph, snapshot);
    const dark = isDarkTheme();
    const inkColor = dark ? '#f1ead8' : '#1e1a14';
    const subInkColor = dark ? '#a69d8b' : '#7b7161';
    const rootGreen = colorByName('green');
    const paperFill = dark ? '#121722' : '#f3eee0';
    const pinColor = dark ? '#d4a648' : '#b78a30';

    // Defs for markers & subtle motion
    const defs = svgEl('defs');
    const depMarker = svgEl('marker', {
      id: 'folio-dep-arrow',
      viewBox: '0 0 10 10',
      refX: '8',
      refY: '5',
      markerWidth: '6',
      markerHeight: '6',
      orient: 'auto-start-reverse',
    });
    depMarker.appendChild(svgEl('path', { d: 'M 0 1.5 L 10 5 L 0 8.5 z', fill: colorByName('blue') }));
    defs.appendChild(depMarker);
    svg.appendChild(defs);

    // Clickable empty canvas background to deselect node
    const bgRect = svgEl('rect', {
      x: 0,
      y: 0,
      width: W,
      height: H,
      fill: 'transparent',
    });
    bgRect.addEventListener('click', () => onSelectNode(null));
    svg.appendChild(bgRect);

    const rootX = W / 2;
    const rootRuleY = 104;
    const rootAnchorY = 113;

    // Actor filter matching helper
    function nodeMatchesActor(node) {
      if (!filterActor || filterActor === 'all') return true;
      const aSet = actorsMap[node.id] || new Set(node.contributors || []);
      const ids = Array.from(aSet);
      if (filterActor === 'kind:agent') {
        return ids.some((aid) => actorMap[aid] && actorMap[aid].kind === 'agent');
      }
      if (filterActor === 'kind:human') {
        return ids.some((aid) => !actorMap[aid] || actorMap[aid].kind !== 'agent');
      }
      return ids.includes(filterActor);
    }

    // Active highlight focus (hover takes precedence over selected)
    const focusId = hoverId || selectedId;
    const focusRelated = new Set();
    if (focusId) {
      focusRelated.add(focusId);
      const focusPa = priorArt.find((p) => p.id === focusId);
      if (focusPa) {
        for (const mid of focusPa.mapped_nodes || []) {
          focusRelated.add(mid);
        }
      }
      for (const e of graph.edges || []) {
        if (e.from === focusId) focusRelated.add(e.to);
        if (e.to === focusId) focusRelated.add(e.from);
      }
      if (focusId === rootNode.id) {
        branchNodes.forEach((b) => focusRelated.add(b.id));
      }
    }

    // Layer groups (painter's order: sub-stems -> main branches -> dep arcs -> pins -> nodes -> root)
    const subStemsLayer = svgEl('g', { class: 'folio-layer-substems' });
    const branchesLayer = svgEl('g', { class: 'folio-layer-branches' });
    const depArcsLayer = svgEl('g', { class: 'folio-layer-deps' });
    const pinsLayer = svgEl('g', { class: 'folio-layer-pins' });
    const nodesLayer = svgEl('g', { class: 'folio-layer-nodes' });
    const rootLayer = svgEl('g', { class: 'folio-layer-root' });

    svg.appendChild(subStemsLayer);
    svg.appendChild(branchesLayer);
    svg.appendChild(depArcsLayer);
    svg.appendChild(pinsLayer);
    svg.appendChild(nodesLayer);
    svg.appendChild(rootLayer);

    // Compute branch coordinates with graceful staggered two-tier heights matching ref.png
    const count = branchNodes.length;
    const posMap = {};
    posMap[rootNode.id] = { x: rootX, y: rootAnchorY };

    const layoutPresets = {
      1: [{ x: 490, y: 310 }],
      2: [
        { x: 290, y: 316 },
        { x: 690, y: 292 },
      ],
      3: [
        { x: 196, y: 332 },
        { x: 490, y: 368 },
        { x: 784, y: 286 },
      ],
      4: [
        { x: 145, y: 350 },
        { x: 375, y: 274 },
        { x: 605, y: 360 },
        { x: 835, y: 266 },
      ],
      5: [
        { x: 120, y: 356 },
        { x: 304, y: 272 },
        { x: 490, y: 370 },
        { x: 676, y: 278 },
        { x: 858, y: 344 },
      ],
      6: [
        { x: 98, y: 360 },
        { x: 256, y: 278 },
        { x: 412, y: 374 },
        { x: 566, y: 288 },
        { x: 720, y: 364 },
        { x: 874, y: 252 },
      ],
    };

    const coords = [];
    if (layoutPresets[count]) {
      for (const p of layoutPresets[count]) coords.push({ ...p });
    } else {
      const marginX = 96;
      const spanX = W - marginX * 2;
      for (let i = 0; i < count; i++) {
        const x = count === 1 ? W / 2 : marginX + (spanX * i) / (count - 1);
        const y = i % 2 === 0 ? 360 : 272;
        coords.push({ x, y });
      }
    }

    const pinBaseY = 516;
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let prevColorName = '';

    // Pre-calculate global pin x slots so bottom pins form an even, airy fringe like ref.png
    const totalPinSlots = branchNodes.reduce((acc, n, i) => {
      const pCount = count <= 3 ? 3 : i % 2 === 0 ? 3 : 2;
      return acc + pCount;
    }, 0);
    const pinMarginL = count <= 3 ? 115 : 64;
    const pinMarginR = count <= 3 ? 115 : 64;
    const pinStep = totalPinSlots > 1 ? (W - pinMarginL - pinMarginR) / (totalPinSlots - 1) : 0;
    let globalPinIdx = 0;

    branchNodes.forEach((node, idx) => {
      const { x: nx, y: ny } = coords[idx];
      posMap[node.id] = { x: nx, y: ny };

      const st = stMap[node.id] || node.status || 'open';
      const rj = Number(rejectMap[node.id] ?? node.anticheat_blocks ?? 0);
      const colorName = pickBranchColor(node, idx, st, rj, prevColorName);
      prevColorName = colorName;
      const strokeColor = colorByName(colorName);

      const matchesFilter = nodeMatchesActor(node);
      const isFocused = !focusId || focusRelated.has(node.id);
      const isDim = !matchesFilter || (focusId && !isFocused);
      const isSelected = selectedId === node.id;

      // 1. Graceful Cubic Bezier from Root Anchor to Branch Node Anchor
      const dx = nx - rootX;
      const dy = ny - rootAnchorY;
      const cp1 = {
        x: rootX + dx * 0.055,
        y: rootAnchorY + Math.min(96, dy * 0.36),
      };
      const cp2 = {
        x: nx - dx * 0.035,
        y: ny - Math.min(116, dy * 0.42),
      };
      const pathId = `folio-path-${track.id}-${node.id}`.replace(/[^a-zA-Z0-9_-]/g, '_');
      const dStr = `M ${rootX.toFixed(1)} ${rootAnchorY.toFixed(1)} C ${cp1.x.toFixed(1)} ${cp1.y.toFixed(1)}, ${cp2.x.toFixed(1)} ${cp2.y.toFixed(1)}, ${nx.toFixed(1)} ${ny.toFixed(1)}`;

      const branchPath = svgEl('path', {
        id: pathId,
        d: dStr,
        class: `folio-branch-path${isDim ? ' folio-dimmed' : ''}`,
        stroke: strokeColor,
        'stroke-width': isSelected || hoverId === node.id ? 2.4 : 1.65,
        'stroke-opacity': st === 'blocked' ? 0.72 : 0.92,
      });
      branchesLayer.appendChild(branchPath);

      // Mid-curve bead (matching ref.png's signature dot sitting midway on each branch curve)
      const beadT = 0.44 + (idx % 3) * 0.05;
      const beadPt = cubicPoint({ x: rootX, y: rootAnchorY }, cp1, cp2, { x: nx, y: ny }, beadT);
      const beadDot = svgEl('circle', {
        cx: beadPt.x.toFixed(1),
        cy: beadPt.y.toFixed(1),
        r: isSelected ? 4.2 : 3.2,
        fill: strokeColor,
        class: isDim ? 'folio-dimmed' : '',
      });
      branchesLayer.appendChild(beadDot);

      // Gentle motion pulse along verified/open branches (respecting reduced motion)
      if (!reduceMotion && (st === 'verified' || st === 'open') && !isDim) {
        const beginSec = `${(idx * 0.9 + 0.1).toFixed(1)}s`;
        const pulse = svgEl('circle', {
          r: 2.5,
          fill: strokeColor,
          opacity: 0.72,
          visibility: 'hidden',
        });
        const showSet = svgEl('set', {
          attributeName: 'visibility',
          to: 'visible',
          begin: beginSec,
        });
        const anim = svgEl('animateMotion', {
          dur: st === 'verified' ? '5.2s' : '6.8s',
          repeatCount: 'indefinite',
          begin: beginSec,
          keyPoints: '1;0',
          keyTimes: '0;1',
          calcMode: 'spline',
          keySplines: '0.4 0 0.2 1',
        });
        const mpath = svgEl('mpath');
        mpath.setAttributeNS('http://www.w3.org/1999/xlink', 'href', `#${pathId}`);
        mpath.setAttribute('href', `#${pathId}`);
        anim.appendChild(mpath);
        pulse.appendChild(showSet);
        pulse.appendChild(anim);
        branchesLayer.appendChild(pulse);
      }

      // 2. Branch Node Typography & Anchor Dot (borderless archival style matching ref.png)
      const labelMain = shortDeclName(node);
      const labelFile = baseFileName(node.file);
      const approxWidth = Math.max(106, Math.min(204, labelMain.length * 7.8 + 14));
      const lineY = ny + 33;

      const nodeG = svgEl('g', {
        class: `folio-node-group${isDim ? ' folio-dimmed' : ''}`,
        tabindex: '0',
        role: 'button',
        'aria-label': `${node.id} ${labelMain} (${statusLabel(st, lang)})`,
      });

      // Invisible generous hit area for effortless clicking
      nodeG.appendChild(
        svgEl('rect', {
          x: (nx - approxWidth / 2 - 8).toFixed(1),
          y: (ny - 12).toFixed(1),
          width: (approxWidth + 16).toFixed(1),
          height: '76',
          rx: '6',
          fill: 'transparent',
        })
      );

      // Selected / Focus subtle parchment highlight ring
      nodeG.appendChild(
        svgEl('rect', {
          class: 'folio-focus-ring',
          x: (nx - approxWidth / 2 - 8).toFixed(1),
          y: (ny - 11).toFixed(1),
          width: (approxWidth + 16).toFixed(1),
          height: '82',
          rx: '5',
          fill: isSelected ? (dark ? 'rgba(222,176,78,0.08)' : 'rgba(188,143,50,0.08)') : 'none',
          stroke: strokeColor,
          'stroke-width': isSelected ? 1.2 : 1,
          'stroke-dasharray': isSelected ? 'none' : '3 3',
          opacity: isSelected ? 0.72 : 0,
        })
      );

      // Frontier breathing halo for open claimable nodes
      if (st === 'open') {
        nodeG.appendChild(
          svgEl('circle', {
            class: 'folio-frontier-halo',
            cx: nx.toFixed(1),
            cy: ny.toFixed(1),
            r: '8.5',
            fill: 'none',
            stroke: strokeColor,
            'stroke-width': '1.2',
          })
        );
      }

      // Main Anchor Dot (solid for verified/open/claimed; parchment-core ring for blocked)
      nodeG.appendChild(
        svgEl('circle', {
          cx: nx.toFixed(1),
          cy: ny.toFixed(1),
          r: isSelected ? 5.6 : 4.6,
          fill: st === 'blocked' ? paperFill : strokeColor,
          stroke: strokeColor,
          'stroke-width': st === 'blocked' ? 2.1 : 1.5,
        })
      );

      // Primary monospace declaration name
      const titleText = svgEl('text', {
        x: nx.toFixed(1),
        y: (ny + 24).toFixed(1),
        'text-anchor': 'middle',
        fill: inkColor,
        'font-family': 'var(--folio-mono)',
        'font-size': labelMain.length > 24 ? '11.5' : '13',
        'font-weight': '700',
        'letter-spacing': '-0.02em',
      });
      titleText.textContent = labelMain;
      nodeG.appendChild(titleText);

      // Colored underline rule directly below node title (signature motif of ref.png)
      nodeG.appendChild(
        svgEl('line', {
          x1: (nx - approxWidth / 2).toFixed(1),
          y1: lineY.toFixed(1),
          x2: (nx + approxWidth / 2).toFixed(1),
          y2: lineY.toFixed(1),
          stroke: strokeColor,
          'stroke-width': isSelected ? 2.2 : 1.5,
          'stroke-opacity': 0.92,
        })
      );

      // Secondary file name below the colored rule
      const fileText = svgEl('text', {
        x: nx.toFixed(1),
        y: (lineY + 16).toFixed(1),
        'text-anchor': 'middle',
        fill: subInkColor,
        'font-family': 'var(--folio-mono)',
        'font-size': '11.2',
        'font-weight': '500',
      });
      fileText.textContent = labelFile || node.id;
      nodeG.appendChild(fileText);

      // Ultra-subtle status & bounty micro-caption
      const stIcon = st === 'verified' ? '✓' : st === 'open' ? '◎' : st === 'claimed' ? '●' : '○';
      const shieldTag = rj > 0 ? ` · ⊗${rj}` : '';
      const microText = svgEl('text', {
        x: nx.toFixed(1),
        y: (lineY + 30).toFixed(1),
        'text-anchor': 'middle',
        fill: st === 'verified' ? colorByName('green') : rj > 0 ? colorByName('crimson') : subInkColor,
        'font-family': 'var(--folio-mono)',
        'font-size': '9.8',
        'font-weight': st === 'verified' || rj > 0 ? '700' : '500',
        opacity: '0.86',
      });
      microText.textContent = `${node.id} · ${stIcon} ${statusLabel(st, lang)}${node.points ? ` · ${node.points}pt` : ''}${shieldTag}`;
      nodeG.appendChild(microText);

      // Node interactions
      nodeG.addEventListener('click', (ev) => {
        ev.stopPropagation();
        onSelectNode(node.id);
      });
      nodeG.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          onSelectNode(node.id);
        }
      });
      nodeG.addEventListener('mouseenter', (ev) => {
        onHoverNode(node.id);
        onShowTooltip(
          ev,
          `${node.id} · ${labelMain}`,
          `${node.title || ''}\n${statusLabel(st, lang)}${node.owner_login ? ` · @${node.owner_login}` : ''}${rj > 0 ? ` · ${rj} anti-cheat` : ''}`
        );
      });
      nodeG.addEventListener('mousemove', (ev) => {
        onShowTooltip(
          ev,
          `${node.id} · ${labelMain}`,
          `${node.title || ''}\n${statusLabel(st, lang)}${node.owner_login ? ` · @${node.owner_login}` : ''}${rj > 0 ? ` · ${rj} anti-cheat` : ''}`
        );
      });
      nodeG.addEventListener('mouseleave', () => {
        onHoverNode(null);
        onHideTooltip();
      });

      nodesLayer.appendChild(nodeG);

      // 3. Secondary Delicate Stems Fanning Down to Horizontal Golden Pins
      const pinCount = count <= 3 ? 3 : idx % 2 === 0 ? 3 : 2;
      const pinItems = buildPinItems(node, track, pinCount);
      const stemStartY = lineY + 35;

      for (let k = 0; k < pinCount; k++) {
        const px = pinMarginL + globalPinIdx * pinStep;
        globalPinIdx += 1;

        const sdx = px - nx;
        const sdy = pinBaseY - stemStartY;
        const scp1x = nx + sdx * 0.25;
        const scp1y = stemStartY + sdy * 0.45;
        const scp2x = px - sdx * 0.1;
        const scp2y = pinBaseY - sdy * 0.28;

        const stem = svgEl('path', {
          d: `M ${nx.toFixed(1)} ${stemStartY.toFixed(1)} C ${scp1x.toFixed(1)} ${scp1y.toFixed(1)}, ${scp2x.toFixed(1)} ${scp2y.toFixed(1)}, ${px.toFixed(1)} ${(pinBaseY - 2).toFixed(1)}`,
          class: `folio-sub-stem${isDim ? ' folio-dimmed' : ''}`,
        });
        subStemsLayer.appendChild(stem);

        const pItem = pinItems[k];
        const pinG = svgEl('g', {
          class: `folio-pin-group${isDim ? ' folio-dimmed' : ''}`,
        });
        // Hit box for pin
        pinG.appendChild(
          svgEl('rect', {
            x: (px - 10).toFixed(1),
            y: (pinBaseY - 10).toFixed(1),
            width: '20',
            height: '28',
            fill: 'transparent',
          })
        );
        // Pin golden dot + short plumb line (exact match to ref.png bottom pins)
        pinG.appendChild(
          svgEl('circle', {
            cx: px.toFixed(1),
            cy: pinBaseY.toFixed(1),
            r: '2.7',
            fill: pItem.kind === 'reject' ? colorByName('crimson') : pinColor,
          })
        );
        pinG.appendChild(
          svgEl('line', {
            x1: px.toFixed(1),
            y1: (pinBaseY + 2).toFixed(1),
            x2: px.toFixed(1),
            y2: (pinBaseY + 12).toFixed(1),
            stroke: pItem.kind === 'reject' ? colorByName('crimson') : pinColor,
            'stroke-width': '1.45',
            'stroke-linecap': 'round',
          })
        );

        pinG.addEventListener('click', (ev) => {
          ev.stopPropagation();
          onSelectNode(node.id);
        });
        pinG.addEventListener('mouseenter', (ev) => {
          onShowTooltip(ev, `${node.id} ▸ ${pItem.title}`, pItem.detail || node.file);
        });
        pinG.addEventListener('mousemove', (ev) => {
          onShowTooltip(ev, `${node.id} ▸ ${pItem.title}`, pItem.detail || node.file);
        });
        pinG.addEventListener('mouseleave', () => onHideTooltip());

        pinsLayer.appendChild(pinG);
      }
    });

    // 4. Contextual Dependency Arcs (shown cleanly on hover/selection so real DAG logic shines)
    if (focusId) {
      for (const e of graph.edges || []) {
        if (e.from !== focusId && e.to !== focusId) continue;
        const pFrom = posMap[e.from];
        const pTo = posMap[e.to];
        if (!pFrom || !pTo) continue;
        const midX = (pFrom.x + pTo.x) / 2;
        const midY = Math.min(pFrom.y, pTo.y) - 42;
        const depArc = svgEl('path', {
          d: `M ${pFrom.x.toFixed(1)} ${pFrom.y.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${pTo.x.toFixed(1)} ${pTo.y.toFixed(1)}`,
          class: 'folio-dep-arc',
          stroke: colorByName('blue'),
          'stroke-width': '1.5',
          'marker-end': 'url(#folio-dep-arrow)',
        });
        depArcsLayer.appendChild(depArc);
      }
    }

    // 5. Crown Root Node (Main Theorem — top center matching ref.png)
    const rootStatus = stMap[rootNode.id] || rootNode.status || 'blocked';
    const rootTitleStr = rootDeclName(rootNode, track);
    const rootFile = baseFileName(rootNode.file) || `${track.code}.lean`;
    const rootSubStr =
      lang === 'en'
        ? `${rootFile} · ${branchNodes.length} Supporting Lemmas Loop`
        : `${rootFile} · ${branchNodes.length} 条核心引理闭环`;
    const rootFontSize = rootTitleStr.length > 36 ? 19.5 : rootTitleStr.length > 28 ? 22 : 24.5;
    const rootRuleW = Math.max(300, Math.min(540, rootTitleStr.length * (rootFontSize * 0.62) + 56));
    const rootSelected = selectedId === rootNode.id;

    const rootG = svgEl('g', {
      class: 'folio-node-group',
      tabindex: '0',
      role: 'button',
      'aria-label': `Main theorem ${rootNode.id} ${rootTitleStr}`,
    });

    rootG.appendChild(
      svgEl('rect', {
        x: (rootX - rootRuleW / 2 - 10).toFixed(1),
        y: '28',
        width: (rootRuleW + 20).toFixed(1),
        height: '92',
        rx: '6',
        fill: rootSelected ? (dark ? 'rgba(117,169,125,0.1)' : 'rgba(71,107,76,0.08)') : 'transparent',
        stroke: rootSelected ? rootGreen : 'none',
        'stroke-width': '1.2',
      })
    );

    const subTextEl = svgEl('text', {
      x: rootX.toFixed(1),
      y: '55',
      'text-anchor': 'middle',
      fill: rootGreen,
      'font-family': 'var(--folio-serif)',
      'font-size': '16.5',
      'font-weight': '600',
      'letter-spacing': '0.03em',
    });
    subTextEl.textContent = rootSubStr;
    rootG.appendChild(subTextEl);

    const mainTextEl = svgEl('text', {
      x: rootX.toFixed(1),
      y: '89',
      'text-anchor': 'middle',
      fill: inkColor,
      'font-family': 'var(--folio-mono)',
      'font-size': rootFontSize.toFixed(1),
      'font-weight': '700',
      'letter-spacing': '-0.02em',
    });
    mainTextEl.textContent = rootTitleStr;
    rootG.appendChild(mainTextEl);

    // Signature green horizontal bar under root theorem
    rootG.appendChild(
      svgEl('line', {
        x1: (rootX - rootRuleW / 2).toFixed(1),
        y1: rootRuleY.toFixed(1),
        x2: (rootX + rootRuleW / 2).toFixed(1),
        y2: rootRuleY.toFixed(1),
        stroke: rootGreen,
        'stroke-width': '2.1',
      })
    );

    // Central crown anchor dot
    rootG.appendChild(
      svgEl('circle', {
        cx: rootX.toFixed(1),
        cy: rootAnchorY.toFixed(1),
        r: rootSelected ? 5 : 3.8,
        fill: rootStatus === 'verified' ? rootGreen : dark ? '#e2d8c3' : '#3a352d',
      })
    );

    rootG.addEventListener('click', (ev) => {
      ev.stopPropagation();
      onSelectNode(rootNode.id);
    });
    rootG.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        onSelectNode(rootNode.id);
      }
    });
    rootG.addEventListener('mouseenter', (ev) => {
      onHoverNode(rootNode.id);
      onShowTooltip(
        ev,
        `${rootNode.id} (Main Goal) · ${rootTitleStr}`,
        `${rootNode.title || ''}\n${statusLabel(rootStatus, lang)} · ${rootNode.points || 0}pt`
      );
    });
    rootG.addEventListener('mousemove', (ev) => {
      onShowTooltip(
        ev,
        `${rootNode.id} (Main Goal) · ${rootTitleStr}`,
        `${rootNode.title || ''}\n${statusLabel(rootStatus, lang)} · ${rootNode.points || 0}pt`
      );
    });
    rootG.addEventListener('mouseleave', () => {
      onHoverNode(null);
      onHideTooltip();
    });

    rootLayer.appendChild(rootG);

    // 6. Bottom Footnote Caption (exact counterpart to "底层辅助模块 · 21 个 Lean 文件环环相扣")
    const footerCaption = svgEl('text', {
      x: rootX.toFixed(1),
      y: '562',
      'text-anchor': 'middle',
      fill: dark ? '#b8ae9b' : '#584e3f',
      'font-family': 'var(--folio-serif)',
      'font-size': '15',
      'font-weight': '500',
      'letter-spacing': '0.04em',
    });
    if (metrics.isLean) {
      footerCaption.textContent =
        lang === 'en'
          ? `Underlying Spec & Proof Modules · ${metrics.fileCount} Lean Files Interlocked (${metrics.verifiedCount}/${metrics.totalNodes} Verified)`
          : `底层冻结规约与辅助模块 · ${metrics.fileCount} 个 Lean 文件环环相扣（已验真 ${metrics.verifiedCount}/${metrics.totalNodes}）`;
    } else {
      footerCaption.textContent =
        lang === 'en'
          ? `Exact Algebraic Verifier Modules · ${metrics.fileCount} Spec & Witness Tiers Interlocked`
          : `底层精确代数校验模块 · ${metrics.fileCount} 项规约与互斥见证环环相扣`;
    }
    svg.appendChild(footerCaption);

    // 7. Community Prior Art Reference Band (dashed archival shelf, strictly distinct from Arena submissions)
    if (hasPriorArt) {
      const paLayer = svgEl('g', { class: 'folio-layer-prior-art' });
      const ruleY = 582;
      paLayer.appendChild(
        svgEl('line', {
          x1: '44',
          y1: ruleY,
          x2: String(W - 44),
          y2: ruleY,
          stroke: dark ? 'rgba(206, 169, 98, 0.34)' : 'rgba(182, 148, 82, 0.45)',
          'stroke-width': '1',
          'stroke-dasharray': '4 4',
        })
      );

      const bandLabel = svgEl('text', {
        x: '48',
        y: '601',
        fill: colorByName('gold'),
        'font-family': 'var(--folio-mono)',
        'font-size': '10.2',
        'font-weight': '700',
        'letter-spacing': '0.07em',
      });
      bandLabel.textContent =
        lang === 'en'
          ? `COMMUNITY PRIOR ART (${priorArt.length}) · EXTERNAL LEAN 4 / MATHLIB4 REFERENCES (NOT ARENA SUBMISSIONS)`
          : `社区已有可复用分支 (${priorArt.length}) · 外部 LEAN 4 / MATHLIB4 公开进展（仅供参考，不计入本赛区提交）`;
      paLayer.appendChild(bandLabel);

      const maxPerRow = Math.min(priorArt.length, 6);
      const padX = 48;
      const gap = 8;
      const availW = W - padX * 2;
      const pillW = Math.min(220, Math.floor((availW - gap * (maxPerRow - 1)) / maxPerRow));
      const totalRowW = pillW * maxPerRow + gap * (maxPerRow - 1);
      const startX = Math.round((W - totalRowW) / 2);
      const pillY = 611;
      const pillH = 34;

      priorArt.slice(0, maxPerRow).forEach((pa, idx) => {
        const px = startX + idx * (pillW + gap);
        const isSel = selectedId === pa.id;
        const isHov = hoverId === pa.id;
        const badgeStroke =
          pa.status === 'verified'
            ? colorByName('green')
            : pa.status === 'mathlib'
            ? colorByName('blue')
            : colorByName('gold');

        // Draw subtle dashed reference arc to mapped Arena milestones when hovered or selected
        if (isSel || isHov) {
          for (const mid of pa.mapped_nodes || []) {
            const targetPos = posMap[mid];
            if (!targetPos) continue;
            const sx = px + pillW / 2;
            const sy = pillY;
            const mx = (sx + targetPos.x) / 2;
            const my = Math.min(sy, targetPos.y) + 90;
            depArcsLayer.appendChild(
              svgEl('path', {
                d: `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${targetPos.x.toFixed(1)} ${(targetPos.y + 36).toFixed(1)}`,
                class: 'folio-dep-arc',
                stroke: badgeStroke,
                'stroke-width': '1.4',
                'stroke-dasharray': '3 4',
              })
            );
          }
        }

        const g = svgEl('g', {
          class: 'folio-prior-pill-svg',
          tabindex: '0',
          role: 'button',
          'aria-label': `Community Prior Art ${pa.short_name}`,
        });

        g.appendChild(
          svgEl('rect', {
            x: px.toFixed(1),
            y: pillY,
            width: pillW.toFixed(1),
            height: pillH,
            rx: '4',
            fill: isSel
              ? dark
                ? 'rgba(110, 152, 220, 0.18)'
                : 'rgba(43, 71, 118, 0.12)'
              : dark
              ? 'rgba(21, 28, 42, 0.85)'
              : 'rgba(251, 248, 240, 0.9)',
            stroke: isSel || isHov ? badgeStroke : dark ? 'rgba(206, 169, 98, 0.42)' : 'rgba(182, 148, 82, 0.52)',
            'stroke-width': isSel ? '1.6' : '1.05',
            'stroke-dasharray': isSel ? 'none' : '3 2',
          })
        );

        g.appendChild(
          svgEl('circle', {
            cx: (px + 10).toFixed(1),
            cy: (pillY + 12).toFixed(1),
            r: '3',
            fill: badgeStroke,
          })
        );

        const maxNameChars = Math.max(12, Math.floor((pillW - 24) / 6.6));
        const nameTxt =
          String(pa.short_name || pa.repo).length > maxNameChars
            ? String(pa.short_name || pa.repo).slice(0, maxNameChars - 1) + '…'
            : String(pa.short_name || pa.repo);

        const t1 = svgEl('text', {
          x: (px + 18).toFixed(1),
          y: (pillY + 15).toFixed(1),
          fill: inkColor,
          'font-family': 'var(--folio-mono)',
          'font-size': '10.2',
          'font-weight': '700',
        });
        t1.textContent = nameTxt;
        g.appendChild(t1);

        const stText = lang === 'en' ? pa.status_en || pa.status : pa.status_zh || pa.status;
        const mapStr = (pa.mapped_nodes || []).length ? `→ ${(pa.mapped_nodes || []).join('/')}` : '';
        const subLineRaw = `${stText}${mapStr ? ' · ' + mapStr : ''}`;
        const maxSubChars = Math.max(14, Math.floor((pillW - 14) / 5.9));
        const subLine = subLineRaw.length > maxSubChars ? subLineRaw.slice(0, maxSubChars - 1) + '…' : subLineRaw;

        const t2 = svgEl('text', {
          x: (px + 9).toFixed(1),
          y: (pillY + 28).toFixed(1),
          fill: subInkColor,
          'font-family': 'var(--folio-mono)',
          'font-size': '9.2',
          'font-weight': '500',
        });
        t2.textContent = subLine;
        g.appendChild(t2);

        const ttHead = `[Prior Art] ${pa.short_name} (${pa.repo})`;
        const ttBody = `${lang === 'en' ? pa.title_en : pa.title_zh}\n${stText} · ${pa.toolchain || ''}`;

        g.addEventListener('click', (ev) => {
          ev.stopPropagation();
          onSelectNode(pa.id);
        });
        g.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            onSelectNode(pa.id);
          }
        });
        g.addEventListener('mouseenter', (ev) => {
          onHoverNode(pa.id);
          onShowTooltip(ev, ttHead, ttBody);
        });
        g.addEventListener('mousemove', (ev) => {
          onShowTooltip(ev, ttHead, ttBody);
        });
        g.addEventListener('mouseleave', () => {
          onHoverNode(null);
          onHideTooltip();
        });

        paLayer.appendChild(g);
      });

      svg.appendChild(paLayer);
    }
  }

  function renderFolioSidebar(container, opts) {
    const {
      track,
      graph,
      snapshot,
      selectedId = null,
      actorMap = {},
      lang = 'zh',
      onSelectNode = () => {},
      dashboardHref = '/',
    } = opts;

    if (!container || !track || !graph) return;

    const allNodes = graph.nodes || [];
    const priorArt = Array.isArray(track.community_prior_art) ? track.community_prior_art : [];
    const selectedPriorArt = selectedId ? priorArt.find((p) => p.id === selectedId) : null;
    const selectedNode = selectedId && !selectedPriorArt ? allNodes.find((n) => n.id === selectedId) : null;

    // Community Prior Art Inspector
    if (selectedPriorArt) {
      const pa = selectedPriorArt;
      const stText = lang === 'en' ? pa.status_en || pa.status : pa.status_zh || pa.status;
      const badgeCls = pa.status === 'verified' ? 'verified' : pa.status === 'mathlib' ? 'open' : 'claimed';
      const mappedHtml = (pa.mapped_nodes || []).length
        ? (pa.mapped_nodes || [])
            .map((mid) => `<button class="folio-dep-chip" data-jump="${esc(mid)}" type="button">→ ${esc(mid)}</button>`)
            .join('')
        : `<span class="folio-insp-v">—</span>`;
      const declsHtml = (pa.declarations || [])
        .map((d) => `<div style="margin-bottom:3px;"><code>${esc(d)}</code></div>`)
        .join('');
      const extraLinksHtml = (pa.extra_links || [])
        .map(
          (lk) =>
            `<a class="folio-action-link" href="${esc(lk.url)}" target="_blank" rel="noopener">${esc(lk.label)} ↗</a>`
        )
        .join('');

      container.innerHTML = `
        <div class="folio-ribbon inspector-mode">
          <span>${lang === 'en' ? 'PRIOR ART' : '社区参考分支'} · ${esc(pa.id)}</span>
          <button class="folio-back-btn" id="folio-back-overview" type="button">${lang === 'en' ? '← Scale' : '← 规模总览'}</button>
        </div>
        <div class="folio-insp-title">${esc(lang === 'en' ? pa.title_en : pa.title_zh)}</div>
        <div class="folio-insp-file">${esc(pa.repo || '')}</div>
        <div>
          <span class="folio-badge ${badgeCls}">${esc(stText)}</span>
          ${pa.stars ? `<span class="folio-badge blocked">★ ${Number(pa.stars).toLocaleString()}</span>` : ''}
        </div>
        <div class="folio-prior-disclaimer">
          ${
            lang === 'en'
              ? 'External open-source Lean 4 / Mathlib4 prior art curated for reuse. Not counted toward Arena verified milestones or leaderboard.'
              : '外部公开社区 Lean 4 / Mathlib4 可复用参考进展，不计入本赛区已验真节点与排行榜成绩。'
          }
        </div>
        <div class="folio-insp-sec">
          <div class="folio-insp-sec-title">${lang === 'en' ? 'Reusable Highlights' : '可复用引理与进展摘要'}</div>
          <div style="font-size:12px;color:var(--folio-ink-2);line-height:1.55;">${esc(lang === 'en' ? pa.reusable_en : pa.reusable_zh)}</div>
        </div>
        ${
          declsHtml
            ? `<div class="folio-insp-sec">
                <div class="folio-insp-sec-title">${lang === 'en' ? 'Key Modules / Theorems' : '核心模块与定理'}</div>
                <div style="font-family:var(--folio-mono);font-size:11px;color:var(--folio-ink-2);word-break:break-all;">${declsHtml}</div>
              </div>`
            : ''
        }
        <div class="folio-insp-sec">
          <div class="folio-insp-sec-title">${lang === 'en' ? 'Metadata & Track Mapping' : '元数据与赛道映射'}</div>
          <div class="folio-insp-kv"><span class="folio-insp-k">${lang === 'en' ? 'Toolchain' : '工具链'}</span><span class="folio-insp-v">${esc(pa.toolchain || 'Lean 4')}</span></div>
          <div class="folio-insp-kv"><span class="folio-insp-k">${lang === 'en' ? 'Checked' : '核实日期'}</span><span class="folio-insp-v">${esc(pa.verified_date || '2026-12-08')}</span></div>
          <div class="folio-insp-kv"><span class="folio-insp-k">${lang === 'en' ? 'Relevant To' : '对应本赛节点'}</span><div>${mappedHtml}</div></div>
        </div>
        <div class="folio-side-footer" style="margin-top:12px;">
          <div class="folio-side-actions">
            <a class="folio-action-link" href="${esc(pa.url)}" target="_blank" rel="noopener">GitHub Source ↗</a>
            ${extraLinksHtml}
          </div>
        </div>
      `;

      const backBtn = container.querySelector('#folio-back-overview');
      if (backBtn) backBtn.addEventListener('click', () => onSelectNode(null));
      container.querySelectorAll('[data-jump]').forEach((btn) => {
        btn.addEventListener('click', () => onSelectNode(btn.getAttribute('data-jump')));
      });
      return;
    }

    if (!selectedNode) {
      const m = computeTrackMetrics(track, graph, snapshot);
      const ribbonTitle = lang === 'en' ? 'TRACK PROOF SCALE' : '赛道证明规模';
      const kpi1Unit = m.isLean
        ? lang === 'en'
          ? 'Lean 4 module & spec files'
          : '个 .lean 模块与规约文件'
        : lang === 'en'
        ? 'Exact algebraic spec & witness modules'
        : '个精确代数规约与见证模块';
      const kpi1Sub =
        lang === 'en'
          ? `Verified ${m.verifiedCount}/${m.totalNodes} · Frontier open ${m.openCount} · Blocked ${m.blockedCount}`
          : `已验真 ${m.verifiedCount}/${m.totalNodes} 引理 · 前沿可领 ${m.openCount} · 待解锁 ${m.blockedCount}`;

      const kpi2Label =
        lang === 'en' ? 'Track bounty points (pt)' : '赛道悬赏总积分 (pt)';
      const kpi2Sub =
        lang === 'en'
          ? `Earned ${m.earnedPoints} pt · ${m.totalDecls} frozen declarations · ${m.totalSpecChars.toLocaleString()} spec chars`
          : `已兑现 ${m.earnedPoints} pt · ${m.totalDecls} 条冻结声明 · ${m.totalSpecChars.toLocaleString()} 字符 Spec`;

      const kpi3Num = Math.max(m.eventsCount, m.totalPrRefs + m.pgAttempts);
      const kpi3Label =
        lang === 'en'
          ? 'Verification & evolution events (T₀)'
          : '条内核验真与演化轨迹 (T₀)';
      const kpi3Sub =
        lang === 'en'
          ? `${m.totalPrRefs} linked PRs · ${m.pgAttempts} Playground attempts · ${m.totalAntiCheat} anti-cheat blocks`
          : `${m.totalPrRefs} 关联 PR · ${m.pgAttempts} Playground 提交 · ${m.totalAntiCheat} 次防作弊拦截`;

      const hintText =
        lang === 'en'
          ? 'Click any lemma node or bottom golden pin on the tree to inspect frozen Lean 4 declarations, dependencies & agent traces.'
          : '点击左侧任意引理节点或底部金针铆钉，查看冻结声明、依赖关系与 Agent 验真轨迹。';

      const repoBtn =
        track.has_github_repo !== false && track.repo_url
          ? `<a class="folio-action-link" href="${esc(track.repo_url)}" target="_blank" rel="noopener">GitHub Repo ↗</a>`
          : '';
      const pgBtn = track.playground_url
        ? `<a class="folio-action-link" href="${esc(track.playground_url)}" target="_blank" rel="noopener">Playground ↗</a>`
        : '';
      const dashBtn = dashboardHref
        ? `<a class="folio-action-link" href="${esc(dashboardHref)}">${lang === 'en' ? 'Full Dashboard' : '完整看板'}</a>`
        : '';

      const priorArtHtml = priorArt.length
        ? `<div class="folio-prior-sec">
            <div class="folio-prior-head">
              <span class="folio-prior-label">${lang === 'en' ? `Community Prior Art (${priorArt.length})` : `社区已有可复用分支 (${priorArt.length})`}</span>
              <span class="folio-prior-note">${lang === 'en' ? 'External Ref' : '非本赛提交'}</span>
            </div>
            <div class="folio-prior-list">
              ${priorArt
                .map((pa) => {
                  const tagCls = pa.status === 'verified' ? 'is-verified' : pa.status === 'mathlib' ? 'is-mathlib' : '';
                  const stText = lang === 'en' ? pa.status_en || pa.status : pa.status_zh || pa.status;
                  return `<button class="folio-prior-item" data-jump="${esc(pa.id)}" type="button">
                    <div class="folio-prior-item-top">
                      <span class="folio-prior-name">${esc(pa.short_name || pa.repo)}</span>
                      <span class="folio-prior-tag ${tagCls}">${esc(stText)}</span>
                    </div>
                    <div class="folio-prior-sub">${esc(lang === 'en' ? pa.title_en : pa.title_zh)}</div>
                  </button>`;
                })
                .join('')}
            </div>
          </div>`
        : '';

      container.innerHTML = `
        <div class="folio-ribbon">${esc(ribbonTitle)}</div>
        <div class="folio-kpi-list">
          <div class="folio-kpi-block">
            <div class="folio-kpi-num is-blue">${m.fileCount.toLocaleString()}</div>
            <div class="folio-kpi-label">${esc(kpi1Unit)}</div>
            <div class="folio-kpi-sub">${esc(kpi1Sub)}</div>
          </div>
          <div class="folio-kpi-block">
            <div class="folio-kpi-num is-gold">${m.totalPoints.toLocaleString()}</div>
            <div class="folio-kpi-label">${esc(kpi2Label)}</div>
            <div class="folio-kpi-sub">${esc(kpi2Sub)}</div>
          </div>
          <div class="folio-kpi-block">
            <div class="folio-kpi-num is-crimson">${kpi3Num.toLocaleString()}</div>
            <div class="folio-kpi-label">${esc(kpi3Label)}</div>
            <div class="folio-kpi-sub">${esc(kpi3Sub)}</div>
          </div>
        </div>
        ${priorArtHtml}
        <div class="folio-side-footer">
          <div class="folio-side-hint">${esc(hintText)}</div>
          <div class="folio-side-actions">${pgBtn}${repoBtn}${dashBtn}</div>
        </div>
      `;
      container.querySelectorAll('[data-jump]').forEach((btn) => {
        btn.addEventListener('click', () => onSelectNode(btn.getAttribute('data-jump')));
      });
      return;
    }

    // Selected Node Inspector in matching archival parchment style
    const st = (snapshot && snapshot.statusMap && snapshot.statusMap[selectedNode.id]) || selectedNode.status || 'open';
    const ownerId = (snapshot && snapshot.ownerMap && snapshot.ownerMap[selectedNode.id]) ?? selectedNode.owner;
    const ownerActor = ownerId && actorMap[ownerId];
    const ownerName = ownerActor
      ? `${ownerActor.display_name}${ownerActor.kind === 'agent' ? ' (AI)' : ''}`
      : selectedNode.owner_login
      ? `@${selectedNode.owner_login}`
      : lang === 'en'
      ? 'Unclaimed'
      : '待认领';
    const rj = Number(
      (snapshot && snapshot.rejectCount && snapshot.rejectCount[selectedNode.id]) ??
        selectedNode.anticheat_blocks ??
        0
    );
    const traces = (snapshot && snapshot.tracesMap && snapshot.tracesMap[selectedNode.id]) || selectedNode.traces || [];
    const deps = selectedNode.depends_on || [];
    const downstream = allNodes
      .filter((n) => (n.depends_on || []).includes(selectedNode.id))
      .map((n) => n.id);

    const depHtml = deps.length
      ? deps.map((d) => `<button class="folio-dep-chip" data-jump="${esc(d)}" type="button">← ${esc(d)}</button>`).join('')
      : `<span class="folio-insp-v">${lang === 'en' ? 'None (Root Lemma)' : '无前置依赖'}</span>`;

    const downHtml = downstream.length
      ? downstream.map((d) => `<button class="folio-dep-chip" data-jump="${esc(d)}" type="button">→ ${esc(d)}</button>`).join('')
      : '';

    const declsHtml = (selectedNode.declarations || [])
      .map((d) => `<div style="margin-bottom:3px;"><code>${esc(d)}</code></div>`)
      .join('');

    const tracesHtml = traces.length
      ? traces
          .map(
            (tr) => `
          <div class="folio-trace-item${tr.reject ? ' is-reject' : ''}">
            <div class="folio-trace-name">${tr.url ? `<a href="${esc(tr.url)}" target="_blank" rel="noopener">${esc(tr.name)}</a>` : esc(tr.name)}</div>
            <div class="folio-trace-meta">${esc(tr.meta || '')}</div>
          </div>`
          )
          .join('')
      : `<div class="folio-side-hint">${lang === 'en' ? 'No verification trace recorded yet.' : '当前节点尚无 PR 或 Agent 验真记录。'}</div>`;

    container.innerHTML = `
      <div class="folio-ribbon inspector-mode">
        <span>${esc(selectedNode.id)} · ${esc(statusLabel(st, lang))}</span>
        <button class="folio-back-btn" id="folio-back-overview" type="button">${lang === 'en' ? '← Scale' : '← 规模总览'}</button>
      </div>
      <div class="folio-insp-title">${esc(selectedNode.title || selectedNode.id)}</div>
      <div class="folio-insp-file">${esc(selectedNode.file || '')}</div>
      <div>
        <span class="folio-badge ${esc(st)}">${esc(statusLabel(st, lang))}</span>
        ${selectedNode.points ? `<span class="folio-badge claimed">${selectedNode.points} pt</span>` : ''}
        ${rj > 0 ? `<span class="folio-badge reject">⊗ ${rj}</span>` : ''}
      </div>

      <div class="folio-insp-sec">
        <div class="folio-insp-sec-title">${lang === 'en' ? 'Frozen Target Specification' : '冻结目标声明 (Frozen Spec)'}</div>
        <pre class="folio-insp-code">${esc(selectedNode.target_prop || (selectedNode.declarations || []).join('\n') || '—')}</pre>
      </div>

      ${
        declsHtml
          ? `<div class="folio-insp-sec">
              <div class="folio-insp-sec-title">${lang === 'en' ? 'Declarations' : '目标定理 / 见证'}</div>
              <div style="font-family:var(--folio-mono);font-size:11px;color:var(--folio-ink-2);word-break:break-all;">${declsHtml}</div>
            </div>`
          : ''
      }

      <div class="folio-insp-sec">
        <div class="folio-insp-sec-title">${lang === 'en' ? 'Attribution & Dependencies' : '归属与逻辑依赖'}</div>
        <div class="folio-insp-kv"><span class="folio-insp-k">${lang === 'en' ? 'Owner' : '归属 / 认领'}</span><span class="folio-insp-v">${esc(ownerName)}</span></div>
        <div class="folio-insp-kv"><span class="folio-insp-k">${lang === 'en' ? 'Axioms' : '内核公理'}</span><span class="folio-insp-v">${esc((selectedNode.axioms || []).join(', ') || (lang === 'en' ? 'Pending CI' : '待 CI 核验'))}</span></div>
        <div class="folio-insp-kv"><span class="folio-insp-k">${lang === 'en' ? 'Requires' : '前置依赖'}</span><div>${depHtml}</div></div>
        ${downHtml ? `<div class="folio-insp-kv"><span class="folio-insp-k">${lang === 'en' ? 'Unlocks' : '解锁下游'}</span><div>${downHtml}</div></div>` : ''}
      </div>

      <div class="folio-insp-sec">
        <div class="folio-insp-sec-title">${lang === 'en' ? 'PR & Agent Execution Trace' : 'PR 与 Agent 验真轨迹'}</div>
        ${tracesHtml}
      </div>
    `;

    const backBtn = container.querySelector('#folio-back-overview');
    if (backBtn) backBtn.addEventListener('click', () => onSelectNode(null));
    container.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => onSelectNode(btn.getAttribute('data-jump')));
    });
  }

  window.MathFolioRenderer = {
    getTrackFolioMeta,
    computeTrackMetrics,
    renderFolioTree,
    renderFolioSidebar,
    statusLabel,
  };
})();
