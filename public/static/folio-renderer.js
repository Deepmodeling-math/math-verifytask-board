(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const FOLIO_TRACK_META = {
    't0-ekr': {
      numeral: 'FOLIO I',
      symbol: 'EKR(n, k, d)',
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
      symbol: 'Λ_{q}^{⊥}(A) · SIS/LWE',
      zhTag: '后量子格密码核心规约',
      enTag: 'Post-Quantum Lattice Reductions',
    },
    't3-qinfo-zauner': {
      numeral: 'FOLIO IV',
      symbol: 'SIC-POVM · d ≥ 2',
      zhTag: 'Weyl–Heisenberg 基准与充要刻画',
      enTag: 'Weyl–Heisenberg SIC-POVM Architecture',
    },
    't3-apn-walsh': {
      numeral: 'FOLIO V',
      symbol: '𝔽_{2}^{n} APN',
      zhTag: 'Walsh 振幅分布与精确代数见证',
      enTag: 'Quadratic APN & Exact Integer FWHT',
    },
    't4-pubkey-ecc': {
      numeral: 'FOLIO VI',
      symbol: 'RSA · DH · ECC',
      zhTag: '现代公钥密码与椭圆曲线',
      enTag: 'Public-Key Number Theory & ECC',
    },
    't5-sym-zk': {
      numeral: 'FOLIO VII',
      symbol: 'AES · SHA · ZKP',
      zhTag: '对称密码、哈希与零知识证明',
      enTag: 'Symmetric Ciphers, Hashing & ZKP',
    },
  };

  const NODE_HUMAN_CATALOG = {
    't0-ekr:M0': {
      title_zh: '子集度数基础校准',
      title_en: 'Subset Degree Calibration',
      formula_zh: 'deg(D) ≤ |F|，deg(∅) = |F|',
      formula_en: 'deg(D) ≤ |F|, deg(∅) = |F|',
    },
    't0-ekr:M1': {
      title_zh: '组合建模与双重计数',
      title_en: 'Double Counting & Degree Bound',
      formula_zh: 'd-度求和恒等式与平均度上界',
      formula_en: 'd-Degree Sum & Upper Bound',
    },
    't0-ekr:M2': {
      title_zh: 'Kneser 图谱与独立数界',
      title_en: 'Kneser Graph Spectrum Bound',
      formula_zh: 'KG(n, k) 谱与 Hoffman–Lovász 界',
      formula_en: 'KG(n, k) & Hoffman–Lovász Bound',
    },
    't0-ekr:M3': {
      title_zh: '加权伪邻接算子矛盾',
      title_en: 'Pseudo-Adjacency Contradiction',
      formula_zh: '排除高最小 d-度相交集族',
      formula_en: 'No High Min d-Degree Family',
    },
    't0-ekr:M4': {
      title_zh: '二项式与特征值比值界',
      title_en: 'Binomial & Eigenvalue Bounds',
      formula_zh: '二项式系数单调与谱比估计',
      formula_en: 'Binomial Ratio Inequalities',
    },
    't0-ekr:M5': {
      title_zh: 'Huang–Zhang d-度 EKR 主定理',
      title_en: 'Huang–Zhang d-Degree EKR Theorem',
      formula_zh: '相交 k-一致集族的最小 d-度极值界（定理 1.1）',
      formula_en: 'Extremal Min d-Degree Bound for Intersecting k-Families',
    },
    't1-goldbach:M0': {
      title_zh: '素数分解基础校准',
      title_en: 'Small Cases & Calibration',
      formula_zh: '4 = 2 + 2，6 = 3 + 3 与平移归约',
      formula_en: '4 = 2 + 2, 6 = 3 + 3 & Shifts',
    },
    't1-goldbach:M1': {
      title_zh: '哥猜计数正性等价',
      title_en: 'Counting Positivity Equivalence',
      formula_zh: 'r_{2}(n) > 0 ⇔ n 可表为两素数之和',
      formula_en: 'r_{2}(n) > 0 ⇔ n = p + q',
    },
    't1-goldbach:M2': {
      title_zh: '二元推三元弱哥猜',
      title_en: 'Binary ⇒ Ternary Reduction',
      formula_zh: '强哥猜 ⇒ 奇数 n ≥ 7 为三素数之和',
      formula_en: 'Strong ⇒ Odd n ≥ 7 Sum of 3 Primes',
    },
    't1-goldbach:M3': {
      title_zh: '千以内有限区间验证',
      title_en: 'Bounded Verification (n ≤ 1000)',
      formula_zh: '∀ 偶数 4 ≤ n ≤ 1000 成立',
      formula_en: '∀ even 4 ≤ n ≤ 1000',
    },
    't1-goldbach:M4': {
      title_zh: '陈景润定理 (1 + 2)',
      title_en: "Chen's Theorem (1 + 2)",
      formula_zh: '2n = p + P_{2}（线性加权筛法）',
      formula_en: '2n = p + P_{2} (Linear Sieve)',
    },
    't1-goldbach:M5': {
      title_zh: '强哥德巴赫猜想',
      title_en: 'Strong Goldbach Conjecture',
      formula_zh: '∀ 偶数 2n ≥ 4，∃ 素数 p, q 使 2n = p + q',
      formula_en: '∀ even 2n ≥ 4, ∃ primes p, q with 2n = p + q',
    },
    't2-crypto:M0': {
      title_zh: '格范数与原点校准',
      title_en: 'Norm & Lattice Origin Calibration',
      formula_zh: '‖0‖_{1} = 0，0 ∈ Λ_{q}^{⊥}(A) 与单调性',
      formula_en: '‖0‖_{1} = 0, 0 ∈ Λ_{q}^{⊥}(A)',
    },
    't2-crypto:M1': {
      title_zh: 'q-进正交格子群封闭性',
      title_en: 'q-ary Lattice Subgroup Closure',
      formula_zh: 'Λ_{q}^{⊥}(A) 对加法与取反封闭',
      formula_en: 'Subgroup Closure of Λ_{q}^{⊥}(A)',
    },
    't2-crypto:M2': {
      title_zh: '格向量范数不等式',
      title_en: 'Lattice Norm Inequalities',
      formula_zh: '‖x‖_{2}^{2} ≤ ‖x‖_{1}^{2} 且 ‖x‖_{∞} ≤ ‖x‖_{1}',
      formula_en: 'ℓ_{2}^{2} ≤ ℓ_{1}^{2} and ℓ_{∞} ≤ ℓ_{1}',
    },
    't2-crypto:M3': {
      title_zh: 'Ajtai 鸽笼短向量存在',
      title_en: 'Ajtai Pigeonhole Short Vector',
      formula_zh: '2^{m} > q^{n} ⇒ Λ_{q}^{⊥}(A) 含非零短向量',
      formula_en: 'Short Vector in Λ_{q}^{⊥}(A)',
    },
    't2-crypto:M4': {
      title_zh: 'LWE 加法同态与噪声界',
      title_en: 'LWE Homomorphism & Noise Bound',
      formula_zh: '密文线性组合与误差增长控制',
      formula_en: 'Additive Homomorphism & Error Bound',
    },
    't2-crypto:M5': {
      title_zh: 'SIS 欧氏短向量存在定理',
      title_en: 'SIS Euclidean Existence Theorem',
      formula_zh: '2^{m} > q^{n} ⇒ ∃ x ≠ 0 ∈ Λ_{q}^{⊥}(A)，‖x‖_{2}^{2} ≤ m',
      formula_en: '2^{m} > q^{n} ⇒ ∃ x ≠ 0 ∈ Λ_{q}^{⊥}(A), ‖x‖_{2}^{2} ≤ m',
    },
    't3-qinfo-zauner:M1': {
      title_zh: '量子比特 (d = 2) 基准态',
      title_en: 'Qubit (d = 2) SIC Fiducial',
      formula_zh: 'ℂ^{2} 精确 Weyl–Heisenberg 基准向量',
      formula_en: 'Exact Fiducial Vector in ℂ^{2}',
    },
    't3-qinfo-zauner:M2': {
      title_zh: 'Bos–Waldron 定理必要性',
      title_en: 'Bos–Waldron Thm. 2.1 Necessity',
      formula_zh: 'SIC-POVM ⇒ 重叠框架势达到下界',
      formula_en: 'SIC-POVM ⇒ Overlap Characterization',
    },
    't3-qinfo-zauner:M3': {
      title_zh: 'Bos–Waldron 定理充分性',
      title_en: 'Bos–Waldron Thm. 2.1 Sufficiency',
      formula_zh: '重叠条件 ⇒ 任意维 d ≥ 1 SIC 成立',
      formula_en: 'Overlap Condition ⇒ SIC for d ≥ 1',
    },
    't3-qinfo-zauner:M4': {
      title_zh: 'Zauner 猜想（任意有限维）',
      title_en: "Zauner's Conjecture (All d ≥ 2)",
      formula_zh: '∀ 有限维 d ≥ 2，Weyl–Heisenberg SIC 基准态存在性',
      formula_en: 'Weyl–Heisenberg SIC Fiducial for All d ≥ 2',
    },
    't3-apn-walsh:T1': {
      title_zh: '6 维非经典二次 APN 见证',
      title_en: 'n = 6 Non-Classical Quadratic APN',
      formula_zh: '𝔽_{2}^{6} · 谱 [0^{46}, 2^{16}, 4^{1}]',
      formula_en: '𝔽_{2}^{6} · Spectrum [0^{46}, 2^{16}, 4^{1}]',
    },
    't3-apn-walsh:T2': {
      title_zh: '8 维经典二次 APN 见证',
      title_en: 'n = 8 Classical Quadratic APN',
      formula_zh: 'i = 17 · 谱 [0^{170}, 2^{85}]',
      formula_en: 'i = 17 · Spectrum [0^{170}, 2^{85}]',
    },
    't3-apn-walsh:T3': {
      title_zh: '8 维已知非经典 APN 见证',
      title_en: 'n = 8 Known Non-Classical APN',
      formula_zh: 'i ∈ {13, …, 16} · 精确整数 FWHT',
      formula_en: 'i ∈ {13, …, 16} · Exact Integer FWHT',
    },
    't3-apn-walsh:T4': {
      title_zh: '8 维二次 APN 前沿问题 6.1',
      title_en: 'Open Frontier APN (n = 8, Problem 6.1)',
      formula_zh: '𝔽_{2}^{8} → 𝔽_{2}^{8} 非经典谱 i ∈ {1, …, 12}（权重 0.45）',
      formula_en: 'Non-Classical Walsh Spectrum i ∈ {1, …, 12}',
    },
    't4-pubkey-ecc:C1': {
      title_zh: '欧拉定理与 RSA 模逆元',
      title_en: "Euler's Theorem & RSA Inverse",
      formula_zh: 'a^{φ(N)} ≡ 1 (mod N) · ed ≡ 1 (mod φ(N))',
      formula_en: 'a^{φ(N)} ≡ 1 (mod N), ed ≡ 1 (mod φ(N))',
    },
    't4-pubkey-ecc:C2': {
      title_zh: '中国剩余定理与 RSA-CRT',
      title_en: 'Chinese Remainder Theorem & RSA-CRT',
      formula_zh: 'ℤ/pqℤ ≅ ℤ/pℤ × ℤ/qℤ · 全明文正确性',
      formula_en: 'ℤ/pqℤ ≅ ℤ/pℤ × ℤ/qℤ · All-Message RSA',
    },
    't4-pubkey-ecc:C3': {
      title_zh: 'Diffie–Hellman 与离散对数',
      title_en: 'Diffie–Hellman & Discrete Log',
      formula_zh: 'g^{ab} = (g^{a})^{b} = (g^{b})^{a} · CDH/DLP',
      formula_en: 'g^{ab} = (g^{a})^{b} = (g^{b})^{a} · CDH/DLP',
    },
    't4-pubkey-ecc:C4': {
      title_zh: '椭圆曲线群律与结合律',
      title_en: 'Elliptic Curve Group Law',
      formula_zh: 'E(𝔽_{p}): y^{2} = x^{3} + ax + b 构成阿贝尔群',
      formula_en: 'E(𝔽_{p}): y^{2} = x^{3} + ax + b Abelian Group',
    },
    't4-pubkey-ecc:C5': {
      title_zh: 'ECDLP 与双线性配对',
      title_en: 'ECDLP & Bilinear Pairings',
      formula_zh: 'Q = [k]P · e(aP, bQ) = e(P, Q)^{ab}',
      formula_en: 'Q = [k]P · e(aP, bQ) = e(P, Q)^{ab}',
    },
    't4-pubkey-ecc:C6': {
      title_zh: '现代公钥密码核心定理体系',
      title_en: 'Modern Public-Key Foundations (RSA · DH · ECC)',
      formula_zh: 'RSA 分解 · DH 离散对数 · ECC 群律与配对（Shor 迁移界 → T2）',
      formula_en: 'RSA Factoring · DH DLP · ECC Group Law & Pairings',
    },
    't5-sym-zk:S1': {
      title_zh: '有限域逆元与 AES S 盒',
      title_en: 'GF(2^{8}) Inversion & AES S-Box',
      formula_zh: '𝔽_{2}^{8} 乘法逆元 + 仿射变换 · SPN 可逆性',
      formula_en: '𝔽_{2}^{8} Inversion + Affine Map · SPN Bijection',
    },
    't5-sym-zk:S2': {
      title_zh: '差分/线性分析与宽轨迹界',
      title_en: 'Differential/Linear & Wide Trail',
      formula_zh: 'δ(S) ≤ 4 · 4 轮活跃 S 盒 ≥ 25（联动 T3-B）',
      formula_en: 'δ(S) ≤ 4 · 4-Round Active S-Boxes ≥ 25 (T3-B)',
    },
    't5-sym-zk:S3': {
      title_zh: '抗碰撞哈希：MD 与海绵结构',
      title_en: 'Collision-Resistant Hash: MD & Sponge',
      formula_zh: '压缩函数抗碰撞 ⇒ SHA-256 / SHA-3 归约',
      formula_en: 'Compression CR ⇒ SHA-256 / SHA-3 Reduction',
    },
    't5-sym-zk:S4': {
      title_zh: 'Schwartz–Zippel 多项式引理',
      title_en: 'Schwartz–Zippel Polynomial Lemma',
      formula_zh: 'Pr[P(r) = 0] ≤ d / |S|（KZG / FRI 核心）',
      formula_en: 'Pr[P(r) = 0] ≤ d / |S| (KZG / FRI Core)',
    },
    't5-sym-zk:S5': {
      title_zh: 'Sigma 协议与 Fiat–Shamir',
      title_en: 'Sigma Protocols & Fiat–Shamir',
      formula_zh: '三轮零知识 + 随机预言机 ⇒ NIZK / Schnorr',
      formula_en: '3-Move HVZK + Hash Oracle ⇒ NIZK / Schnorr',
    },
    't5-sym-zk:S6': {
      title_zh: '对称密码、哈希与零知识体系',
      title_en: 'Symmetric, Hash & Zero-Knowledge Foundations',
      formula_zh: 'AES 宽轨迹 · SHA 抗碰撞 · Schwartz–Zippel + Fiat–Shamir',
      formula_en: 'AES Wide Trail · SHA CR · Schwartz–Zippel + Fiat–Shamir',
    },
  };

  const PRIOR_ART_DISPLAY = {
    'PA-GB-1': { zh: '强哥猜开放路线图', en: 'Strong Goldbach Roadmap' },
    'PA-GB-2': { zh: '陈景润 1+2 形式化', en: 'Chen 1+2 Formalization' },
    'PA-GB-3': { zh: '例外集 0.345 指数界', en: 'Exceptional Set 0.345' },
    'PA-GB-4': { zh: '圆法主次弧工具库', en: 'Circle Method Toolkit' },
    'PA-GB-5': { zh: '三素数弱哥猜证明', en: 'Ternary Goldbach Proof' },
    'PA-GB-6': { zh: '素数定理与筛法库', en: 'PNT+ & Selberg Sieve' },
    'PA-EKR-1': { zh: 'Kneser 图与 Lovász', en: 'Kneser & Lovász' },
    'PA-EKR-2': { zh: 'Mathlib 相交集族', en: 'Mathlib Set Families' },
    'PA-LAT-1': { zh: '格密码论文形式化', en: 'Lattice Papers in Lean 4' },
    'PA-LAT-2': { zh: 'Mathlib 数的几何', en: 'Mathlib Geometry' },
    'PA-ZAU-1': { zh: '任意维 SIC 存在性', en: 'All-Dim SIC Proof' },
    'PA-ZAU-2': { zh: 'Ozols 端到端 SIC', en: 'Ozols SIC Existence' },
    'PA-APN-1': { zh: 'APN 线性度上界', en: 'APN Linearity Bounds' },
    'PA-APN-2': { zh: '奇维 Parseval 谱', en: 'Odd Parseval & Lifts' },
    'PA-PK-1': { zh: 'Mathlib 椭圆曲线与数论', en: 'Mathlib ECC & Number Theory' },
    'PA-PK-2': { zh: 'RSA 与 ElGamal 语义安全', en: 'RSA & ElGamal Security' },
    'PA-PK-3': { zh: '纯 Lean 4 RSA 第一性证明', en: 'First-Principles RSA' },
    'PA-PK-4': { zh: '椭圆曲线与 ECDLP 形式化', en: 'Elliptic Curves & ECDLP' },
    'PA-ZK-1': { zh: 'ArkLib 零知识证明库', en: 'ArkLib SNARK Library' },
    'PA-ZK-2': { zh: 'VCVio 博弈密码框架', en: 'VCVio Game-Based Crypto' },
    'PA-ZK-3': { zh: 'Proven-ZK 电路验证库', en: 'Proven-ZK Circuits' },
    'PA-ZK-4': { zh: '有限域与哈希/签名核验', en: 'Finite Fields & SHA-256' },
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

  function normalizeMathString(raw) {
    let s = String(raw ?? '');
    if (!s) return '';
    // Replace any leaked LaTeX commands with clean Unicode mathematical symbols
    const latexMap = [
      [/\\forall\b/g, '∀'],
      [/\\exists\b/g, '∃'],
      [/\\subseteq\b/g, '⊆'],
      [/\\subset\b/g, '⊂'],
      [/\\notin\b/g, '∉'],
      [/\\in\b/g, '∈'],
      [/\\leq?\b/g, '≤'],
      [/\\geq?\b/g, '≥'],
      [/\\neq\b/g, '≠'],
      [/\\equiv\b/g, '≡'],
      [/\\approx\b/g, '≈'],
      [/\\ll\b/g, '≪'],
      [/\\gg\b/g, '≫'],
      [/\\Rightarrow\b/g, '⇒'],
      [/\\Leftrightarrow\b/g, '⇔'],
      [/\\rightarrow\b|\\to\b/g, '→'],
      [/\\leftrightarrow\b/g, '↔'],
      [/\\sum\b/g, '∑'],
      [/\\prod\b/g, '∏'],
      [/\\infty\b/g, '∞'],
      [/\\perp\b/g, '⊥'],
      [/\\emptyset\b/g, '∅'],
      [/\\varepsilon\b|\\epsilon\b/g, 'ε'],
      [/\\zeta\b/g, 'ζ'],
      [/\\delta\b/g, 'δ'],
      [/\\lambda\b/g, 'λ'],
      [/\\Lambda\b/g, 'Λ'],
      [/\\ell\b/g, 'ℓ'],
      [/\\langle\b/g, '⟨'],
      [/\\rangle\b/g, '⟩'],
      [/\\sqrt\b/g, '√'],
      [/\\\|/g, '‖'],
    ];
    for (const [re, rep] of latexMap) s = s.replace(re, rep);

    // Normalize common ASCII & mixed-Unicode math tokens to explicit _{...} / ^{...}
    s = s
      .replace(/\bF_2\^([A-Za-z0-9]+)/g, '𝔽_{2}^{$1}')
      .replace(/𝔽₂ⁿ/g, '𝔽_{2}^{n}')
      .replace(/𝔽₂⁶/g, '𝔽_{2}^{6}')
      .replace(/𝔽₂⁸/g, '𝔽_{2}^{8}')
      .replace(/𝔽_([A-Za-z0-9]+)/g, '𝔽_{$1}')
      .replace(/Λ_q\^⊥/g, 'Λ_{q}^{⊥}')
      .replace(/‖x‖₂²/g, '‖x‖_{2}^{2}')
      .replace(/ℓ₂²/g, 'ℓ_{2}^{2}')
      .replace(/ℓ₁²/g, 'ℓ_{1}^{2}')
      .replace(/ℓ∞/g, 'ℓ_{∞}')
      .replace(/\bP₂\b/g, 'P_{2}')
      .replace(/\bT₀\b/g, 'T_{0}')
      .replace(/\(log X\)³/g, '(log X)^{3}')
      .replace(/X\^\(([^)]+)\)/g, 'X^{$1}')
      .replace(/([0-9A-Za-z])\^\(([^)]+)\)/g, '$1^{$2}')
      .replace(/\b([024q])\^([0-9mn]+)\b/g, '$1^{$2}')
      .replace(/([0-9])⁰/g, '$1^{0}');
    return s;
  }

  function parseMathTokens(raw) {
    const s = normalizeMathString(raw);
    const tokens = [];
    const re = /(\^\{([^}]+)\}|_\{([^}]+)\})/g;
    let last = 0;
    let m;
    while ((m = re.exec(s)) !== null) {
      if (m.index > last) {
        tokens.push({ type: 'text', value: s.slice(last, m.index) });
      }
      if (m[2] !== undefined) {
        tokens.push({ type: 'sup', value: m[2] });
      } else if (m[3] !== undefined) {
        tokens.push({ type: 'sub', value: m[3] });
      }
      last = re.lastIndex;
    }
    if (last < s.length) {
      tokens.push({ type: 'text', value: s.slice(last) });
    }
    return tokens;
  }

  function formatMathHtml(raw) {
    const tokens = parseMathTokens(raw);
    return tokens
      .map((tk) => {
        if (tk.type === 'sup') return `<sup class="m-sup">${esc(tk.value)}</sup>`;
        if (tk.type === 'sub') return `<sub class="m-sub">${esc(tk.value)}</sub>`;
        return esc(tk.value);
      })
      .join('');
  }

  function plainMathText(raw) {
    const supMap = {
      '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
      n: 'ⁿ', m: 'ᵐ', i: 'ⁱ', '+': '⁺', '-': '⁻', '−': '⁻', '⊥': '⊥',
    };
    const subMap = {
      '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
      '∞': '∞',
    };
    return parseMathTokens(raw)
      .map((tk) => {
        if (tk.type === 'sup') {
          const conv = Array.from(tk.value).map((c) => supMap[c] || null);
          return conv.every(Boolean) ? conv.join('') : `^(${tk.value})`;
        }
        if (tk.type === 'sub') {
          const conv = Array.from(tk.value).map((c) => subMap[c] || null);
          return conv.every(Boolean) ? conv.join('') : tk.value;
        }
        return tk.value;
      })
      .join('');
  }

  function svgMathMarkup(raw, baseFontSize = 12) {
    const tokens = parseMathTokens(raw);
    if (!tokens.length) return '';
    const hasScript = tokens.some((tk) => tk.type !== 'text');
    if (!hasScript) return esc(tokens.map((tk) => tk.value).join(''));
    const supY = -0.34 * baseFontSize;
    const subY = 0.24 * baseFontSize;
    const scriptSize = (0.72 * baseFontSize).toFixed(1);
    let curY = 0;
    let out = '';
    for (const tk of tokens) {
      const targetY = tk.type === 'sup' ? supY : tk.type === 'sub' ? subY : 0;
      const dy = targetY - curY;
      curY = targetY;
      const dyAttr = Math.abs(dy) > 0.05 ? ` dy="${dy.toFixed(2)}"` : '';
      const fsAttr = tk.type !== 'text' ? ` font-size="${scriptSize}"` : '';
      out += `<tspan${dyAttr}${fsAttr}>${esc(tk.value)}</tspan>`;
    }
    return out;
  }

  function appendSvgMath(textEl, raw, baseFontSize = 12) {
    while (textEl.firstChild) textEl.removeChild(textEl.firstChild);
    const tokens = parseMathTokens(raw);
    if (!tokens.length) return;
    const hasScript = tokens.some((tk) => tk.type !== 'text');
    if (!hasScript) {
      textEl.textContent = tokens.map((tk) => tk.value).join('');
      return;
    }
    const supY = -0.34 * baseFontSize;
    const subY = 0.24 * baseFontSize;
    const scriptSize = (0.72 * baseFontSize).toFixed(1);
    let curY = 0;

    tokens.forEach((tk) => {
      const targetY = tk.type === 'sup' ? supY : tk.type === 'sub' ? subY : 0;
      const dy = targetY - curY;
      curY = targetY;
      const attrs = {};
      if (Math.abs(dy) > 0.05) attrs.dy = dy.toFixed(2);
      if (tk.type !== 'text') attrs['font-size'] = scriptSize;
      const tspan = svgEl('tspan', attrs);
      tspan.textContent = tk.value;
      textEl.appendChild(tspan);
    });
  }

  function estimateVisualWidth(raw, fontSize = 13) {
    const tokens = parseMathTokens(raw);
    let width = 0;
    for (const tk of tokens) {
      const scale = tk.type === 'text' ? 1 : 0.68;
      for (const ch of tk.value) {
        if (/[\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF]/.test(ch)) {
          width += 1.02 * fontSize * scale;
        } else if (/[ilI1.,·:;|()\[\]{}' ]/.test(ch)) {
          width += 0.36 * fontSize * scale;
        } else if (/[MW@∀∃∑∏𝔽ℂΛ]/.test(ch)) {
          width += 0.78 * fontSize * scale;
        } else {
          width += 0.57 * fontSize * scale;
        }
      }
    }
    return width;
  }

  function truncateVisual(raw, maxWidthPx, fontSize = 12) {
    const s = normalizeMathString(raw);
    if (estimateVisualWidth(s, fontSize) <= maxWidthPx) return s;
    // Strip braces if truncating plain text so we never leave dangling ^{
    const plain = plainMathText(s);
    let acc = '';
    for (const ch of plain) {
      if (estimateVisualWidth(acc + ch + '…', fontSize) > maxWidthPx) break;
      acc += ch;
    }
    return acc.trimEnd() + '…';
  }

  function humanizeIdentifier(raw) {
    let s = String(raw ?? '').trim();
    if (!s) return '';
    if (s.includes(' : ')) s = s.split(' : ')[0].trim();
    if (s.includes('#')) s = s.split('#').pop().trim();
    if (s.includes('/')) s = s.split('/').pop().trim();
    s = s.replace(/\.lean$/i, '');
    if (s.includes('.')) s = s.split('.').pop().trim();
    s = s.replace(/^[MmTt]\d+_/, '');
    s = s
      .replace(/_/g, ' ')
      .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
      .replace(/\s+/g, ' ')
      .trim();
    if (!s) return String(raw ?? '');
    return s
      .split(' ')
      .map((w) => {
        if (/^(ekr|sis|lwe|apn|sic|povm|fwht|grh|pnt|and|or)$/i.test(w)) return w.toUpperCase();
        if (/^iff$/i.test(w)) return '⇔';
        return w.charAt(0).toUpperCase() + w.slice(1);
      })
      .join(' ');
  }

  function getNodeDisplay(node, track, lang = 'zh') {
    if (!node) return { title: '', formula: '' };
    const trackId = (track && track.id) || '';
    const key = `${trackId}:${node.id}`;
    const cat = NODE_HUMAN_CATALOG[key] || null;
    const isEn = lang === 'en';

    let title = isEn
      ? (cat && cat.title_en) || node.title_en || node.title || node.id
      : (cat && cat.title_zh) || node.title_zh || node.title || node.id;

    // Clean any lingering engineering underscore/identifier names on dynamic nodes
    if (/^[A-Za-z0-9_.]*_[A-Za-z0-9_.]*$/.test(String(title).trim())) {
      title = humanizeIdentifier(title);
    }

    let formula = isEn
      ? (cat && cat.formula_en) || node.formula_en || ''
      : (cat && cat.formula_zh) || node.formula_zh || '';

    if (!formula) {
      const stagePrefix = isEn ? `Stage ${node.id}` : `阶段 ${node.id}`;
      formula = stagePrefix;
    }

    return {
      title: normalizeMathString(title),
      formula: normalizeMathString(formula),
    };
  }

  function getPriorArtDisplay(pa, lang = 'zh') {
    if (!pa) return '';
    const isEn = lang === 'en';
    const cat = PRIOR_ART_DISPLAY[pa.id];
    if (cat) return isEn ? cat.en : cat.zh;
    if (isEn && pa.display_en) return pa.display_en;
    if (!isEn && pa.display_zh) return pa.display_zh;
    const rawTitle = isEn ? pa.title_en || pa.short_name || pa.repo : pa.title_zh || pa.short_name || pa.repo;
    return String(rawTitle || '').replace(/_/g, ' ');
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

    const eventsCount = Number(
      graph && typeof graph.events_count === 'number'
        ? graph.events_count
        : ((graph && graph.events) || []).length
    );
    const pgAttempts = Number((track && track.playground && track.playground.total_attempts) || 0);
    const isBlueprint = Boolean(track && track.tier === 'blueprint');
    const isLean = Boolean(
      track && (track.has_github_repo !== false || String(track.lean_toolchain || '').toLowerCase().includes('lean'))
    );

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
      isBlueprint,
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

  function buildPinItems(node, track, pinCount, lang = 'zh') {
    const items = [];
    const isEn = lang === 'en';
    const disp = getNodeDisplay(node, track, lang);
    const decls = node.declarations || [];
    for (let i = 0; i < decls.length; i++) {
      const d = decls[i];
      items.push({
        kind: 'decl',
        title: isEn
          ? decls.length > 1
            ? `Formal Statement #${i + 1}`
            : `Target Statement · ${disp.title}`
          : decls.length > 1
          ? `形式化目标声明 #${i + 1}`
          : `目标命题 · ${disp.title}`,
        detail: `${disp.formula}\n${isEn ? 'Identifier' : '形式化标识'}: ${d}`,
        nodeId: node.id,
      });
    }
    const traces = node.traces || [];
    for (const tr of traces) {
      items.push({
        kind: tr.reject ? 'reject' : 'trace',
        title: tr.name || (isEn ? 'Verification Trace' : '内核验真记录'),
        detail: tr.meta || '',
        nodeId: node.id,
      });
    }
    const specs = (track && track.spec_files) || [];
    let si = 0;
    while (items.length < pinCount) {
      const sf = specs[si % Math.max(1, specs.length)] || '';
      const specLabel = isEn
        ? si === 0
          ? 'Frozen Specification'
          : si === 1
          ? 'Subproblem Registry'
          : 'Suggested Decomposition'
        : si === 0
        ? '冻结规约模块'
        : si === 1
        ? '子题登记规约'
        : '推荐拆题蓝图';
      items.push({
        kind: 'spec',
        title: specLabel,
        detail: sf ? `${isEn ? 'Source module' : '对应源码模块'}: ${sf}` : disp.formula,
        nodeId: node.id,
      });
      si += 1;
    }
    return items.slice(0, pinCount);
  }

  function wireFolioDelegation(svg) {
    if (!svg || svg.__folioDelegated) return;
    svg.__folioDelegated = true;
    let lastHover = null;
    let lastTtKey = null;

    svg.addEventListener('click', (ev) => {
      const h = svg.__folioHandlers;
      if (!h) return;
      h.onHideTooltip();
      const target = ev.target && ev.target.closest ? ev.target.closest('[data-folio-id]') : null;
      if (target) {
        ev.stopPropagation();
        h.onSelectNode(target.getAttribute('data-folio-id'));
        return;
      }
      h.onSelectNode(null);
    });

    svg.addEventListener('keydown', (ev) => {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      const h = svg.__folioHandlers;
      if (!h) return;
      const target = ev.target && ev.target.closest ? ev.target.closest('[data-folio-id]') : null;
      if (target) {
        ev.preventDefault();
        h.onSelectNode(target.getAttribute('data-folio-id'));
      }
    });

    svg.addEventListener('pointermove', (ev) => {
      if (ev.pointerType === 'touch') return;
      const h = svg.__folioHandlers;
      if (!h) return;
      const ttEl = ev.target && ev.target.closest ? ev.target.closest('[data-tt-key]') : null;
      const hovEl = ev.target && ev.target.closest ? ev.target.closest('[data-hover-id]') : null;
      const hid = hovEl ? hovEl.getAttribute('data-hover-id') : null;
      if (hid !== lastHover) {
        lastHover = hid;
        h.onHoverNode(hid);
      }
      if (ttEl) {
        const key = ttEl.getAttribute('data-tt-key');
        const tt = h.tooltips && h.tooltips[key];
        if (tt) {
          lastTtKey = key;
          h.onShowTooltip(ev, tt.head, tt.body);
          return;
        }
      }
      if (lastTtKey !== null) {
        lastTtKey = null;
        h.onHideTooltip();
      }
    });

    svg.addEventListener('pointerleave', () => {
      const h = svg.__folioHandlers;
      if (lastHover !== null) {
        lastHover = null;
        if (h) h.onHoverNode(null);
      }
      if (lastTtKey !== null) {
        lastTtKey = null;
        if (h) h.onHideTooltip();
      }
    });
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
      layoutMode = 'auto',
      onSelectNode = () => {},
      onHoverNode = () => {},
      onShowTooltip = () => {},
      onHideTooltip = () => {},
    } = opts;

    if (!svg || !track || !graph) return;
    wireFolioDelegation(svg);

    const priorArt = Array.isArray(track.community_prior_art) ? track.community_prior_art : [];
    const hasPriorArt = priorArt.length > 0;
    const isPortrait =
      layoutMode === 'portrait' || (layoutMode !== 'landscape' && typeof window !== 'undefined' && window.innerWidth < 700);
    svg.dataset.folioLayout = isPortrait ? 'portrait' : 'landscape';

    const allNodes = graph.nodes || [];
    const primaryNodes = allNodes.filter((n) => n.kind !== 'reduction_gate' && n.kind !== 'sublemma');
    if (!primaryNodes.length) {
      svg.innerHTML = '';
      return;
    }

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
    const blueColor = colorByName('blue');
    const goldColor = colorByName('gold');
    const crimsonColor = colorByName('crimson');
    const greenColor = colorByName('green');

    const count = branchNodes.length;
    const W = isPortrait ? 460 : 980;
    const rootX = W / 2;
    const rootRuleY = isPortrait ? 82 : 104;
    const rootAnchorY = isPortrait ? 91 : 113;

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

    const focusId = hoverId || selectedId;
    const focusRelated = new Set();
    if (focusId) {
      focusRelated.add(focusId);
      const focusPa = priorArt.find((p) => p.id === focusId);
      if (focusPa) {
        for (const mid of focusPa.mapped_nodes || []) focusRelated.add(mid);
      }
      for (const e of graph.edges || []) {
        if (e.from === focusId) focusRelated.add(e.to);
        if (e.to === focusId) focusRelated.add(e.from);
      }
      if (focusId === rootNode.id) {
        branchNodes.forEach((b) => focusRelated.add(b.id));
      }
    }

    // Compute branch coordinates
    const posMap = {};
    posMap[rootNode.id] = { x: rootX, y: rootAnchorY };
    const coords = [];

    if (isPortrait) {
      const startY = 152;
      const rowStep = 114;
      for (let i = 0; i < count; i++) {
        const row = Math.floor(i / 2);
        const col = i % 2;
        const isLastAlone = i === count - 1 && count % 2 === 1;
        const x = isLastAlone ? rootX : col === 0 ? 116 : 344;
        const y = startY + row * rowStep + (isLastAlone ? 8 : col === 1 ? 16 : 0);
        coords.push({ x, y, isLastAlone });
      }
    } else {
      const layoutPresets = {
        1: [{ x: 490, y: 310 }],
        2: [{ x: 290, y: 316 }, { x: 690, y: 292 }],
        3: [{ x: 196, y: 332 }, { x: 490, y: 368 }, { x: 784, y: 286 }],
        4: [{ x: 145, y: 350 }, { x: 375, y: 268 }, { x: 605, y: 360 }, { x: 835, y: 264 }],
        5: [{ x: 114, y: 358 }, { x: 300, y: 264 }, { x: 490, y: 372 }, { x: 680, y: 268 }, { x: 866, y: 348 }],
        6: [{ x: 98, y: 360 }, { x: 256, y: 278 }, { x: 412, y: 374 }, { x: 566, y: 288 }, { x: 720, y: 364 }, { x: 874, y: 252 }],
      };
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
    }

    const lastNodeY = coords.length ? Math.max(...coords.map((c) => c.y)) : 260;
    const pinBaseY = isPortrait ? lastNodeY + 98 : 516;
    const paItems = priorArt.slice(0, 6);
    const paRows = isPortrait ? Math.ceil(paItems.length / 2) : (hasPriorArt ? 1 : 0);
    const H = isPortrait
      ? (hasPriorArt ? pinBaseY + 86 + paRows * 46 + 14 : pinBaseY + 54)
      : (hasPriorArt ? 658 : 610);

    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tooltips = {};
    const subStemsParts = [];
    const branchesParts = [];
    const depArcsParts = [];
    const pinsParts = [];
    const nodesParts = [];

    let prevColorName = '';
    const totalPinSlots = branchNodes.reduce((acc, n, i) => {
      const pCount = isPortrait ? 2 : (count <= 3 ? 3 : i % 2 === 0 ? 3 : 2);
      return acc + pCount;
    }, 0);
    const pinMarginL = isPortrait ? 34 : (count <= 3 ? 115 : 64);
    const pinMarginR = pinMarginL;
    const pinStep = totalPinSlots > 1 ? (W - pinMarginL - pinMarginR) / (totalPinSlots - 1) : 0;
    let globalPinIdx = 0;

    branchNodes.forEach((node, idx) => {
      const { x: nx, y: ny, isLastAlone } = coords[idx];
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
      const dimCls = isDim ? ' folio-dimmed' : '';

      // 1. Cubic Bezier from Root Anchor to Branch Node Anchor
      const dx = nx - rootX;
      const dy = ny - rootAnchorY;
      const cp1 = isPortrait
        ? { x: rootX + dx * 0.14, y: rootAnchorY + Math.min(82, dy * 0.42) }
        : { x: rootX + dx * 0.055, y: rootAnchorY + Math.min(96, dy * 0.36) };
      const cp2 = isPortrait
        ? { x: nx - dx * 0.08, y: ny - Math.min(64, dy * 0.36) }
        : { x: nx - dx * 0.035, y: ny - Math.min(116, dy * 0.42) };
      const pathId = `folio-path-${track.id}-${node.id}`.replace(/[^a-zA-Z0-9_-]/g, '_');
      const dStr = `M ${rootX.toFixed(1)} ${rootAnchorY.toFixed(1)} C ${cp1.x.toFixed(1)} ${cp1.y.toFixed(1)}, ${cp2.x.toFixed(1)} ${cp2.y.toFixed(1)}, ${nx.toFixed(1)} ${ny.toFixed(1)}`;
      const sw = isSelected || hoverId === node.id ? 2.4 : 1.65;
      const so = st === 'blocked' ? 0.72 : 0.92;

      branchesParts.push(`<path id="${esc(pathId)}" d="${dStr}" class="folio-branch-path${dimCls}" stroke="${strokeColor}" stroke-width="${sw}" stroke-opacity="${so}"/>`);

      const beadT = isPortrait ? (0.48 + (idx % 2) * 0.08) : (0.44 + (idx % 3) * 0.05);
      const beadPt = cubicPoint({ x: rootX, y: rootAnchorY }, cp1, cp2, { x: nx, y: ny }, beadT);
      branchesParts.push(`<circle cx="${beadPt.x.toFixed(1)}" cy="${beadPt.y.toFixed(1)}" r="${isSelected ? 4.2 : 3.1}" fill="${strokeColor}"${isDim ? ' class="folio-dimmed"' : ''}/>`);

      if (!reduceMotion && (st === 'verified' || st === 'open') && !isDim) {
        const beginSec = `${(idx * 0.9 + 0.1).toFixed(1)}s`;
        const dur = st === 'verified' ? '5.2s' : '6.8s';
        branchesParts.push(
          `<circle r="2.4" fill="${strokeColor}" opacity="0.72" visibility="hidden">` +
            `<set attributeName="visibility" to="visible" begin="${beginSec}"/>` +
            `<animateMotion dur="${dur}" repeatCount="indefinite" begin="${beginSec}" keyPoints="1;0" keyTimes="0;1" calcMode="spline" keySplines="0.4 0 0.2 1"><mpath href="#${esc(pathId)}"/></animateMotion>` +
          `</circle>`
        );
      }

      // 2. Branch Node Typography & Anchor Dot
      const disp = getNodeDisplay(node, track, lang);
      const maxLabelW = isPortrait ? (isLastAlone ? 260 : 196) : (count >= 5 ? 206 : 230);
      const titleFontSize = isPortrait
        ? (lang === 'en' ? (disp.title.length > 22 ? 12.2 : 13.4) : (disp.title.length > 11 ? 13.2 : 14.4))
        : (lang === 'en' ? (disp.title.length > 26 ? 12.2 : 13.2) : (disp.title.length > 12 ? 13.2 : 14.5));
      const labelMain = truncateVisual(disp.title, maxLabelW, titleFontSize);
      const formulaFontSize = isPortrait ? 11.2 : 11.4;
      const labelFormula = truncateVisual(disp.formula, maxLabelW + (isPortrait ? 4 : 14), formulaFontSize);

      const mainW = estimateVisualWidth(labelMain, titleFontSize);
      const formW = estimateVisualWidth(labelFormula, formulaFontSize);
      const approxWidth = isPortrait
        ? Math.max(132, Math.min(isLastAlone ? 272 : 204, Math.max(mainW, formW * 0.92) + 18))
        : Math.max(126, Math.min(228, Math.max(mainW, formW * 0.92) + 20));
      const lineY = ny + (isPortrait ? 33 : 35);

      const ttKey = `n:${node.id}`;
      const nodeValRaw = node.context && (lang === 'en' ? node.context.value_en : node.context.value_zh);
      const nodeValShort = nodeValRaw
        ? (plainMathText(nodeValRaw).length > 62 ? plainMathText(nodeValRaw).slice(0, 61) + '…' : plainMathText(nodeValRaw))
        : '';
      tooltips[ttKey] = {
        head: `${node.id} · ${plainMathText(disp.title)}`,
        body: `${plainMathText(disp.formula)}\n${statusLabel(st, lang)}${node.owner_login ? ` · @${node.owner_login}` : ''}${rj > 0 ? ` · ${lang === 'en' ? `${rj} anti-cheat blocked` : `${rj} 次防作弊拦截`}` : ''}${nodeValShort ? `\n${lang === 'en' ? 'Why: ' : '价值：'}${nodeValShort}` : ''}`,
      };

      const stPrefix = st === 'verified' ? '✓ ' : '';
      const ptsTag = node.points ? (lang === 'en' ? ` · ${node.points} pt` : ` · ${node.points} 分`) : '';
      const shieldTag = rj > 0 ? (lang === 'en' ? ` · ${rj} Blocked` : ` · 拦截 ${rj}`) : '';
      const microColor = st === 'verified' ? greenColor : rj > 0 ? crimsonColor : subInkColor;
      const microWeight = st === 'verified' || rj > 0 ? '700' : '500';

      const focusFill = isSelected ? (dark ? 'rgba(222,176,78,0.09)' : 'rgba(188,143,50,0.09)') : 'none';
      const haloMarkup = st === 'open'
        ? `<circle class="folio-frontier-halo" cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="8.5" fill="none" stroke="${strokeColor}" stroke-width="1.2"/>`
        : '';

      nodesParts.push(
        `<g class="folio-node-group${dimCls}" tabindex="0" role="button" data-folio-id="${esc(node.id)}" data-hover-id="${esc(node.id)}" data-tt-key="${esc(ttKey)}" aria-label="${esc(`${node.id} ${plainMathText(disp.title)} (${statusLabel(st, lang)})`)}">` +
          `<rect x="${(nx - approxWidth / 2 - 6).toFixed(1)}" y="${(ny - 12).toFixed(1)}" width="${(approxWidth + 12).toFixed(1)}" height="80" rx="6" fill="transparent"/>` +
          `<rect class="folio-focus-ring" x="${(nx - approxWidth / 2 - 6).toFixed(1)}" y="${(ny - 11).toFixed(1)}" width="${(approxWidth + 12).toFixed(1)}" height="82" rx="5" fill="${focusFill}" stroke="${strokeColor}" stroke-width="${isSelected ? 1.2 : 1}" stroke-dasharray="${isSelected ? 'none' : '3 3'}" opacity="${isSelected ? 0.72 : 0}"/>` +
          haloMarkup +
          `<circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="${isSelected ? 5.6 : 4.6}" fill="${st === 'blocked' ? paperFill : strokeColor}" stroke="${strokeColor}" stroke-width="${st === 'blocked' ? 2.1 : 1.5}"/>` +
          `<text x="${nx.toFixed(1)}" y="${(ny + 24).toFixed(1)}" text-anchor="middle" fill="${inkColor}" font-family="var(--folio-serif)" font-size="${titleFontSize.toFixed(1)}" font-weight="700" letter-spacing="${lang === 'en' ? '-0.01em' : '0.015em'}">${svgMathMarkup(labelMain, titleFontSize)}</text>` +
          `<line x1="${(nx - approxWidth / 2).toFixed(1)}" y1="${lineY.toFixed(1)}" x2="${(nx + approxWidth / 2).toFixed(1)}" y2="${lineY.toFixed(1)}" stroke="${strokeColor}" stroke-width="${isSelected ? 2.2 : 1.5}" stroke-opacity="0.92"/>` +
          `<text x="${nx.toFixed(1)}" y="${(lineY + 16).toFixed(1)}" text-anchor="middle" fill="${subInkColor}" font-family="var(--folio-math)" font-size="${formulaFontSize.toFixed(1)}" font-weight="500">${svgMathMarkup(labelFormula, formulaFontSize)}</text>` +
          `<text x="${nx.toFixed(1)}" y="${(lineY + 30.5).toFixed(1)}" text-anchor="middle" fill="${microColor}" font-family="var(--folio-sans)" font-size="10" font-weight="${microWeight}" opacity="0.88">${esc(`${node.id} · ${stPrefix}${statusLabel(st, lang)}${ptsTag}${shieldTag}`)}</text>` +
        `</g>`
      );

      // 3. Secondary Stems & Golden Pins
      const pinCount = isPortrait ? 2 : (count <= 3 ? 3 : idx % 2 === 0 ? 3 : 2);
      const pinItems = buildPinItems(node, track, pinCount, lang);
      const stemStartY = lineY + 36;

      for (let k = 0; k < pinCount; k++) {
        const px = pinMarginL + globalPinIdx * pinStep;
        globalPinIdx += 1;

        const sdx = px - nx;
        const sdy = pinBaseY - stemStartY;
        const scp1x = nx + sdx * 0.25;
        const scp1y = stemStartY + sdy * 0.45;
        const scp2x = px - sdx * 0.1;
        const scp2y = pinBaseY - sdy * 0.28;

        subStemsParts.push(
          `<path d="M ${nx.toFixed(1)} ${stemStartY.toFixed(1)} C ${scp1x.toFixed(1)} ${scp1y.toFixed(1)}, ${scp2x.toFixed(1)} ${scp2y.toFixed(1)}, ${px.toFixed(1)} ${(pinBaseY - 2).toFixed(1)}" class="folio-sub-stem${dimCls}"/>`
        );

        const pItem = pinItems[k];
        const pColor = pItem.kind === 'reject' ? crimsonColor : pinColor;
        const pTtKey = `p:${node.id}:${k}`;
        tooltips[pTtKey] = {
          head: `${node.id} ▸ ${pItem.title}`,
          body: pItem.detail || node.file || '',
        };
        pinsParts.push(
          `<g class="folio-pin-group${dimCls}" data-folio-id="${esc(node.id)}" data-tt-key="${esc(pTtKey)}">` +
            `<rect x="${(px - 10).toFixed(1)}" y="${(pinBaseY - 10).toFixed(1)}" width="20" height="28" fill="transparent"/>` +
            `<circle cx="${px.toFixed(1)}" cy="${pinBaseY.toFixed(1)}" r="2.7" fill="${pColor}"/>` +
            `<line x1="${px.toFixed(1)}" y1="${(pinBaseY + 2).toFixed(1)}" x2="${px.toFixed(1)}" y2="${(pinBaseY + 12).toFixed(1)}" stroke="${pColor}" stroke-width="1.45" stroke-linecap="round"/>` +
          `</g>`
        );
      }
    });

    // 4. Contextual Dependency Arcs
    if (focusId) {
      for (const e of graph.edges || []) {
        if (e.from !== focusId && e.to !== focusId) continue;
        const pFrom = posMap[e.from];
        const pTo = posMap[e.to];
        if (!pFrom || !pTo) continue;
        const midX = (pFrom.x + pTo.x) / 2;
        const midY = Math.min(pFrom.y, pTo.y) - 36;
        depArcsParts.push(
          `<path d="M ${pFrom.x.toFixed(1)} ${pFrom.y.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${pTo.x.toFixed(1)} ${pTo.y.toFixed(1)}" class="folio-dep-arc" stroke="${blueColor}" stroke-width="1.5" marker-end="url(#folio-dep-arrow)"/>`
        );
      }
    }

    // 5. Crown Root Node
    const rootStatus = stMap[rootNode.id] || rootNode.status || 'blocked';
    const rootDisp = getNodeDisplay(rootNode, track, lang);
    const rootTitleStr = rootDisp.title;
    const rootSubStr =
      lang === 'en'
        ? `${rootDisp.formula} · ${branchNodes.length} Core Lemmas`
        : `${rootDisp.formula} · ${branchNodes.length} 条核心引理闭环`;
    const rootFontSize = isPortrait
      ? (lang === 'en' ? (rootTitleStr.length > 28 ? 16.5 : 18.5) : (rootTitleStr.length > 14 ? 18 : 20.5))
      : (lang === 'en' ? (rootTitleStr.length > 32 ? 21.5 : 24) : (rootTitleStr.length > 16 ? 23 : 26));
    const rootSubFontSize = isPortrait ? 11.8 : 14.5;
    const rootTitleShown = isPortrait ? truncateVisual(rootTitleStr, 412, rootFontSize) : rootTitleStr;
    const rootSubShown = truncateVisual(rootSubStr, isPortrait ? 416 : 680, rootSubFontSize);
    const rootTextW = Math.max(
      estimateVisualWidth(rootTitleShown, rootFontSize),
      estimateVisualWidth(rootSubShown, rootSubFontSize) * 0.72
    );
    const rootRuleW = isPortrait
      ? Math.max(240, Math.min(416, rootTextW + 34))
      : Math.max(320, Math.min(580, rootTextW + 64));
    const rootSelected = selectedId === rootNode.id;

    const rootValRaw = rootNode.context && (lang === 'en' ? rootNode.context.value_en : rootNode.context.value_zh);
    const rootValShort = rootValRaw
      ? (plainMathText(rootValRaw).length > 64 ? plainMathText(rootValRaw).slice(0, 63) + '…' : plainMathText(rootValRaw))
      : '';
    tooltips['root'] = {
      head: `${rootNode.id} (${lang === 'en' ? 'Main Goal' : '主定理目标'}) · ${plainMathText(rootTitleStr)}`,
      body: `${plainMathText(rootDisp.formula)}\n${statusLabel(rootStatus, lang)} · ${rootNode.points || 0}${lang === 'en' ? ' pt' : ' 分'}${rootValShort ? `\n${lang === 'en' ? 'Why: ' : '价值：'}${rootValShort}` : ''}`,
    };

    const rootMarkup =
      `<g class="folio-node-group" tabindex="0" role="button" data-folio-id="${esc(rootNode.id)}" data-hover-id="${esc(rootNode.id)}" data-tt-key="root" aria-label="${esc(`Main theorem ${rootNode.id} ${plainMathText(rootTitleStr)}`)}">` +
        `<rect x="${(rootX - rootRuleW / 2 - 10).toFixed(1)}" y="${isPortrait ? '14' : '28'}" width="${(rootRuleW + 20).toFixed(1)}" height="${isPortrait ? '84' : '92'}" rx="6" fill="${rootSelected ? (dark ? 'rgba(117,169,125,0.1)' : 'rgba(71,107,76,0.08)') : 'transparent'}" stroke="${rootSelected ? rootGreen : 'none'}" stroke-width="1.2"/>` +
        `<text x="${rootX.toFixed(1)}" y="${isPortrait ? '38' : '54'}" text-anchor="middle" fill="${rootGreen}" font-family="var(--folio-math)" font-size="${rootSubFontSize.toFixed(1)}" font-weight="600" letter-spacing="0.02em">${svgMathMarkup(rootSubShown, rootSubFontSize)}</text>` +
        `<text x="${rootX.toFixed(1)}" y="${isPortrait ? '68' : '89'}" text-anchor="middle" fill="${inkColor}" font-family="var(--folio-serif)" font-size="${rootFontSize.toFixed(1)}" font-weight="700" letter-spacing="${lang === 'en' ? '-0.01em' : '0.03em'}">${svgMathMarkup(rootTitleShown, rootFontSize)}</text>` +
        `<line x1="${(rootX - rootRuleW / 2).toFixed(1)}" y1="${rootRuleY.toFixed(1)}" x2="${(rootX + rootRuleW / 2).toFixed(1)}" y2="${rootRuleY.toFixed(1)}" stroke="${rootGreen}" stroke-width="2.1"/>` +
        `<circle cx="${rootX.toFixed(1)}" cy="${rootAnchorY.toFixed(1)}" r="${rootSelected ? 5 : 3.8}" fill="${rootStatus === 'verified' ? rootGreen : dark ? '#e2d8c3' : '#3a352d'}"/>` +
      `</g>`;

    // 6. Footnote Caption
    let captionText;
    if (metrics.isBlueprint) {
      captionText = lang === 'en'
        ? `Modern Crypto Lean 4 Blueprint · ${metrics.fileCount} Core Modules`
        : `现代密码学 Lean 4 形式化蓝图 · ${metrics.fileCount} 个核心定理模块与社区基准联动`;
    } else if (metrics.isLean) {
      captionText = lang === 'en'
        ? `Underlying Spec & Proof Modules · ${metrics.fileCount} Lean Files (${metrics.verifiedCount}/${metrics.totalNodes} Verified)`
        : `底层冻结规约与辅助模块 · ${metrics.fileCount} 个 Lean 文件环环相扣（已验真 ${metrics.verifiedCount}/${metrics.totalNodes}）`;
    } else {
      captionText = lang === 'en'
        ? `Exact Algebraic Verifier · ${metrics.fileCount} Spec & Witness Tiers`
        : `底层精确代数校验模块 · ${metrics.fileCount} 项规约与互斥见证环环相扣`;
    }
    const capFontSize = isPortrait ? 11.8 : 15;
    const capShown = isPortrait ? truncateVisual(captionText, 424, capFontSize) : captionText;
    const capY = isPortrait ? pinBaseY + 38 : 562;
    const footerCaptionMarkup = `<text x="${rootX.toFixed(1)}" y="${capY}" text-anchor="middle" fill="${dark ? '#b8ae9b' : '#584e3f'}" font-family="var(--folio-serif)" font-size="${capFontSize}" font-weight="500" letter-spacing="0.03em">${esc(capShown)}</text>`;

    // 7. Community Prior Art Band
    let priorArtMarkup = '';
    if (hasPriorArt) {
      const ruleY = isPortrait ? pinBaseY + 54 : 582;
      const padX = isPortrait ? 16 : 48;
      const labelY = isPortrait ? ruleY + 17 : 601;
      const bandText = isPortrait
        ? (lang === 'en' ? `COMMUNITY PRIOR ART (${priorArt.length}) · EXTERNAL REF` : `社区已有可复用分支 (${priorArt.length}) · 外部参考`)
        : (lang === 'en'
          ? `COMMUNITY PRIOR ART (${priorArt.length}) · EXTERNAL LEAN 4 / MATHLIB4 REFERENCES (NOT ARENA SUBMISSIONS)`
          : `社区已有可复用分支 (${priorArt.length}) · 外部 LEAN 4 / MATHLIB4 公开进展（仅供参考，不计入本赛区提交）`);

      const paParts = [
        `<line x1="${padX}" y1="${ruleY}" x2="${W - padX}" y2="${ruleY}" stroke="${dark ? 'rgba(206, 169, 98, 0.34)' : 'rgba(182, 148, 82, 0.45)'}" stroke-width="1" stroke-dasharray="4 4"/>`,
        `<text x="${padX + 2}" y="${labelY}" fill="${goldColor}" font-family="var(--folio-mono)" font-size="${isPortrait ? '9.8' : '10.2'}" font-weight="700" letter-spacing="0.06em">${esc(bandText)}</text>`,
      ];

      const maxPerRow = isPortrait ? 2 : Math.min(paItems.length, 6);
      const gapX = isPortrait ? 10 : 8;
      const gapY = 8;
      const availW = W - padX * 2;
      const pillW = isPortrait
        ? Math.floor((availW - gapX) / 2)
        : Math.min(220, Math.floor((availW - gapX * (maxPerRow - 1)) / maxPerRow));
      const pillH = isPortrait ? 38 : 34;
      const baseStartY = isPortrait ? labelY + 10 : 611;

      paItems.forEach((pa, idx) => {
        const row = isPortrait ? Math.floor(idx / 2) : 0;
        const col = isPortrait ? idx % 2 : idx;
        const totalRowW = isPortrait ? availW : (pillW * maxPerRow + gapX * (maxPerRow - 1));
        const startX = isPortrait ? padX : Math.round((W - totalRowW) / 2);
        const px = startX + col * (pillW + gapX);
        const py = baseStartY + row * (pillH + gapY);

        const isSel = selectedId === pa.id;
        const isHov = hoverId === pa.id;
        const badgeStroke = pa.status === 'verified' ? greenColor : pa.status === 'mathlib' ? blueColor : goldColor;

        if (isSel || isHov) {
          for (const mid of pa.mapped_nodes || []) {
            const targetPos = posMap[mid];
            if (!targetPos) continue;
            const sx = px + pillW / 2;
            const sy = py;
            const mx = (sx + targetPos.x) / 2;
            const my = Math.min(sy, targetPos.y) + 90;
            depArcsParts.push(
              `<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${targetPos.x.toFixed(1)} ${(targetPos.y + 36).toFixed(1)}" class="folio-dep-arc" stroke="${badgeStroke}" stroke-width="1.4" stroke-dasharray="3 4"/>`
            );
          }
        }

        const paDisplay = getPriorArtDisplay(pa, lang);
        const nameFs = isPortrait ? 11.2 : 10.6;
        const nameTxt = truncateVisual(paDisplay, pillW - 24, nameFs);
        const stText = lang === 'en' ? pa.status_en || pa.status : pa.status_zh || pa.status;
        const mapStr = (pa.mapped_nodes || []).length ? `→ ${(pa.mapped_nodes || []).join('/')}` : '';
        const subFs = isPortrait ? 9.6 : 9.3;
        const subLine = truncateVisual(`${stText}${mapStr ? ' · ' + mapStr : ''}`, pillW - 16, subFs);

        const paTtKey = `pa:${pa.id}`;
        tooltips[paTtKey] = {
          head: `${lang === 'en' ? '[Prior Art]' : '[社区参考]'} ${paDisplay}`,
          body: `${plainMathText(lang === 'en' ? pa.title_en : pa.title_zh)}\n${stText} · ${pa.repo || ''}`,
        };

        const fillRect = isSel
          ? (dark ? 'rgba(110, 152, 220, 0.18)' : 'rgba(43, 71, 118, 0.12)')
          : (dark ? 'rgba(21, 28, 42, 0.85)' : 'rgba(251, 248, 240, 0.9)');
        const strokeRect = isSel || isHov ? badgeStroke : (dark ? 'rgba(206, 169, 98, 0.42)' : 'rgba(182, 148, 82, 0.52)');

        paParts.push(
          `<g class="folio-prior-pill-svg" tabindex="0" role="button" data-folio-id="${esc(pa.id)}" data-hover-id="${esc(pa.id)}" data-tt-key="${esc(paTtKey)}" aria-label="${esc(`Community Prior Art ${pa.short_name}`)}">` +
            `<rect x="${px.toFixed(1)}" y="${py}" width="${pillW.toFixed(1)}" height="${pillH}" rx="4" fill="${fillRect}" stroke="${strokeRect}" stroke-width="${isSel ? '1.6' : '1.05'}" stroke-dasharray="${isSel ? 'none' : '3 2'}"/>` +
            `<circle cx="${(px + 10).toFixed(1)}" cy="${(py + 13).toFixed(1)}" r="3" fill="${badgeStroke}"/>` +
            `<text x="${(px + 18).toFixed(1)}" y="${(py + 16).toFixed(1)}" fill="${inkColor}" font-family="var(--folio-sans)" font-size="${nameFs}" font-weight="700">${svgMathMarkup(nameTxt, nameFs)}</text>` +
            `<text x="${(px + 9).toFixed(1)}" y="${(py + (isPortrait ? 31 : 28.5)).toFixed(1)}" fill="${subInkColor}" font-family="var(--folio-sans)" font-size="${subFs}" font-weight="500">${esc(subLine)}</text>` +
          `</g>`
        );
      });
      priorArtMarkup = `<g class="folio-layer-prior-art">${paParts.join('')}</g>`;
    }

    svg.__folioHandlers = { onSelectNode, onHoverNode, onShowTooltip, onHideTooltip, tooltips };

    svg.innerHTML =
      `<defs><marker id="folio-dep-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="${blueColor}"/></marker></defs>` +
      `<rect x="0" y="0" width="${W}" height="${H}" fill="transparent" data-folio-bg="1"/>` +
      `<g class="folio-layer-substems">${subStemsParts.join('')}</g>` +
      `<g class="folio-layer-branches">${branchesParts.join('')}</g>` +
      `<g class="folio-layer-deps">${depArcsParts.join('')}</g>` +
      `<g class="folio-layer-pins">${pinsParts.join('')}</g>` +
      `<g class="folio-layer-nodes">${nodesParts.join('')}</g>` +
      `<g class="folio-layer-root">${rootMarkup}</g>` +
      footerCaptionMarkup +
      priorArtMarkup;
  }

  function attachFolioViewport(wrapEl, svgEl) {
    if (!wrapEl || !svgEl) return null;
    if (wrapEl.__folioVp) return wrapEl.__folioVp;

    const vp = { scale: 1, tx: 0, ty: 0 };
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

    function apply() {
      if (vp.scale <= 1.01) {
        vp.scale = 1;
        vp.tx = 0;
        vp.ty = 0;
        svgEl.style.transform = '';
        wrapEl.classList.remove('is-zoomed');
      } else {
        const rect = wrapEl.getBoundingClientRect();
        const maxX = (rect.width * (vp.scale - 1)) / 2 + 40;
        const maxY = (rect.height * (vp.scale - 1)) / 2 + 40;
        vp.tx = clamp(vp.tx, -maxX, maxX);
        vp.ty = clamp(vp.ty, -maxY, maxY);
        svgEl.style.transform = `translate3d(${vp.tx.toFixed(1)}px, ${vp.ty.toFixed(1)}px, 0) scale(${vp.scale.toFixed(3)})`;
        wrapEl.classList.add('is-zoomed');
      }
    }

    let pinchStartDist = 0;
    let pinchStartScale = 1;
    let dragActive = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragOrigTx = 0;
    let dragOrigTy = 0;
    let lastTapTs = 0;

    wrapEl.addEventListener('touchstart', (ev) => {
      if (ev.touches.length === 2) {
        dragActive = false;
        const dx = ev.touches[0].clientX - ev.touches[1].clientX;
        const dy = ev.touches[0].clientY - ev.touches[1].clientY;
        pinchStartDist = Math.hypot(dx, dy) || 1;
        pinchStartScale = vp.scale;
      } else if (ev.touches.length === 1) {
        const now = Date.now();
        if (now - lastTapTs < 280 && !ev.target.closest('[data-folio-id]')) {
          vp.scale = vp.scale > 1.15 ? 1 : 1.65;
          vp.tx = 0;
          vp.ty = 0;
          apply();
          lastTapTs = 0;
          return;
        }
        lastTapTs = now;
        if (vp.scale > 1.02) {
          dragActive = true;
          dragStartX = ev.touches[0].clientX;
          dragStartY = ev.touches[0].clientY;
          dragOrigTx = vp.tx;
          dragOrigTy = vp.ty;
        }
      }
    }, { passive: true });

    wrapEl.addEventListener('touchmove', (ev) => {
      if (ev.touches.length === 2 && pinchStartDist > 0) {
        ev.preventDefault();
        const dx = ev.touches[0].clientX - ev.touches[1].clientX;
        const dy = ev.touches[0].clientY - ev.touches[1].clientY;
        const dist = Math.hypot(dx, dy) || 1;
        vp.scale = clamp(pinchStartScale * (dist / pinchStartDist), 1, 2.6);
        apply();
      } else if (ev.touches.length === 1 && dragActive && vp.scale > 1.02) {
        ev.preventDefault();
        vp.tx = dragOrigTx + (ev.touches[0].clientX - dragStartX);
        vp.ty = dragOrigTy + (ev.touches[0].clientY - dragStartY);
        apply();
      }
    }, { passive: false });

    wrapEl.addEventListener('touchend', (ev) => {
      if (ev.touches.length < 2) pinchStartDist = 0;
      if (ev.touches.length === 0) dragActive = false;
    }, { passive: true });

    const api = {
      zoomIn() { vp.scale = clamp(vp.scale * 1.28, 1, 2.6); apply(); },
      zoomOut() { vp.scale = clamp(vp.scale / 1.28, 1, 2.6); apply(); },
      reset() { vp.scale = 1; vp.tx = 0; vp.ty = 0; apply(); },
      getScale() { return vp.scale; },
    };
    wrapEl.__folioVp = api;
    return api;
  }

  function renderSciencePediaPills(spList, lang = 'zh', variant = 'folio', includeHub = false) {
    const items = Array.isArray(spList) ? spList : [];
    const isEn = lang === 'en';
    const hubUrl = isEn ? 'https://www.bohrium.com/en/sciencepedia' : 'https://www.bohrium.com/sciencepedia';
    const pillCls = variant === 'drawer' ? 'sp-pill' : 'folio-sp-pill';
    const hasNonExact = items.some((it) => it && it.exact === false);
    const pills = items.map((it) => {
      const lbl = isEn ? it.label_en || it.label_zh : it.label_zh || it.label_en;
      const relTag = it.exact === false ? `<span class="sp-rel-tag">${isEn ? 'Related' : '关联'}</span>` : '';
      return `<a class="${pillCls}${it.exact === false ? ' is-related' : ''}" href="${esc(it.url)}" target="_blank" rel="noopener noreferrer" title="${esc(
        isEn ? 'Open verified Bohrium SciencePedia entry' : '前往 Bohrium SciencePedia 科学百科词条'
      )}"><span class="sp-dot"></span><span>${formatMathHtml(lbl)}</span>${relTag}<span class="sp-ext">↗</span></a>`;
    });
    if (includeHub || hasNonExact || !items.length) {
      pills.push(
        `<a class="${pillCls} is-hub" href="${esc(hubUrl)}" target="_blank" rel="noopener noreferrer" title="${esc(
          isEn ? 'Browse Bohrium SciencePedia encyclopedia' : '打开 Bohrium SciencePedia 百科主页检索更多定理'
        )}"><span>${isEn ? 'SciencePedia Hub' : 'SciencePedia 百科'}</span><span class="sp-ext">↗</span></a>`
      );
    }
    return pills.join('');
  }

  function renderContextCardHtml(ctx, lang = 'zh', variant = 'folio') {
    if (!ctx) return '';
    const isEn = lang === 'en';
    const bg = isEn ? ctx.background_en || ctx.background_zh : ctx.background_zh || ctx.background_en;
    const val = isEn ? ctx.value_en || ctx.value_zh : ctx.value_zh || ctx.value_en;
    const domain = isEn ? ctx.domain_en || ctx.domain_zh : ctx.domain_zh || ctx.domain_en;
    const spHtml = renderSciencePediaPills(ctx.sciencepedia, lang, variant, variant === 'folio-overview');

    if (variant === 'drawer') {
      return `
        <div class="drawer-context-card">
          <div class="drawer-ctx-head">
            <span class="sec-label" style="margin:0;">${isEn ? 'Why It Matters · Background & Value' : '为什么关心 · 定理背景与应用价值'}</span>
            ${domain ? `<span class="pill pill-muted">${esc(domain)}</span>` : ''}
          </div>
          ${bg ? `<div class="drawer-ctx-row"><span class="drawer-ctx-tag">${isEn ? 'Context' : '来龙去脉'}</span><span>${formatMathHtml(bg)}</span></div>` : ''}
          ${val ? `<div class="drawer-ctx-row is-value"><span class="drawer-ctx-tag">${isEn ? 'Value' : '应用价值'}</span><span>${formatMathHtml(val)}</span></div>` : ''}
          ${
            spHtml
              ? `<div class="drawer-sp-row">
                  <span class="drawer-sp-lbl">SciencePedia</span>
                  <div class="sp-links">${spHtml}</div>
                </div>`
              : ''
          }
        </div>`;
    }

    const compact = variant === 'folio-overview';
    return `
      <div class="folio-context-card${compact ? ' is-overview' : ''}">
        <div class="folio-ctx-head">
          <span class="folio-ctx-title">${isEn ? 'WHY IT MATTERS' : '为什么关心这个定理'}</span>
          ${domain ? `<span class="folio-ctx-domain">${esc(domain)}</span>` : ''}
        </div>
        ${bg ? `<div class="folio-ctx-row"><span class="folio-ctx-k">${isEn ? 'Origin' : '背景'}</span><span class="folio-ctx-v">${formatMathHtml(bg)}</span></div>` : ''}
        ${val ? `<div class="folio-ctx-row is-value"><span class="folio-ctx-k">${isEn ? 'Value' : '价值'}</span><span class="folio-ctx-v">${formatMathHtml(val)}</span></div>` : ''}
        ${
          spHtml
            ? `<div class="folio-sp-block">
                <div class="folio-sp-label">SciencePedia ${isEn ? 'Linked Entries' : '科学百科联动'}</div>
                <div class="folio-sp-links">${spHtml}</div>
              </div>`
            : ''
        }
      </div>`;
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
          <span>${lang === 'en' ? 'PRIOR ART' : '社区参考分支'} · ${esc(getPriorArtDisplay(pa, lang))}</span>
          <button class="folio-back-btn" id="folio-back-overview" type="button">${lang === 'en' ? '← Scale' : '← 规模总览'}</button>
        </div>
        <div class="folio-insp-title">${formatMathHtml(lang === 'en' ? pa.title_en : pa.title_zh)}</div>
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
          <div style="font-size:12px;color:var(--folio-ink-2);line-height:1.58;">${formatMathHtml(lang === 'en' ? pa.reusable_en : pa.reusable_zh)}</div>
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
          ? 'Lean 4 proof & spec modules'
          : '个 Lean 4 证明与规约模块'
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
          ? `Earned ${m.earnedPoints} pt · ${m.totalDecls} frozen propositions · ${m.totalSpecChars.toLocaleString()} spec chars`
          : `已兑现 ${m.earnedPoints} 分 · ${m.totalDecls} 条冻结命题 · ${m.totalSpecChars.toLocaleString()} 字符规约`;

      const kpi3Num = Math.max(m.eventsCount, m.totalPrRefs + m.pgAttempts);
      const kpi3LabelHtml =
        lang === 'en'
          ? `Verification & evolution events (<span class="math-expr">T<sub class="m-sub">0</sub></span>)`
          : `条内核验真与演化轨迹 (<span class="math-expr">T<sub class="m-sub">0</sub></span>)`;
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
                      <span class="folio-prior-name">${formatMathHtml(getPriorArtDisplay(pa, lang))}</span>
                      <span class="folio-prior-tag ${tagCls}">${esc(stText)}</span>
                    </div>
                    <div class="folio-prior-sub">${formatMathHtml(lang === 'en' ? pa.title_en : pa.title_zh)}</div>
                  </button>`;
                })
                .join('')}
            </div>
          </div>`
        : '';

      const trackContextHtml = renderContextCardHtml(track.context, lang, 'folio-overview');
      const spHubUrl = lang === 'en' ? 'https://www.bohrium.com/en/sciencepedia' : 'https://www.bohrium.com/sciencepedia';
      const spBtn = `<a class="folio-action-link" href="${esc(
        (track.context && track.context.sciencepedia && track.context.sciencepedia[0] && track.context.sciencepedia[0].url) || spHubUrl
      )}" target="_blank" rel="noopener noreferrer">SciencePedia ↗</a>`;

      container.innerHTML = `
        <div class="folio-ribbon">${esc(ribbonTitle)}</div>
        ${trackContextHtml}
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
            <div class="folio-kpi-label">${kpi3LabelHtml}</div>
            <div class="folio-kpi-sub">${esc(kpi3Sub)}</div>
          </div>
        </div>
        ${priorArtHtml}
        <div class="folio-side-footer">
          <div class="folio-side-hint">${esc(hintText)}</div>
          <div class="folio-side-actions">${spBtn}${pgBtn}${repoBtn}${dashBtn}</div>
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

    const selDisp = getNodeDisplay(selectedNode, track, lang);
    const nodeById = Object.fromEntries(allNodes.map((n) => [n.id, n]));
    const depHtml = deps.length
      ? deps
          .map((d) => {
            const dn = nodeById[d];
            const dLabel = dn ? `${d} · ${plainMathText(getNodeDisplay(dn, track, lang).title)}` : d;
            return `<button class="folio-dep-chip" data-jump="${esc(d)}" type="button">← ${esc(dLabel)}</button>`;
          })
          .join('')
      : `<span class="folio-insp-v">${lang === 'en' ? 'None (Root Lemma)' : '无前置依赖'}</span>`;

    const downHtml = downstream.length
      ? downstream
          .map((d) => {
            const dn = nodeById[d];
            const dLabel = dn ? `${d} · ${plainMathText(getNodeDisplay(dn, track, lang).title)}` : d;
            return `<button class="folio-dep-chip" data-jump="${esc(d)}" type="button">→ ${esc(dLabel)}</button>`;
          })
          .join('')
      : '';

    const declsHtml = (selectedNode.declarations || [])
      .map((d) => `<div style="margin-bottom:3px;"><code>${esc(d)}</code></div>`)
      .join('');

    const fileLinkUrl =
      selectedNode.file && track.repo_url && !String(selectedNode.file).startsWith('/')
        ? `${track.repo_url}/blob/main/${selectedNode.file}`
        : null;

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

    const nodeContextHtml = renderContextCardHtml(selectedNode.context || track.context, lang, 'folio-node');

    container.innerHTML = `
      <div class="folio-ribbon inspector-mode">
        <span>${esc(selectedNode.id)} · ${esc(statusLabel(st, lang))}</span>
        <button class="folio-back-btn" id="folio-back-overview" type="button">${lang === 'en' ? '← Scale' : '← 规模总览'}</button>
      </div>
      <div class="folio-insp-title">${formatMathHtml(selDisp.title)}</div>
      <div class="folio-insp-formula">${formatMathHtml(selDisp.formula)}</div>
      <div>
        <span class="folio-badge ${esc(st)}">${esc(statusLabel(st, lang))}</span>
        ${selectedNode.points ? `<span class="folio-badge claimed">${selectedNode.points} ${lang === 'en' ? 'pt' : '分'}</span>` : ''}
        ${rj > 0 ? `<span class="folio-badge reject">${lang === 'en' ? `${rj} Blocked` : `拦截 ${rj}`}</span>` : ''}
      </div>

      ${nodeContextHtml}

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

      <div class="folio-insp-sec">
        <div class="folio-insp-sec-title">${lang === 'en' ? 'Formal Spec & Lean Identifier' : '形式化规约与源码锚点'}</div>
        ${selectedNode.file ? `<div class="folio-insp-file">${fileLinkUrl ? `<a href="${esc(fileLinkUrl)}" target="_blank" rel="noopener">${esc(selectedNode.file)} ↗</a>` : esc(selectedNode.file)}</div>` : ''}
        <pre class="folio-insp-code">${esc(selectedNode.target_prop || (selectedNode.declarations || []).join('\n') || '—')}</pre>
        ${
          declsHtml
            ? `<div style="margin-top:6px;font-family:var(--folio-mono);font-size:10.5px;color:var(--folio-ink-3);word-break:break-all;">${declsHtml}</div>`
            : ''
        }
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
    getNodeDisplay,
    getPriorArtDisplay,
    formatMathHtml,
    appendSvgMath,
    plainMathText,
    estimateVisualWidth,
    truncateVisual,
    humanizeIdentifier,
    renderContextCardHtml,
    renderSciencePediaPills,
    attachFolioViewport,
  };
})();
