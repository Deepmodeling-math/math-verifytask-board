#!/usr/bin/env python3
"""Curated theorem backgrounds, real-world application values, verified Bohrium SciencePedia links,
and Modern Cryptography tracks (T4 Public-Key & ECC, T5 Symmetric/Hash/ZK) for math.verifytask.cn.

Every SciencePedia URL below has been verified against live Google-indexed Bohrium SciencePedia entries
on 2026-12-08. Entries matching the exact theorem/concept carry exact=True; broader parent-concept
entries carry exact=False and are transparently labeled in the UI alongside the SciencePedia hub.
"""
from __future__ import annotations

from typing import Any

SCIENCEPEDIA_HUB_ZH = "https://www.bohrium.com/sciencepedia"
SCIENCEPEDIA_HUB_EN = "https://www.bohrium.com/en/sciencepedia"


def sp(label_zh: str, label_en: str, url: str, exact: bool = True) -> dict[str, Any]:
    return {
        "label_zh": label_zh,
        "label_en": label_en,
        "url": url,
        "exact": exact,
    }


# ---------------------------------------------------------------------------
# Track-level Context (Background + Why It Matters + Verified SciencePedia)
# ---------------------------------------------------------------------------
TRACK_CONTEXT: dict[str, dict[str, Any]] = {
    "t0-ekr": {
        "domain_zh": "极值组合 · 图谱理论",
        "domain_en": "Extremal Combinatorics · Spectral Graph Theory",
        "background_zh": "1961 年 Erdős–Ko–Rado 定理刻画了“两两相交子集族”的最大规模；2024 年 Huang–Zhang（arXiv:2407.14091）将其推广至更高维的最小 d-度极值条件，并借助 Kneser 图特征值与伪邻接算子完成证明。",
        "background_en": "Extending the classic 1961 Erdős–Ko–Rado theorem on intersecting set families, Huang–Zhang (2024) established tight minimum d-degree extremal bounds via Kneser graph spectra and weighted pseudo-adjacency operators.",
        "value_zh": "相交族极值界直接支撑纠错码设计、分布式存储容错（Quorum 仲裁集合）与布尔函数复杂度分析；同时是本竞技场验证“多 Agent Lean 4 协作证明”的标准压测基准。",
        "value_en": "Intersecting-family bounds underpin error-correcting codes, distributed quorum systems, and Boolean function analysis—and serve as this arena's end-to-end calibration benchmark for Lean 4 multi-agent proving.",
        "sciencepedia": [
            sp("图特征值与谱界", "Eigenvalues of a Graph", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/eigenvalues_of_a_graph", exact=False),
            sp("组合数学", "Combinatorics", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/combinatorics", exact=False),
        ],
    },
    "t1-goldbach": {
        "domain_zh": "解析数论 · 筛法与素数分布",
        "domain_en": "Analytic Number Theory · Sieve Methods",
        "background_zh": "1742 年哥德巴赫致信欧拉提出：任一大于 2 的偶数皆为两素数之和。近三百年间催生了 Hardy–Littlewood 圆法、Vinogradov 三素数定理与陈景润 1966 年里程碑式的“1 + 2”陈氏定理。",
        "background_en": "Posed in 1742, Goldbach's conjecture asks whether every even integer ≥ 4 is a sum of two primes—driving three centuries of analytic number theory including the circle method and Chen's 1+2 theorem.",
        "value_zh": "攻关哥猜锻造出的筛法、奇异级数与指数和估计，是大素数分布、伪随机生成器与数论密码参数安全边界（如安全素数密度）的底层数学引擎。",
        "value_en": "The sieve methods, singular series, and exponential-sum tools forged for Goldbach govern prime density estimates underlying cryptographic key generation and additive number theory.",
        "sciencepedia": [
            sp("陈景润定理 (1+2)", "Chen's Theorem", "https://www.bohrium.com/sciencepedia/feynman/keyword/chen_jingrun_s_theorem", exact=True),
            sp("圆法", "Circle Method", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/circle_method", exact=True),
            sp("解析数论与筛法", "Graduate Number Theory", "https://www.bohrium.com/en/sciencepedia/field/feynman/number_theory_graduate", exact=False),
        ],
    },
    "t2-crypto": {
        "domain_zh": "后量子密码 · 格理论与规约",
        "domain_en": "Post-Quantum Cryptography · Lattice Reductions",
        "background_zh": "1994 年 Shor 算法证明量子计算机可在多项式时间内击破 RSA 与椭圆曲线；1996 年 Ajtai 提出短整数解（SIS）、2005 年 Regev 提出带误差学习（LWE），首次建立“最坏情况格难题 ⇒ 平均情况密码安全”的规约桥梁。",
        "background_en": "Because Shor's quantum algorithm breaks RSA and ECC, Ajtai's SIS (1996) and Regev's LWE (2005) founded lattice cryptography by reducing worst-case high-dimensional lattice problems to average-case cryptographic security.",
        "value_zh": "直接支撑 NIST 全球后量子密码标准 ML-KEM（Kyber 密钥封装）、ML-DSA（Dilithium 数字签名）与全同态加密（FHE），决定未来数十年互联网 TLS、银行与云端隐私计算的抗量子根基。",
        "value_en": "Directly powers NIST post-quantum standards ML-KEM (Kyber) and ML-DSA (Dilithium) plus fully homomorphic encryption (FHE), securing next-generation TLS, banking, and private cloud compute against quantum attacks.",
        "sciencepedia": [
            sp("带误差学习 (LWE)", "Learning With Errors (LWE)", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/learning_with_errors_(lwe)", exact=True),
            sp("抗量子密码算法", "Quantum-Resistant Algorithms", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/quantum_resistant_algorithms", exact=True),
            sp("格理论", "Lattice Theory", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/lattice_theory", exact=False),
        ],
    },
    "t3-qinfo-zauner": {
        "domain_zh": "量子信息 · 对称量子测量",
        "domain_en": "Quantum Information · SIC-POVM & Frame Theory",
        "background_zh": "1999 年 Zauner 猜想：在任意 d 维复希尔伯特空间中，都存在由 Weyl–Heisenberg 群生成的 d^{2} 个等角量子态（SIC-POVM）。它意外地与代数数论中悬置百年的 Hilbert 第十二问题紧密相连。",
        "background_en": "Zauner's 1999 conjecture predicts a Weyl–Heisenberg covariant set of d^{2} equiangular lines (SIC-POVM) in every dimension d ≥ 2—surprisingly linked to Hilbert's 12th problem in algebraic number theory.",
        "value_zh": "SIC-POVM 是量子态层析重构、量子密钥分发（QKD）与高维量子通信的最优测量基，可把未知量子态标定所需的测量次数压至信息论下限。",
        "value_en": "SIC-POVMs form optimal symmetric measurement bases for quantum state tomography, quantum key distribution (QKD), and high-dimensional quantum communication, minimizing measurement overhead.",
        "sciencepedia": [
            sp("POVM 广义量子测量", "Positive Operator-Valued Measure", "https://www.bohrium.com/sciencepedia/feynman/keyword/positive_operator_valued_measure", exact=True),
            sp("投影测量与 POVM", "Projective & POVM Measurements", "https://www.bohrium.com/sciencepedia/feynman/quantum_information_quantum_computation-projective_measurements_and_POVM_measurements", exact=True),
        ],
    },
    "t3-apn-walsh": {
        "domain_zh": "对称密码 · S 盒与布尔函数谱",
        "domain_en": "Symmetric Cryptography · S-Box & Walsh Spectrum",
        "background_zh": "几乎完全非线性（APN）函数是有限域 𝔽_{2}^{n} 上对差分密码分析抵抗力最强的矢量布尔函数（差分均匀度 δ = 2）。2025 年前沿开放问题（arXiv:2510.12008）聚焦 8 维二次 APN 的非经典 Walsh 振幅谱分布。",
        "background_en": "Almost Perfect Nonlinear (APN) functions achieve optimal differential uniformity δ = 2 over 𝔽_{2}^{n}. Open Problem 6.1 (arXiv:2510.12008) targets undiscovered non-classical Walsh amplitude spectra for n = 8 quadratic APN maps.",
        "value_zh": "8 比特 S 盒（𝔽_{2}^{8} → 𝔽_{2}^{8}）是 AES、SM4 等现代分组密码的核心非线性混淆部件；发现新 Walsh 谱型直接拓展高安全轻量级密码原语的设计边界（与 T5 对称密码赛道深度联动）。",
        "value_en": "8-bit S-boxes (𝔽_{2}^{8} → 𝔽_{2}^{8}) are the nonlinear core of AES and SM4 block ciphers; discovering new APN Walsh spectra directly expands the design space of differential- and linear-resistant ciphers.",
        "sciencepedia": [
            sp("有限域 𝔽_{q}", "Finite Field", "https://www.bohrium.com/sciencepedia/feynman/keyword/finite_field", exact=True),
            sp("正交展开与谱分析", "Orthogonal Expansion", "https://www.bohrium.com/sciencepedia/feynman/keyword/orthogonal_expansion", exact=False),
            sp("伪随机函数与分组密码", "Pseudorandom Functions", "https://www.bohrium.com/sciencepedia/feynman/keyword/pseudorandom_functions", exact=False),
        ],
    },
    "t4-pubkey-ecc": {
        "domain_zh": "现代公钥密码 · 数论与椭圆曲线",
        "domain_en": "Modern Public-Key Cryptography · Number Theory & ECC",
        "background_zh": "1976 年 Diffie–Hellman 开创公钥密码思想，1977 年 RSA 将欧拉定理与中国剩余定理化作全球加密基石，1985 年 Koblitz 与 Miller 将离散对数搬到椭圆曲线群上，构成今日互联网信任链的三大数论支柱。",
        "background_en": "From Diffie–Hellman (1976) and RSA (1977) to Koblitz–Miller's elliptic curves (1985), Euler's theorem, CRT, discrete logarithms, and elliptic curve group laws form the algebraic backbone of internet trust.",
        "value_zh": "支撑全球 HTTPS/TLS 握手、数字证书（X.509）、SSH 登录、银行网银与比特币/以太坊椭圆曲线签名（ECDSA/Ed25519）；形式化这些核心定理也能精准界定量子 Shor 算法攻击边界与向 T2 后量子格密码迁移的接口。",
        "value_en": "Secures HTTPS/TLS handshakes, X.509 certificates, SSH, digital banking, and ECDSA/Ed25519 signatures worldwide—and formalizing these foundations clarifies exact security proofs and the post-quantum migration boundary to T2.",
        "sciencepedia": [
            sp("RSA 公钥算法", "RSA Algorithm", "https://www.bohrium.com/sciencepedia/feynman/keyword/rsa_algorithm", exact=True),
            sp("Diffie–Hellman 密钥交换", "Diffie–Hellman", "https://www.bohrium.com/sciencepedia/feynman/keyword/diffie_hellman", exact=True),
            sp("椭圆曲线离散对数 (ECDLP)", "ECDLP", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/elliptic_curve_discrete_logarithm_problem", exact=True),
            sp("数论密码学", "Number Theory Cryptography", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/number_theory_cryptography", exact=True),
        ],
    },
    "t5-sym-zk": {
        "domain_zh": "对称密码 · 哈希函数 · 零知识证明",
        "domain_en": "Symmetric Ciphers · Hashing · Zero-Knowledge Proofs",
        "background_zh": "公钥完成握手后，全球 99% 的数据流量由对称分组密码（AES/SPN）与抗碰撞哈希（SHA-256/SHA-3）守护；而以 Schwartz–Zippel 引理与 Fiat–Shamir 变换为基石的零知识证明（ZKP/SNARK），正把可验证计算推向大规模现实应用。",
        "background_en": "Once public-key handshakes finish, symmetric ciphers (AES/SPN) and collision-resistant hashes (SHA-256/SHA-3) protect 99% of global data, while zero-knowledge proofs (Schwartz–Zippel + Fiat–Shamir) unlock succinct verifiable computation.",
        "value_zh": "覆盖磁盘/Wi-Fi/TLS 批量加密、Git/软件供应链完整性校验、数字签名、隐私身份认证与 ZK Rollup/可验证 AI 推理；在 Lean 4 中形式化这些定理，可直接消除密码协议规范与实现之间的语义鸿沟。",
        "value_en": "Underpins disk/Wi-Fi/TLS bulk encryption, software supply-chain integrity, digital signatures, privacy-preserving authentication, and ZK Rollups / verifiable AI—closing the gap between cryptographic proofs and deployed code.",
        "sciencepedia": [
            sp("零知识证明 (ZKP)", "Zero-Knowledge Proofs", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/zero_knowledge_proofs", exact=True),
            sp("伪随机函数与分组密码", "Pseudorandom Functions", "https://www.bohrium.com/sciencepedia/feynman/keyword/pseudorandom_functions", exact=True),
            sp("密码学承诺与哈希", "Commitment Scheme", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/commitment_scheme", exact=True),
            sp("交互式证明系统", "Interactive Proof Systems", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/interactive_proof_systems", exact=True),
        ],
    },
}


# ---------------------------------------------------------------------------
# Node-level Context (Background + Application Value + Verified SciencePedia)
# Covers ALL 38 milestone nodes across T0, T1, T2, T3-A, T3-B, T4, T5
# ---------------------------------------------------------------------------
NODE_CONTEXT: dict[tuple[str, str], dict[str, Any]] = {
    # ==================== T0 · EKR ====================
    ("t0-ekr", "M0"): {
        "background_zh": "定义有限全集上 k-子集族的 d-度 deg(D)，即包含给定 d-子集 D 的族中集合个数，并确立空集与全族规模的边界校准。",
        "background_en": "Defines the d-degree deg(D) of a k-uniform family as the number of members containing a d-subset D, calibrating basic monotonicity and empty-set identities.",
        "value_zh": "为后续所有高维相交族证明提供无歧义的组合计数底座，类似分布式系统中“某组节点同时参与的副本数量”度量。",
        "value_en": "Provides the exact counting foundation for higher-order intersecting families—analogous to measuring replica overlap across a subset of nodes in quorum systems.",
        "sciencepedia": [
            sp("组合数学", "Combinatorics", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/combinatorics", exact=False),
        ],
    },
    ("t0-ekr", "M1"): {
        "background_zh": "通过统计“集合与其 d-子集”二元对的两种不同计数方式，导出 d-度之和与集族规模之间的精确恒等式及平均度上界。",
        "background_en": "Applies double counting over (d-subset, k-set) incidence pairs to derive the exact d-degree sum identity and average-degree upper bound.",
        "value_zh": "双重计数是极值组合与编码理论最核心的桥接工具，用于把局部约束（每个小集合出现的次数）转化为全局容量上界。",
        "value_en": "Double counting is the primary bridge in extremal combinatorics and coding theory, converting local overlap constraints into global capacity bounds.",
        "sciencepedia": [
            sp("组合数学", "Combinatorics", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/combinatorics", exact=False),
        ],
    },
    ("t0-ekr", "M2"): {
        "background_zh": "将“两两相交的 k-子集族”等价改写为 Kneser 图 KG(n, k) 的独立集，再通过邻接矩阵最小特征值导出 Hoffman–Lovász 谱上界。",
        "background_en": "Reinterprets intersecting k-families as independent sets in the Kneser graph KG(n, k) and bounds their size via the Hoffman–Lovász spectral eigenvalue ratio.",
        "value_zh": "谱图方法将纯离散的组合极值问题转化为线性代数特征值问题，广泛应用于无线信道分配、网络路由无冲突调度与量子零误差通信容量界。",
        "value_en": "Spectral graph bounds turn discrete combinatorial bottlenecks into eigenvalue analysis, widely used in wireless channel assignment, scheduling, and zero-error channel capacity.",
        "sciencepedia": [
            sp("图特征值与谱界", "Eigenvalues of a Graph", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/eigenvalues_of_a_graph", exact=False),
        ],
    },
    ("t0-ekr", "M3"): {
        "background_zh": "构造加权伪邻接算子，证明若相交集族的最小 d-度超过极值阈值，则其二次型将与谱界产生严格矛盾。",
        "background_en": "Constructs a weighted pseudo-adjacency operator showing that any intersecting family exceeding the extremal minimum d-degree violates the spectral quadratic-form bound.",
        "value_zh": "展示“加权谱松弛”如何精确定位极值结构，与半定规划（SDP）优化和纠错码线性规划界（Delsarte 界）同源。",
        "value_en": "Illustrates weighted spectral relaxation for pinpointing extremal structures—closely related to semidefinite programming (SDP) and Delsarte linear-programming bounds in coding theory.",
        "sciencepedia": [
            sp("图特征值与谱界", "Eigenvalues of a Graph", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/eigenvalues_of_a_graph", exact=False),
        ],
    },
    ("t0-ekr", "M4"): {
        "background_zh": "建立 Kneser 图特征值比值与二项式系数之间的显式单调不等式，控制参数区间 n ≥ n_{0}(k, d) 内的精细阈值。",
        "background_en": "Proves explicit monotonicity inequalities between Kneser eigenvalue ratios and binomial coefficients to pin down the sharp threshold regime n ≥ n_{0}(k, d).",
        "value_zh": "在形式化验证中，把“渐近成立”收紧为“显式常数阈值成立”，对有限码长纠错码与实际参数化算法分析至关重要。",
        "value_en": "Tightening asymptotic bounds into explicit finite-parameter inequalities is essential for finite-blocklength coding bounds and concrete algorithm guarantees.",
        "sciencepedia": [
            sp("组合数学", "Combinatorics", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/combinatorics", exact=False),
        ],
    },
    ("t0-ekr", "M5"): {
        "background_zh": "合拢 M1–M4 全部模块，完成 Huang–Zhang 2024 主定理：证明在阈值条件下，相交 k-一致集族的最小 d-度严格受限于星形极值族。",
        "background_en": "Assembles M1–M4 into the full Huang–Zhang (2024) Theorem 1.1, establishing the tight minimum d-degree bound for intersecting k-uniform families.",
        "value_zh": "彻底刻画高维相交系统的最坏局部负载极限，同时验证多 Agent 协同在 Lean 4 核内端到端闭环一篇前沿组合论文的能力。",
        "value_en": "Resolves the exact worst-case local load limit of intersecting set systems while validating end-to-end Lean 4 formalization of a recent research theorem.",
        "sciencepedia": [
            sp("图特征值与谱界", "Eigenvalues of a Graph", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/eigenvalues_of_a_graph", exact=False),
            sp("组合数学", "Combinatorics", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/combinatorics", exact=False),
        ],
    },

    # ==================== T1 · Goldbach ====================
    ("t1-goldbach", "M0"): {
        "background_zh": "核验最小偶数情形（4 = 2 + 2、6 = 3 + 3）及基础素数奇偶平移性质，为后续计数与归纳建立零歧义的起点。",
        "background_en": "Establishes base-case prime decompositions (4 = 2 + 2, 6 = 3 + 3) and parity shift lemmas as the verified foundation for downstream Goldbach reductions.",
        "value_zh": "排除“2 是唯一偶素数”带来的边界退化，确保所有高层筛法与解析引理在形式化内核中无边界漏洞。",
        "value_en": "Eliminates edge-case degeneracies around the unique even prime 2, keeping downstream analytic and sieve lemmas watertight inside the proof assistant.",
        "sciencepedia": [
            sp("数论基础", "Number Theory Basics", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/number_theory_basics", exact=False),
        ],
    },
    ("t1-goldbach", "M1"): {
        "background_zh": "定义哥德巴赫表法计数函数 r_{2}(n) = #{(p, q) : p + q = n}，证明存在性命题严格等价于计数正性 r_{2}(n) > 0。",
        "background_en": "Defines the Goldbach representation count r_{2}(n) and proves existential solvability is equivalent to positivity r_{2}(n) > 0.",
        "value_zh": "这是“定性问题定量化”的关键一跃：只有转成计数函数 r_{2}(n)，才能动用傅里叶分析（圆法）与筛法下界去攻克存在性。",
        "value_en": "Turning existence into a quantitative count r_{2}(n) > 0 is the gateway that unlocks Fourier circle-method integrals and lower-bound sieves.",
        "sciencepedia": [
            sp("圆法", "Circle Method", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/circle_method", exact=True),
            sp("奇异级数", "Singular Series", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/singular_series", exact=True),
        ],
    },
    ("t1-goldbach", "M2"): {
        "background_zh": "证明“二元强哥德巴赫猜想 ⇒ 三元弱哥德巴赫定理（任意奇数 n ≥ 7 为三素数之和）”，通过减去素数 3 完成经典归约。",
        "background_en": "Proves that Strong (binary) Goldbach implies Weak (ternary) Goldbach for every odd n ≥ 7 via the elementary shift n − 3.",
        "value_zh": "三元弱哥猜已由 Vinogradov（渐近）与 Helfgott（2013 完整）攻克；该归约清晰标注了“已解决的三素数世界”与“未解决的两素数前沿”之间的分水岭。",
        "value_en": "Weak Goldbach was resolved by Vinogradov and Helfgott (2013); this reduction maps the exact boundary between solved ternary additive theory and the open binary frontier.",
        "sciencepedia": [
            sp("圆法", "Circle Method", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/circle_method", exact=True),
            sp("解析数论与筛法", "Graduate Number Theory", "https://www.bohrium.com/en/sciencepedia/field/feynman/number_theory_graduate", exact=False),
        ],
    },
    ("t1-goldbach", "M3"): {
        "background_zh": "在 Lean 4 内核中对 4 ≤ n ≤ 1000 全部偶数给出可计算、零公理依赖的有限区间完备验证。",
        "background_en": "Delivers a kernel-checked finite-range verification confirming every even integer 4 ≤ n ≤ 1000 is a sum of two primes.",
        "value_zh": "现代解析数论常采用“渐近定理覆盖 n > N_{0} + 机器验真覆盖 n ≤ N_{0}”的混合范式（如 Helfgott 证明弱哥猜），本节点建立标准有限核验桥梁。",
        "value_en": "Modern analytic proofs combine asymptotic theorems for n > N_{0} with certified computation for n ≤ N_{0}; this node builds the audited finite-verification bridge.",
        "sciencepedia": [
            sp("数论基础", "Number Theory Basics", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/number_theory_basics", exact=False),
        ],
    },
    ("t1-goldbach", "M4"): {
        "background_zh": "陈景润 1966 年证明：每个充分大的偶数均可表为一个素数与一个至多两素因子之积（P_{2}）之和，即著名的“1 + 2”陈氏定理，是人类逼近哥猜的巅峰里程碑。",
        "background_en": "Chen Jingrun's landmark 1966 theorem proves every sufficiently large even integer equals p + P_{2} (a prime plus a semiprime), overcoming the classical sieve parity barrier via switching.",
        "value_zh": "陈氏定理开创的加权筛与切换原理（Chen's switching）深刻影响了孪生素数（张益唐 / Maynard–Tao）与几乎素数分布研究，是解析数论筛法的皇冠明珠。",
        "value_en": "Chen's weighted sieve and switching method directly inspired bounded prime-gap breakthroughs (Zhang, Maynard–Tao) and remains a crown jewel of modern sieve theory.",
        "sciencepedia": [
            sp("陈景润定理 (1+2)", "Chen's Theorem", "https://www.bohrium.com/sciencepedia/feynman/keyword/chen_jingrun_s_theorem", exact=True),
            sp("解析数论与筛法", "Graduate Number Theory", "https://www.bohrium.com/en/sciencepedia/field/feynman/number_theory_graduate", exact=False),
        ],
    },
    ("t1-goldbach", "M5"): {
        "background_zh": "强哥德巴赫猜想：任一偶数 2n ≥ 4 皆可表为两素数之和。作为希尔伯特第八问题核心组成部分，已数值验证至 4 × 10^{18}，但一般证明仍是数论头号悬案。",
        "background_en": "The Strong Goldbach Conjecture (part of Hilbert's 8th problem) asserts every even 2n ≥ 4 is a sum of two primes—numerically verified past 4 × 10^{18} yet open in general.",
        "value_zh": "它是检验“素数乘法结构与加法结构相容性”的终极试金石；任何对其例外集、条件归约（GRH）或筛法奇偶障碍的突破，都会重塑整个解析数论工具箱。",
        "value_en": "The ultimate litmus test linking multiplicative and additive structure of primes; every advance on exceptional sets, GRH reductions, or the parity barrier reshapes analytic number theory.",
        "sciencepedia": [
            sp("陈景润定理 (1+2)", "Chen's Theorem", "https://www.bohrium.com/sciencepedia/feynman/keyword/chen_jingrun_s_theorem", exact=True),
            sp("黎曼猜想与素数分布", "Riemann Hypothesis", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/riemann_hypothesis", exact=False),
            sp("奇异级数", "Singular Series", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/singular_series", exact=True),
        ],
    },

    # ==================== T2 · Lattice Crypto ====================
    ("t2-crypto", "M0"): {
        "background_zh": "确立整数格向量 ℓ_{1} 范数的基本非负性、原点归零与 q-进正交格 Λ_{q}^{⊥}(A) 包含零向量的公理校准。",
        "background_en": "Establishes ℓ_{1}-norm non-negativity, origin calibration, and zero-vector membership in the q-ary orthogonal lattice Λ_{q}^{⊥}(A).",
        "value_zh": "格密码的安全性完全系于“向量长度（范数）”的精确界定；形式化零点与范数单调性可杜绝后续噪声溢出分析中的符号与边界错误。",
        "value_en": "Lattice security hinges on exact vector-length bounds; formalizing norm invariants prevents subtle overflow and sign errors in downstream noise analysis.",
        "sciencepedia": [
            sp("格理论", "Lattice Theory", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/lattice_theory", exact=False),
        ],
    },
    ("t2-crypto", "M1"): {
        "background_zh": "证明模 q 线性方程组 Ax ≡ 0 (mod q) 的整数解集 Λ_{q}^{⊥}(A) 构成 ℤ^{m} 的离散加法子群（即数学意义上的 q-进整数格）。",
        "background_en": "Proves that integer solutions to Ax ≡ 0 (mod q) form a discrete additive subgroup Λ_{q}^{⊥}(A) ⊆ ℤ^{m}—the canonical q-ary lattice of Ajtai cryptography.",
        "value_zh": "q-进格把有限域上的线性代数直接嵌入高维欧氏几何，是 NIST 标准 ML-DSA（Dilithium）数字签名与格哈希函数（SWIFFT）的底层代数对象。",
        "value_en": "q-ary lattices embed modular linear algebra into high-dimensional Euclidean geometry, serving as the core algebraic object behind ML-DSA (Dilithium) signatures and lattice hash functions.",
        "sciencepedia": [
            sp("格理论", "Lattice Theory", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/lattice_theory", exact=False),
            sp("抗量子密码算法", "Quantum-Resistant Algorithms", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/quantum_resistant_algorithms", exact=True),
        ],
    },
    ("t2-crypto", "M2"): {
        "background_zh": "建立高维整数向量 ℓ_{1}、ℓ_{2}、ℓ_{∞} 范数之间的精确比较不等式（‖x‖_{2}^{2} ≤ ‖x‖_{1}^{2}，‖x‖_{∞} ≤ ‖x‖_{1}）。",
        "background_en": "Proves exact comparison inequalities linking ℓ_{1}, ℓ_{2}, and ℓ_{∞} norms on ℤ^{m} (‖x‖_{2}^{2} ≤ ‖x‖_{1}^{2} and ‖x‖_{∞} ≤ ‖x‖_{1}).",
        "value_zh": "工程实现常用 ℓ_{∞} 控制每维系数位宽，而数学安全证明（Minkowski/高斯启发式）使用欧氏 ℓ_{2} 范数；范数转换界正是连接密码参数选型与安全证明的桥梁。",
        "value_en": "Implementations bound coefficients in ℓ_{∞} while security proofs rely on Euclidean ℓ_{2} geometry; norm inequalities bridge concrete cipher parameter sizing and hardness reductions.",
        "sciencepedia": [
            sp("凸集与几何界", "Properties of Convex Sets", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/properties_of_convex_sets", exact=False),
        ],
    },
    ("t2-crypto", "M3"): {
        "background_zh": "运用抽屉原理（Pigeonhole Principle）：当 2^{m} > q^{n} 时，{0, 1}^{m} 中必存在两个不同向量映射到相同模 q 像，其差即给出 Λ_{q}^{⊥}(A) 中非零短向量（Ajtai 1996）。",
        "background_en": "Applies the pigeonhole principle when 2^{m} > q^{n}: two distinct binary vectors collide modulo q, so their difference yields a nonzero short vector in Λ_{q}^{⊥}(A) (Ajtai 1996).",
        "value_zh": "这是“抗碰撞格哈希函数”与 SIS 困难问题非平凡性的第一块基石——保证碰撞解在数学上必然存在，却在多项式时间内无人能找出。",
        "value_en": "Establishes the nontriviality of Ajtai's collision-resistant hash and the SIS problem: short collisions are guaranteed to exist, yet computationally infeasible to find.",
        "sciencepedia": [
            sp("抗量子密码算法", "Quantum-Resistant Algorithms", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/quantum_resistant_algorithms", exact=True),
            sp("密码学总览", "Cryptography", "https://www.bohrium.com/sciencepedia/feynman/keyword/cryptography", exact=False),
        ],
    },
    ("t2-crypto", "M4"): {
        "background_zh": "刻画 Regev（2005）带误差学习（LWE）密文 (a, ⟨a, s⟩ + e + ⌊q/2⌋·μ) 的线性同态性质，并严格界定多次同态加法后的误差累积上界。",
        "background_en": "Formalizes additive homomorphism of Regev's LWE ciphertexts (a, ⟨a, s⟩ + e + ⌊q/2⌋·μ) and tightly bounds noise growth across linear combinations.",
        "value_zh": "LWE 及其环/模变体（Module-LWE）直接驱动 NIST 后量子密钥封装标准 ML-KEM（Kyber，已部署于 Chrome/Cloudflare TLS 1.3）及全同态加密（BFV/BGV/CKKS）的密文计算正确性。",
        "value_en": "LWE and Module-LWE power NIST's ML-KEM (Kyber, already live in Chrome/Cloudflare TLS 1.3) and fully homomorphic encryption (FHE), where noise bounds dictate decryption correctness.",
        "sciencepedia": [
            sp("带误差学习 (LWE)", "Learning With Errors (LWE)", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/learning_with_errors_(lwe)", exact=True),
            sp("抗量子密码算法", "Quantum-Resistant Algorithms", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/quantum_resistant_algorithms", exact=True),
        ],
    },
    ("t2-crypto", "M5"): {
        "background_zh": "综合子群封闭性、范数界与 Ajtai 鸽笼引理，证明 SIS 欧氏短向量存在主定理：当 2^{m} > q^{n} 时必存在非零 x ∈ Λ_{q}^{⊥}(A) 满足 ‖x‖_{2}^{2} ≤ m。",
        "background_en": "Combines subgroup closure, norm bounds, and Ajtai's pigeonhole collision to prove the SIS Euclidean existence theorem: 2^{m} > q^{n} ⇒ ∃ x ≠ 0 ∈ Λ_{q}^{⊥}(A) with ‖x‖_{2}^{2} ≤ m.",
        "value_zh": "SIS（及 Module-SIS）是后量子数字签名 ML-DSA（Dilithium）、Falcon 与抗量子零知识承诺的核心安全假设；本定理是迈向完整“最坏情况 SIVP → 平均情况 SIS/LWE”形式化规约的关键里程碑。",
        "value_en": "SIS and Module-SIS anchor post-quantum signatures (ML-DSA / Dilithium, Falcon) and lattice commitments—a key milestone toward full worst-case SIVP → average-case SIS/LWE formalization.",
        "sciencepedia": [
            sp("带误差学习 (LWE)", "Learning With Errors (LWE)", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/learning_with_errors_(lwe)", exact=True),
            sp("抗量子密码算法", "Quantum-Resistant Algorithms", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/quantum_resistant_algorithms", exact=True),
            sp("凸集与几何界", "Properties of Convex Sets", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/properties_of_convex_sets", exact=False),
        ],
    },

    # ==================== T3-A · Zauner ====================
    ("t3-qinfo-zauner", "M1"): {
        "background_zh": "在单量子比特二维空间 ℂ^{2} 中显式构造精确的 Weyl–Heisenberg 基准态，使 4 个轨道态在 Bloch 球面上构成完美正四面体。",
        "background_en": "Explicitly constructs an exact Weyl–Heisenberg SIC fiducial vector in ℂ^{2} whose four orbit states form a regular tetrahedron on the Bloch sphere.",
        "value_zh": "正四面体测量是单量子比特层析成像的最优对称基准，也是检验更高维量子测量硬件标定精度的物理教科书原型。",
        "value_en": "The tetrahedral POVM is the optimal symmetric tomography measurement for a single qubit and a textbook benchmark for calibrating quantum hardware.",
        "sciencepedia": [
            sp("POVM 广义量子测量", "Positive Operator-Valued Measure", "https://www.bohrium.com/sciencepedia/feynman/keyword/positive_operator_valued_measure", exact=True),
        ],
    },
    ("t3-qinfo-zauner", "M2"): {
        "background_zh": "证明 Bos–Waldron 框架势定理的必要性：任何 SIC-POVM 的成对重叠模平方之和必须精确达到 Welch 紧框架下界。",
        "background_en": "Proves the necessity direction of Bos–Waldron's frame-potential theorem: any SIC-POVM achieves the exact Welch lower bound on pairwise overlap sums.",
        "value_zh": "把“验证高维等角几何配置”转化为单一标量势函数的极小值判定，大幅降低量子编码与雷达波形最优序列的数值搜索成本。",
        "value_en": "Converts high-dimensional equiangular geometry into minimizing a single scalar frame potential, accelerating quantum code and waveform design.",
        "sciencepedia": [
            sp("投影测量与 POVM", "Projective & POVM Measurements", "https://www.bohrium.com/sciencepedia/feynman/quantum_information_quantum_computation-projective_measurements_and_POVM_measurements", exact=True),
        ],
    },
    ("t3-qinfo-zauner", "M3"): {
        "background_zh": "证明 Bos–Waldron 充要刻画的充分性方向：只要 Weyl–Heisenberg 轨道重叠满足框架势下界，即可自动推出任意维 d ≥ 1 的完备 SIC-POVM 性质。",
        "background_en": "Proves sufficiency of the Bos–Waldron overlap criterion: reaching the frame-potential minimum guarantees a valid SIC-POVM in every dimension d ≥ 1.",
        "value_zh": "给出可机检的代数充要判据，使计算机搜索出的候选基准态能直接经由内核验真转化为严格数学定理。",
        "value_en": "Provides a machine-checkable algebraic certificate turning numerically discovered fiducial states into formally verified quantum measurement theorems.",
        "sciencepedia": [
            sp("广义量子测量与 POVM", "Generalized Measurements & POVMs", "https://www.bohrium.com/sciencepedia/feynman/quantum_mechanics_undergraduate-generalized_measurements_and_POVMs", exact=True),
        ],
    },
    ("t3-qinfo-zauner", "M4"): {
        "background_zh": "Zauner 猜想本体：断言对一切有限维 d ≥ 2 均存在 Weyl–Heisenberg 协变 SIC-POVM 基准态，并由 Appleby 等人揭示其坐标生成实二次域上的射线类域。",
        "background_en": "Zauner's full conjecture asserts a Weyl–Heisenberg SIC fiducial exists for every d ≥ 2, with coordinates generating ray class fields over real quadratic number fields.",
        "value_zh": "一旦彻底解决，不仅为任意维量子计算机提供最优层析与密钥分发测量框架，更将为困扰数论界百年的 Hilbert 第十二问题（显式类域论）打开全新突破口。",
        "value_en": "A full resolution delivers optimal tomography and QKD bases in all quantum dimensions while unlocking a startling geometric avenue into Hilbert's 12th problem.",
        "sciencepedia": [
            sp("POVM 广义量子测量", "Positive Operator-Valued Measure", "https://www.bohrium.com/sciencepedia/feynman/keyword/positive_operator_valued_measure", exact=True),
            sp("投影测量与 POVM", "Projective & POVM Measurements", "https://www.bohrium.com/sciencepedia/feynman/quantum_information_quantum_computation-projective_measurements_and_POVM_measurements", exact=True),
        ],
    },

    # ==================== T3-B · Walsh APN ====================
    ("t3-apn-walsh", "T1"): {
        "background_zh": "在 6 维有限域 𝔽_{2}^{6} 上构造第一个打破经典 Walsh 谱分布的二次 APN 函数（Dillon 2006 历史性突破，打破“偶维无非经典 APN”的旧猜测）。",
        "background_en": "Constructs an n = 6 quadratic APN function over 𝔽_{2}^{6} with non-classical Walsh spectrum [0^{46}, 2^{16}, 4^{1}], recalling Dillon's 2006 breakthrough.",
        "value_zh": "作为 6 比特 S 盒最优抗差分原语（δ = 2）的零浮点校准基准，用于检验高效整数 Walsh–Hadamard 变换（FWHT）校验管线。",
        "value_en": "Serves as the exact zero-float calibration benchmark for optimal 6-bit differential-resistant S-boxes (δ = 2) and fast Walsh–Hadamard transform (FWHT) verification.",
        "sciencepedia": [
            sp("有限域 𝔽_{q}", "Finite Field", "https://www.bohrium.com/sciencepedia/feynman/keyword/finite_field", exact=True),
            sp("正交展开", "Orthogonal Expansion", "https://www.bohrium.com/sciencepedia/feynman/keyword/orthogonal_expansion", exact=False),
        ],
    },
    ("t3-apn-walsh", "T2"): {
        "background_zh": "在对称密码最常用的字节宽度 𝔽_{2}^{8} 上给出经典 Walsh 谱（i = 17，[0^{170}, 2^{85}]）的二次 APN 精确见证。",
        "background_en": "Produces an exact 256-entry truth table for a classical quadratic APN function over byte-width 𝔽_{2}^{8} (i = 17, spectrum [0^{170}, 2^{85}]).",
        "value_zh": "8 比特正是 AES/SM4 字节 S 盒的原生尺寸；经典谱达到极低线性逼近偏差，是衡量对称密码混淆层安全性的黄金参照。",
        "value_en": "8-bit maps match the native byte S-box width of AES and SM4; the classical spectrum attains minimal linear bias as a gold-standard reference.",
        "sciencepedia": [
            sp("有限域 𝔽_{q}", "Finite Field", "https://www.bohrium.com/sciencepedia/feynman/keyword/finite_field", exact=True),
            sp("伪随机函数与分组密码", "Pseudorandom Functions", "https://www.bohrium.com/sciencepedia/feynman/keyword/pseudorandom_functions", exact=False),
        ],
    },
    ("t3-apn-walsh", "T3"): {
        "background_zh": "覆盖 𝔽_{2}^{8} 上目前学界已知的非经典二次 APN 谱族（参数 i ∈ {13, 14, 15, 16}），展现远离经典双值谱的丰富代数构造。",
        "background_en": "Captures the currently known non-classical quadratic APN Walsh spectra over 𝔽_{2}^{8} (i ∈ {13, 14, 15, 16}), verified by exact integer FWHT.",
        "value_zh": "揭示二次 APN 函数在差分最优性与线性谱分布之间的精细权衡，为设计抗高阶差分及积分攻击的新型 S 盒提供候选池。",
        "value_en": "Maps the fine trade-off between optimal differential uniformity and linear Walsh distributions, expanding candidates for modern cipher S-box design.",
        "sciencepedia": [
            sp("正交展开", "Orthogonal Expansion", "https://www.bohrium.com/sciencepedia/feynman/keyword/orthogonal_expansion", exact=False),
            sp("有限域 𝔽_{q}", "Finite Field", "https://www.bohrium.com/sciencepedia/feynman/keyword/finite_field", exact=True),
        ],
    },
    ("t3-apn-walsh", "T4"): {
        "background_zh": "arXiv:2510.12008 提出的开放前沿问题 6.1：在 𝔽_{2}^{8} 上探索尚未被人类发现的更低参数区 i ∈ {1, …, 12} 非经典二次 APN Walsh 振幅分布。",
        "background_en": "Open Problem 6.1 (arXiv:2510.12008): discover any previously unknown quadratic APN function over 𝔽_{2}^{8} realizing a non-classical Walsh spectrum in the open regime i ∈ {1, …, 12}.",
        "value_zh": "任何新见证的发现都将直接刷新有限域密码函数分类史，并检验 AI Agent 在 2^{2048} 级离散代数空间中进行结构化搜索与精确验证的原创发现能力。",
        "value_en": "Any newly discovered witness immediately advances finite-field cryptography classification and benchmarks AI agents on genuine mathematical discovery over vast discrete spaces.",
        "sciencepedia": [
            sp("有限域 𝔽_{q}", "Finite Field", "https://www.bohrium.com/sciencepedia/feynman/keyword/finite_field", exact=True),
            sp("伪随机函数与分组密码", "Pseudorandom Functions", "https://www.bohrium.com/sciencepedia/feynman/keyword/pseudorandom_functions", exact=False),
        ],
    },

    # ==================== T4 · Public-Key & ECC (NEW) ====================
    ("t4-pubkey-ecc", "C1"): {
        "background_zh": "1736 年欧拉推广费马小定理，证明与 N 互素的整数满足 a^{φ(N)} ≡ 1 (mod N)；结合扩展欧几里得算法求模逆 ed ≡ 1 (mod φ(N))，构成 1977 年 RSA 公私钥配对的核心等式。",
        "background_en": "Euler's 1736 generalization of Fermat's Little Theorem (a^{φ(N)} ≡ 1 mod N) paired with the extended Euclidean modular inverse ed ≡ 1 (mod φ(N)) powers RSA key generation.",
        "value_zh": "全球 HTTPS 证书签名、TLS 认证、软件安装包校验与银行电子签章的数学心脏：任何人可用公钥 e 加密或验签，唯独掌握大素数因子 p, q 算出 φ(N) 的人才能解密与签名。",
        "value_en": "The mathematical heart of HTTPS certificates, code signing, and banking authentication: anyone can verify or encrypt with e, while only knowing p, q yields φ(N) and private key d.",
        "sciencepedia": [
            sp("欧拉定理", "Euler's Theorem", "https://www.bohrium.com/sciencepedia/feynman/keyword/euler_s_theorem", exact=True),
            sp("欧拉函数 φ(n)", "Euler's Totient φ(n)", "https://www.bohrium.com/sciencepedia/feynman/keyword/%CF%86(n)", exact=True),
            sp("扩展欧几里得算法", "Extended Euclidean Algorithm", "https://www.bohrium.com/sciencepedia/feynman/keyword/extended_euclidean_algorithm", exact=True),
        ],
    },
    ("t4-pubkey-ecc", "C2"): {
        "background_zh": "源自《孙子算经》的中国剩余定理（CRT）给出环同构 ℤ/pqℤ ≅ ℤ/pℤ × ℤ/qℤ，既用于补全 RSA 对一切明文 m（含不互素情形）的正确性证明，也用于把大模幂拆成两路半长模幂。",
        "background_en": "The Chinese Remainder Theorem establishes the ring isomorphism ℤ/pqℤ ≅ ℤ/pℤ × ℤ/qℤ, closing RSA correctness for all messages m and splitting decryption into two half-size exponentiations.",
        "value_zh": "现实中几乎所有 OpenSSL / 硬件安全模块（HSM）的 RSA 私钥运算都采用 RSA-CRT 实现约 4 倍加速；形式化 CRT 同时也是理解 Bellcore 故障注入攻击与侧信道防护的前提。",
        "value_en": "Virtually every OpenSSL and HSM deployment uses RSA-CRT for a ~4× decryption speedup; formalizing it also clarifies fault-injection (Bellcore) countermeasures.",
        "sciencepedia": [
            sp("RSA 公钥算法", "RSA Algorithm", "https://www.bohrium.com/sciencepedia/feynman/keyword/rsa_algorithm", exact=True),
            sp("模运算与 CRT 分治", "Modular Division", "https://www.bohrium.com/sciencepedia/feynman/keyword/modular_division", exact=True),
            sp("大整数分解难题", "Factoring Problem", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/factoring_problem", exact=True),
        ],
    },
    ("t4-pubkey-ecc", "C3"): {
        "background_zh": "1976 年 Diffie 与 Hellman 利用素数阶循环群中指数运算的单向性（离散对数问题 DLP），首次证明素未谋面的双方可在窃听信道上协商出同一秘密密钥 g^{ab}。",
        "background_en": "In 1976 Diffie and Hellman leveraged the one-wayness of exponentiation in cyclic groups (the Discrete Logarithm Problem) to let two strangers establish a shared secret g^{ab} over a public channel.",
        "value_zh": "现代互联网前向保密（Forward Secrecy）的起点：即便服务器长期私钥未来泄露，使用临时 Diffie–Hellman（DHE/ECDHE）协商的历史 TLS 流量依然无法被事后解密。",
        "value_en": "Foundation of Forward Secrecy across TLS and SSH: ephemeral Diffie–Hellman (DHE/ECDHE) ensures past encrypted sessions stay safe even if long-term keys are later compromised.",
        "sciencepedia": [
            sp("Diffie–Hellman 密钥交换", "Diffie–Hellman", "https://www.bohrium.com/sciencepedia/feynman/keyword/diffie_hellman", exact=True),
            sp("离散对数问题 (DLP)", "Discrete Logarithm Problem", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/discrete_logarithm_problem", exact=True),
            sp("密码学中的循环群", "Cyclic Groups in Cryptography", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/cyclic_groups_in_cryptography", exact=True),
        ],
    },
    ("t4-pubkey-ecc", "C4"): {
        "background_zh": "有限域 𝔽_{p} 上光滑三次曲线 y^{2} = x^{3} + ax + b 的有理点连同无穷远点 𝒪，在弦切几何法则下构成严格阿贝尔群（核心难点在于结合律与射影坐标完备公式）。",
        "background_en": "Rational points on a nonsingular cubic y^{2} = x^{3} + ax + b over 𝔽_{p}, together with the point at infinity 𝒪, form an abelian group under chord-and-tangent addition—with associativity as the algebraic keystone.",
        "value_zh": "256 比特椭圆曲线（如 Curve25519、secp256k1、NIST P-256）即可提供媲美 3072 比特 RSA 的安全强度，大幅降低手机、物联网与 TLS 服务器的带宽和耗电；完备加法公式的核验可消除罕见点加漏洞。",
        "value_en": "256-bit elliptic curves (Curve25519, secp256k1, P-256) match 3072-bit RSA security at a fraction of bandwidth and energy, and verified complete addition laws prevent edge-case crypto bugs.",
        "sciencepedia": [
            sp("椭圆曲线群律", "Group Law on Elliptic Curves", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/group_law_on_elliptic_curves", exact=True),
            sp("椭圆曲线", "Elliptic Curves", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/elliptic_curves", exact=True),
        ],
    },
    ("t4-pubkey-ecc", "C5"): {
        "background_zh": "将离散对数迁移至椭圆曲线群得到 ECDLP（由 Q = [k]P 反推标量 k），而 Weil / Tate 双线性配对 e: 𝔾_{1} × 𝔾_{2} → 𝔾_{T} 则在保持单向性的同时引入乘性双线性结构。",
        "background_en": "Lifting discrete logarithms to elliptic curves yields ECDLP (recovering k from Q = [k]P), while Weil/Tate pairings e: 𝔾_{1} × 𝔾_{2} → 𝔾_{T} add controlled bilinearity for advanced protocols.",
        "value_zh": "ECDLP 守护着微信/苹果端到端加密、TLS 1.3（X25519）与区块链交易签名；双线性配对则直接支撑 BLS 聚合签名（以太坊共识）、基于身份加密（IBE）与 KZG 多项式承诺（联动 T5 零知识证明）。",
        "value_en": "ECDLP secures TLS 1.3 (X25519), E2EE messaging, and blockchain signatures, while bilinear pairings power BLS aggregate signatures, identity-based encryption, and KZG commitments in ZK-SNARKs.",
        "sciencepedia": [
            sp("椭圆曲线离散对数 (ECDLP)", "ECDLP", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/elliptic_curve_discrete_logarithm_problem", exact=True),
            sp("数字签名", "Digital Signatures", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/digital_signatures", exact=True),
        ],
    },
    ("t4-pubkey-ecc", "C6"): {
        "background_zh": "汇合 RSA（大整数分解）、Diffie–Hellman（DLP）与 ECC/配对（ECDLP）的完整正确性与安全归约，并显式标出量子 Shor 周期寻找算法对上述阿贝尔隐子群问题的统一归约边界。",
        "background_en": "Unifies formal correctness and security reductions for RSA, Diffie–Hellman, and ECC/pairings while demarcating Shor's quantum period-finding boundary over finite abelian groups.",
        "value_zh": "让研究者与工程师在一张可验证的数学地图上看清“当今社会全部经典公钥基建为何安全、何处会在容错量子计算机到来时失效，以及如何平滑过渡到 T2 格密码”。",
        "value_en": "Gives researchers and engineers one verified map of why today's public-key infrastructure works, exactly where fault-tolerant quantum computers break it, and how it transitions to T2 lattices.",
        "sciencepedia": [
            sp("数论密码学", "Number Theory Cryptography", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/number_theory_cryptography", exact=True),
            sp("大整数分解难题", "Factoring Problem", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/factoring_problem", exact=True),
            sp("抗量子密码算法", "Quantum-Resistant Algorithms", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/quantum_resistant_algorithms", exact=True),
        ],
    },

    # ==================== T5 · Symmetric, Hash & ZKP (NEW) ====================
    ("t5-sym-zk", "S1"): {
        "background_zh": "AES（Rijndael）采用代换-置换网络（SPN），其唯一非线性核心 S 盒由有限域 𝔽_{2}^{8} = 𝔽_{2}[x]/(x^{8} + x^{4} + x^{3} + x + 1) 上的乘法逆元与 𝔽_{2}-仿射变换复合而成。",
        "background_en": "AES (Rijndael) is a Substitution-Permutation Network whose sole nonlinear layer—the S-box—composes multiplicative inversion in 𝔽_{2}^{8} = 𝔽_{2}[x]/(x^{8}+x^{4}+x^{3}+x+1) with an 𝔽_{2}-affine map.",
        "value_zh": "AES 是全球 HTTPS 数据载荷、Wi-Fi（WPA3）、全盘加密（FileVault/BitLocker）与云端存储加密的绝对主力；形式化 S 盒可逆性与有限域运算保证加解密 100% 无损且无代数弱点。",
        "value_en": "AES secures global HTTPS payloads, WPA3 Wi-Fi, full-disk encryption, and cloud storage; formalizing S-box invertibility and GF(2^{8}) arithmetic guarantees lossless, bug-free encryption.",
        "sciencepedia": [
            sp("有限域 𝔽_{q}", "Finite Field", "https://www.bohrium.com/sciencepedia/feynman/keyword/finite_field", exact=True),
            sp("伪随机函数与分组密码", "Pseudorandom Functions", "https://www.bohrium.com/sciencepedia/feynman/keyword/pseudorandom_functions", exact=True),
        ],
    },
    ("t5-sym-zk", "S2"): {
        "background_zh": "Biham–Shamir 差分分析与 Matsui 线性分析是攻破分组密码的两大经典利器；Daemen–Rijmen 的宽轨迹策略（Wide Trail）结合 S 盒低差分均匀度 δ(S) ≤ 4 与 MDS 列混合，给出多轮活跃 S 盒下界。",
        "background_en": "Differential (Biham–Shamir) and linear (Matsui) cryptanalysis are the two flagship attacks on block ciphers; the Wide Trail strategy combines low δ(S) ≤ 4 with MDS diffusion to lower-bound active S-boxes.",
        "value_zh": "这是“为什么 AES-128 跑 10 轮就足以抵抗已知统计攻击”的数学证明，并与本看板 T3-B 赛道的 8 维二次 APN Walsh 谱研究直接呼应。",
        "value_en": "Provides the mathematical proof for why 10 rounds of AES-128 defeat differential and linear attacks—linking directly to T3-B's frontier research on 8-bit APN Walsh spectra.",
        "sciencepedia": [
            sp("伪随机函数与分组密码", "Pseudorandom Functions", "https://www.bohrium.com/sciencepedia/feynman/keyword/pseudorandom_functions", exact=True),
            sp("正交展开与谱分析", "Orthogonal Expansion", "https://www.bohrium.com/sciencepedia/feynman/keyword/orthogonal_expansion", exact=False),
        ],
    },
    ("t5-sym-zk", "S3"): {
        "background_zh": "Merkle–Damgård 定理（1989）证明定长抗碰撞压缩函数经迭代与填充即可构造任意长抗碰撞哈希（SHA-256）；海绵结构（Sponge，Bertoni 等）进一步统一出抗长度扩展攻击的 SHA-3（Keccak）。",
        "background_en": "The Merkle–Damgård theorem (1989) lifts fixed-length collision-resistant compression to arbitrary-length hashing (SHA-256), while the Sponge construction unifies SHA-3 (Keccak) with indifferentiability guarantees.",
        "value_zh": "密码学哈希是数字世界防篡改的“指纹基座”：支撑 Git 版本树、软件/镜像 SHA-256 校验、TLS 证书指纹、Merkle 树承诺与口令安全派生（HMAC/HKDF）。",
        "value_en": "Cryptographic hashes are the tamper-evident fingerprint of the digital world—powering Git trees, SHA-256 release verification, TLS certificates, Merkle commitments, and HMAC/HKDF.",
        "sciencepedia": [
            sp("密码学承诺与哈希", "Commitment Scheme", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/commitment_scheme", exact=True),
            sp("哈希冲突与分析", "Hash Collisions", "https://www.bohrium.com/sciencepedia/feynman/data_structures_and_algorithms_undergraduate-hash_collisions_and_load_factor", exact=False),
        ],
    },
    ("t5-sym-zk", "S4"): {
        "background_zh": "Schwartz–Zippel 引理断言：域 𝔽 上总次数 ≤ d 的非零多元多项式，在有限子集 S^{n} 上随机取点恰好为零的概率不超过 d/|S|。",
        "background_en": "The Schwartz–Zippel lemma proves that a nonzero multivariate polynomial of total degree ≤ d vanishes at a uniform random point in S^{n} with probability at most d/|S|.",
        "value_zh": "只需在一个随机挑战点核验即可高置信度判定百万级算术约束全部成立——这是 Sumcheck、Plonk、FRI、KZG 多项式承诺及几乎所有现代 zk-SNARK / STARK 可靠性的核心代数引擎。",
        "value_en": "One random evaluation verifies millions of algebraic constraints with overwhelming confidence—making Schwartz–Zippel the soundness engine of Sumcheck, Plonk, FRI, KZG, and modern SNARKs/STARKs.",
        "sciencepedia": [
            sp("有限域 𝔽_{q}", "Finite Field", "https://www.bohrium.com/sciencepedia/feynman/keyword/finite_field", exact=True),
            sp("证明系统：完备性与可靠性", "Proof System", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/proof_system", exact=True),
        ],
    },
    ("t5-sym-zk", "S5"): {
        "background_zh": "Goldwasser–Micali–Rackoff（1985）提出交互式零知识证明；Schnorr 构造简洁三轮 Sigma 协议，Fiat–Shamir 变换用哈希函数替代验证者随机掷币，将交互证明压缩为可公开验证的 NIZK 与数字签名。",
        "background_en": "Building on GMR (1985) interactive proofs, three-move Sigma protocols (like Schnorr) achieve zero knowledge and special soundness, and the Fiat–Shamir transform compiles them via hashing into NIZKs and signatures.",
        "value_zh": "支撑 Ed25519 / Schnorr 数字签名、匿名凭证（不泄露身份证号即可证明成年）、ZK Rollup 链下扩容与“可验证 AI 推理”证明——让“无需暴露秘密即可证明事实”成为现实基础设施。",
        "value_en": "Powers Schnorr/Ed25519 signatures, privacy-preserving credentials, ZK Rollup scaling, and verifiable AI inference—making 'prove truth without revealing secrets' practical at scale.",
        "sciencepedia": [
            sp("零知识证明 (ZKP)", "Zero-Knowledge Proofs", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/zero_knowledge_proofs", exact=True),
            sp("交互式证明系统", "Interactive Proof Systems", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/interactive_proof_systems", exact=True),
        ],
    },
    ("t5-sym-zk", "S6"): {
        "background_zh": "将分组密码宽轨迹安全、哈希抗碰撞规约与多项式零知识证明（Schwartz–Zippel + Fiat–Shamir）整合为现代对称与协议密码的端到端形式化证明蓝图。",
        "background_en": "Integrates Wide-Trail symmetric cipher bounds, hash collision-resistance reductions, and Schwartz–Zippel + Fiat–Shamir zero-knowledge soundness into one formal verification blueprint.",
        "value_zh": "与 T2（后量子格密码）、T3-B（APN Walsh 谱）和 T4（公钥与椭圆曲线）共同组成覆盖现代社会全栈密码学的形式化定理全景图，直接对接 Verified-zkEVM ArkLib / VCVio 等前沿 Lean 4 生态。",
        "value_en": "Together with T2 (Lattice PQC), T3-B (APN Walsh), and T4 (Public-Key & ECC), completes a full-stack formal blueprint of modern cryptography aligned with ArkLib and VCVio in Lean 4.",
        "sciencepedia": [
            sp("零知识证明 (ZKP)", "Zero-Knowledge Proofs", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/zero_knowledge_proofs", exact=True),
            sp("密码学协议", "Cryptographic Protocols", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/cryptographic_protocols", exact=True),
            sp("密码学总览", "Cryptography", "https://www.bohrium.com/sciencepedia/feynman/keyword/cryptography", exact=False),
        ],
    },
}


# ---------------------------------------------------------------------------
# New Curated Modern Cryptography Tracks (T4 & T5)
# ---------------------------------------------------------------------------
CRYPTO_EXTRA_TRACKS: list[dict[str, Any]] = [
    {
        "id": "t4-pubkey-ecc",
        "code": "T4",
        "short_name": "RSA & ECC",
        "track_type": "Crypto Blueprint",
        "tier": "blueprint",
        "tier_label_en": "Modern Crypto · Public-Key & ECC",
        "tier_label_zh": "现代密码学 · 公钥数论与椭圆曲线",
        "title_en": "Modern Public-Key Cryptography: RSA, Diffie–Hellman & ECC",
        "title_zh": "现代公钥密码：RSA、Diffie–Hellman 与椭圆曲线",
        "subtitle_en": "Euler's Theorem, CRT, DLP, Elliptic Curve Group Law & Bilinear Pairings (Curated Lean 4 Blueprint)",
        "subtitle_zh": "欧拉定理、中国剩余定理、离散对数、椭圆曲线群律与双线性配对（Lean 4 形式化蓝图）",
        "points_per_milestone": 200,
        "has_github_repo": False,
        "playground_cid": "",
        "playground_url": None,
        "static_roadmap": {
            "lean_toolchain": "Lean 4 + Mathlib4 (Crypto Blueprint)",
            "spec_files": [
                "CryptoBlueprint/PublicKey/EulerRSA.lean",
                "CryptoBlueprint/PublicKey/CRT.lean",
                "CryptoBlueprint/PublicKey/DiffieHellman.lean",
                "CryptoBlueprint/ECC/WeierstrassGroup.lean",
                "CryptoBlueprint/ECC/PairingsECDLP.lean",
                "CryptoBlueprint/PublicKey/MainTheorem.lean",
            ],
            "milestones": [
                {
                    "id": "C1",
                    "title": "Euler's Theorem & RSA Modular Inverse",
                    "title_zh": "欧拉定理与 RSA 模逆元",
                    "title_en": "Euler's Theorem & RSA Modular Inverse",
                    "file": "CryptoBlueprint/PublicKey/EulerRSA.lean",
                    "depends_on": [],
                    "declarations": ["CryptoBlueprint.PublicKey.euler_totient_rsa_inverse"],
                    "bindings": [
                        {
                            "target_prop": "∀ p q e d m, Prime p → Prime q → p ≠ q → e * d ≡ 1 [MOD (p-1)*(q-1)] → Nat.Coprime m (p*q) → (m^e)^d ≡ m [MOD p*q]"
                        }
                    ],
                    "reductions": [],
                    "status": "OPEN",
                    "owner": None,
                },
                {
                    "id": "C2",
                    "title": "Chinese Remainder Theorem & RSA-CRT Correctness",
                    "title_zh": "中国剩余定理与 RSA-CRT 加速",
                    "title_en": "Chinese Remainder Theorem & RSA-CRT",
                    "file": "CryptoBlueprint/PublicKey/CRT.lean",
                    "depends_on": ["C1"],
                    "declarations": ["CryptoBlueprint.PublicKey.rsa_crt_all_messages_correct"],
                    "bindings": [
                        {
                            "target_prop": "ZMod (p * q) ≃+* ZMod p × ZMod q ∧ ∀ m : ZMod (p*q), (m^e)^d = m"
                        }
                    ],
                    "reductions": [],
                    "status": "OPEN",
                    "owner": None,
                },
                {
                    "id": "C3",
                    "title": "Diffie–Hellman Key Exchange & DLP/DDH Reduction",
                    "title_zh": "Diffie–Hellman 密钥交换与离散对数",
                    "title_en": "Diffie–Hellman Key Exchange & DLP",
                    "file": "CryptoBlueprint/PublicKey/DiffieHellman.lean",
                    "depends_on": ["C1"],
                    "declarations": ["CryptoBlueprint.PublicKey.dh_shared_key_and_elgamal_correct"],
                    "bindings": [
                        {
                            "target_prop": "∀ (G : Type) [CommGroup G] (g : G) (a b : ℕ), (g^a)^b = (g^b)^a ∧ CDH_reduces_to_DLP G g"
                        }
                    ],
                    "reductions": [],
                    "status": "OPEN",
                    "owner": None,
                },
                {
                    "id": "C4",
                    "title": "Elliptic Curve Group Law over Finite Fields",
                    "title_zh": "椭圆曲线群律与阿贝尔群结合律",
                    "title_en": "Elliptic Curve Group Law over 𝔽_{p}",
                    "file": "CryptoBlueprint/ECC/WeierstrassGroup.lean",
                    "depends_on": [],
                    "declarations": ["CryptoBlueprint.ECC.weierstrass_points_abelian_group"],
                    "bindings": [
                        {
                            "target_prop": "∀ (W : WeierstrassCurve (ZMod p)) [W.IsElliptic], AddCommGroup W.Point"
                        }
                    ],
                    "reductions": [],
                    "status": "OPEN",
                    "owner": None,
                },
                {
                    "id": "C5",
                    "title": "ECDLP Hardness & Bilinear Pairing Properties",
                    "title_zh": "ECDLP 单向性与双线性配对基础",
                    "title_en": "ECDLP & Bilinear Pairings",
                    "file": "CryptoBlueprint/ECC/PairingsECDLP.lean",
                    "depends_on": ["C3", "C4"],
                    "declarations": ["CryptoBlueprint.ECC.ecdlp_and_bilinear_pairing_soundness"],
                    "bindings": [
                        {
                            "target_prop": "∀ (e : G1 → G2 → GT) (a b : ℕ) (P : G1) (Q : G2), e (a • P) (b • Q) = (e P Q)^(a * b)"
                        }
                    ],
                    "reductions": [],
                    "status": "OPEN",
                    "owner": None,
                },
                {
                    "id": "C6",
                    "title": "Unified Modern Public-Key Cryptographic Foundations",
                    "title_zh": "现代公钥密码核心定理体系",
                    "title_en": "Modern Public-Key Foundations (RSA · DH · ECC)",
                    "is_main": True,
                    "file": "CryptoBlueprint/PublicKey/MainTheorem.lean",
                    "depends_on": ["C2", "C3", "C5"],
                    "declarations": ["CryptoBlueprint.PublicKey.modern_pubkey_foundations_bundle"],
                    "bindings": [
                        {
                            "target_prop": "RSA_Correctness ∧ DH_KeyAgreement ∧ ECC_AbelianGroup ∧ Pairing_Bilinearity ∧ Shor_AbelianHSP_Boundary"
                        }
                    ],
                    "reductions": [],
                    "status": "OPEN",
                    "owner": None,
                },
            ],
        },
    },
    {
        "id": "t5-sym-zk",
        "code": "T5",
        "short_name": "AES · Hash · ZK",
        "track_type": "Crypto Blueprint",
        "tier": "blueprint",
        "tier_label_en": "Modern Crypto · Symmetric, Hash & ZK",
        "tier_label_zh": "现代密码学 · 对称 / 哈希 / 零知识",
        "title_en": "Symmetric Ciphers, Cryptographic Hashes & Zero-Knowledge Proofs",
        "title_zh": "对称密码、抗碰撞哈希与零知识证明基础",
        "subtitle_en": "AES SPN & Wide Trail, Merkle–Damgård / Sponge, Schwartz–Zippel & Fiat–Shamir (Curated Lean 4 Blueprint)",
        "subtitle_zh": "AES S 盒与宽轨迹策略、Merkle–Damgård / 海绵结构、Schwartz–Zippel 引理与 Fiat–Shamir 变换",
        "points_per_milestone": 200,
        "has_github_repo": False,
        "playground_cid": "",
        "playground_url": None,
        "static_roadmap": {
            "lean_toolchain": "Lean 4 + Mathlib4 / ArkLib (Crypto Blueprint)",
            "spec_files": [
                "CryptoBlueprint/Symmetric/AesSBox.lean",
                "CryptoBlueprint/Symmetric/WideTrail.lean",
                "CryptoBlueprint/Hash/MerkleDamgardSponge.lean",
                "CryptoBlueprint/ZK/SchwartzZippel.lean",
                "CryptoBlueprint/ZK/FiatShamirSigma.lean",
                "CryptoBlueprint/MainSymZKTheorem.lean",
            ],
            "milestones": [
                {
                    "id": "S1",
                    "title": "GF(2^8) Inversion & AES S-Box Bijection",
                    "title_zh": "有限域逆元与 AES S 盒构造",
                    "title_en": "GF(2^{8}) Inversion & AES S-Box",
                    "file": "CryptoBlueprint/Symmetric/AesSBox.lean",
                    "depends_on": [],
                    "declarations": ["CryptoBlueprint.Symmetric.aes_sbox_bijective_and_spn_invertible"],
                    "bindings": [
                        {
                            "target_prop": "Function.Bijective AES.SubBytes ∧ ∀ k m, AES.decrypt k (AES.encrypt k m) = m"
                        }
                    ],
                    "reductions": [],
                    "status": "OPEN",
                    "owner": None,
                },
                {
                    "id": "S2",
                    "title": "Differential/Linear Cryptanalysis & Wide Trail Bounds",
                    "title_zh": "差分/线性密码分析与宽轨迹界",
                    "title_en": "Differential/Linear Analysis & Wide Trail",
                    "file": "CryptoBlueprint/Symmetric/WideTrail.lean",
                    "depends_on": ["S1"],
                    "declarations": ["CryptoBlueprint.Symmetric.aes_sbox_diff_uniformity_4_and_wide_trail"],
                    "bindings": [
                        {
                            "target_prop": "diffUniformity AES.SBox = 4 ∧ linearBias AES.SBox ≤ 2^(-3) ∧ activeSBoxes_4rounds ≥ 25"
                        }
                    ],
                    "reductions": [],
                    "status": "OPEN",
                    "owner": None,
                },
                {
                    "id": "S3",
                    "title": "Collision-Resistant Hashing: Merkle–Damgård & Sponge",
                    "title_zh": "抗碰撞哈希：MD 与海绵结构",
                    "title_en": "Collision-Resistant Hash: MD & Sponge",
                    "file": "CryptoBlueprint/Hash/MerkleDamgardSponge.lean",
                    "depends_on": [],
                    "declarations": ["CryptoBlueprint.Hash.merkle_damgard_and_sponge_collision_reduction"],
                    "bindings": [
                        {
                            "target_prop": "CollisionResistant compress → CollisionResistant (MerkleDamgard compress) ∧ SpongeIndiffBound c q"
                        }
                    ],
                    "reductions": [],
                    "status": "OPEN",
                    "owner": None,
                },
                {
                    "id": "S4",
                    "title": "Schwartz–Zippel Lemma & Polynomial Zero-Testing",
                    "title_zh": "Schwartz–Zippel 引理与多项式检验",
                    "title_en": "Schwartz–Zippel Lemma & Zero-Testing",
                    "file": "CryptoBlueprint/ZK/SchwartzZippel.lean",
                    "depends_on": [],
                    "declarations": ["CryptoBlueprint.ZK.schwartz_zippel_prob_bound"],
                    "bindings": [
                        {
                            "target_prop": "∀ (P : MvPolynomial (Fin n) F) (S : Finset F), P ≠ 0 → Pr[r ← S^n, P.eval r = 0] ≤ P.totalDegree / S.card"
                        }
                    ],
                    "reductions": [],
                    "status": "OPEN",
                    "owner": None,
                },
                {
                    "id": "S5",
                    "title": "Sigma Protocols & Fiat–Shamir NIZK Transform",
                    "title_zh": "Sigma 协议与 Fiat–Shamir 变换",
                    "title_en": "Sigma Protocols & Fiat–Shamir Transform",
                    "file": "CryptoBlueprint/ZK/FiatShamirSigma.lean",
                    "depends_on": ["S3", "S4"],
                    "declarations": ["CryptoBlueprint.ZK.sigma_special_soundness_and_fiat_shamir"],
                    "bindings": [
                        {
                            "target_prop": "SpecialSoundness Σ ∧ HVZK Σ → ROM_KnowledgeSoundness (FiatShamir H Σ)"
                        }
                    ],
                    "reductions": [],
                    "status": "OPEN",
                    "owner": None,
                },
                {
                    "id": "S6",
                    "title": "Modern Symmetric, Hashing & Zero-Knowledge Soundness",
                    "title_zh": "对称密码、哈希与零知识完备体系",
                    "title_en": "Symmetric, Hash & Zero-Knowledge Foundations",
                    "is_main": True,
                    "file": "CryptoBlueprint/MainSymZKTheorem.lean",
                    "depends_on": ["S2", "S3", "S5"],
                    "declarations": ["CryptoBlueprint.modern_symmetric_hash_zk_foundations"],
                    "bindings": [
                        {
                            "target_prop": "AES_WideTrail ∧ Hash_CollisionReduction ∧ SchwartzZippel ∧ FiatShamir_NIZK"
                        }
                    ],
                    "reductions": [],
                    "status": "OPEN",
                    "owner": None,
                },
            ],
        },
    },
]


# Human-readable labels for T4 & T5 nodes (merged into NODE_HUMAN_LABELS in sync_kv.py)
CRYPTO_NODE_HUMAN_LABELS: dict[tuple[str, str], dict[str, str]] = {
    ("t4-pubkey-ecc", "C1"): {
        "title_zh": "欧拉定理与 RSA 模逆元",
        "title_en": "Euler's Theorem & RSA Inverse",
        "formula_zh": "a^{φ(N)} ≡ 1 (mod N) · ed ≡ 1 (mod φ(N))",
        "formula_en": "a^{φ(N)} ≡ 1 (mod N), ed ≡ 1 (mod φ(N))",
    },
    ("t4-pubkey-ecc", "C2"): {
        "title_zh": "中国剩余定理与 RSA-CRT",
        "title_en": "Chinese Remainder Theorem & RSA-CRT",
        "formula_zh": "ℤ/pqℤ ≅ ℤ/pℤ × ℤ/qℤ · 全明文正确性",
        "formula_en": "ℤ/pqℤ ≅ ℤ/pℤ × ℤ/qℤ · All-Message RSA",
    },
    ("t4-pubkey-ecc", "C3"): {
        "title_zh": "Diffie–Hellman 与离散对数",
        "title_en": "Diffie–Hellman & Discrete Log",
        "formula_zh": "g^{ab} = (g^{a})^{b} = (g^{b})^{a} · CDH/DLP",
        "formula_en": "g^{ab} = (g^{a})^{b} = (g^{b})^{a} · CDH/DLP",
    },
    ("t4-pubkey-ecc", "C4"): {
        "title_zh": "椭圆曲线群律与结合律",
        "title_en": "Elliptic Curve Group Law",
        "formula_zh": "E(𝔽_{p}): y^{2} = x^{3} + ax + b 构成阿贝尔群",
        "formula_en": "E(𝔽_{p}): y^{2} = x^{3} + ax + b Abelian Group",
    },
    ("t4-pubkey-ecc", "C5"): {
        "title_zh": "ECDLP 与双线性配对",
        "title_en": "ECDLP & Bilinear Pairings",
        "formula_zh": "Q = [k]P · e(aP, bQ) = e(P, Q)^{ab}",
        "formula_en": "Q = [k]P · e(aP, bQ) = e(P, Q)^{ab}",
    },
    ("t4-pubkey-ecc", "C6"): {
        "title_zh": "现代公钥密码核心定理体系",
        "title_en": "Modern Public-Key Foundations (RSA · DH · ECC)",
        "formula_zh": "RSA 分解 · DH 离散对数 · ECC 群律与配对（Shor 迁移界 → T2）",
        "formula_en": "RSA Factoring · DH DLP · ECC Group Law & Pairings (Shor Boundary → T2)",
    },
    ("t5-sym-zk", "S1"): {
        "title_zh": "有限域逆元与 AES S 盒",
        "title_en": "GF(2^{8}) Inversion & AES S-Box",
        "formula_zh": "𝔽_{2}^{8} 乘法逆元 + 仿射变换 · SPN 可逆性",
        "formula_en": "𝔽_{2}^{8} Inversion + Affine Map · SPN Bijection",
    },
    ("t5-sym-zk", "S2"): {
        "title_zh": "差分/线性分析与宽轨迹界",
        "title_en": "Differential/Linear & Wide Trail",
        "formula_zh": "δ(S) ≤ 4 · 4 轮活跃 S 盒 ≥ 25（联动 T3-B）",
        "formula_en": "δ(S) ≤ 4 · 4-Round Active S-Boxes ≥ 25 (T3-B)",
    },
    ("t5-sym-zk", "S3"): {
        "title_zh": "抗碰撞哈希：MD 与海绵结构",
        "title_en": "Collision-Resistant Hash: MD & Sponge",
        "formula_zh": "压缩函数抗碰撞 ⇒ SHA-256 / SHA-3 归约",
        "formula_en": "Compression CR ⇒ SHA-256 / SHA-3 Reduction",
    },
    ("t5-sym-zk", "S4"): {
        "title_zh": "Schwartz–Zippel 多项式引理",
        "title_en": "Schwartz–Zippel Polynomial Lemma",
        "formula_zh": "Pr[P(r) = 0] ≤ d / |S|（KZG / FRI 核心）",
        "formula_en": "Pr[P(r) = 0] ≤ d / |S| (KZG / FRI Core)",
    },
    ("t5-sym-zk", "S5"): {
        "title_zh": "Sigma 协议与 Fiat–Shamir",
        "title_en": "Sigma Protocols & Fiat–Shamir",
        "formula_zh": "三轮零知识 + 随机预言机 ⇒ NIZK / Schnorr",
        "formula_en": "3-Move HVZK + Hash Oracle ⇒ NIZK / Schnorr",
    },
    ("t5-sym-zk", "S6"): {
        "title_zh": "对称密码、哈希与零知识体系",
        "title_en": "Symmetric, Hash & Zero-Knowledge Foundations",
        "formula_zh": "AES 宽轨迹 · SHA 抗碰撞 · Schwartz–Zippel + Fiat–Shamir",
        "formula_en": "AES Wide Trail · SHA CR · Schwartz–Zippel + Fiat–Shamir",
    },
}


# Verified public Lean 4 / Mathlib4 community prior art for T4 & T5 (verified via GitHub API 2026-12-08)
CRYPTO_PRIOR_ART: dict[str, list[dict[str, Any]]] = {
    "t4-pubkey-ecc": [
        {
            "id": "PA-PK-1",
            "short_name": "Mathlib4 EllipticCurve & ZMod",
            "display_zh": "Mathlib 椭圆曲线与数论",
            "display_en": "Mathlib ECC & Number Theory",
            "title_zh": "Mathlib4 Weierstrass 椭圆曲线群律、欧拉函数与 ZMod 中国剩余定理",
            "title_en": "Mathlib4 Weierstrass Elliptic Curves, Totient & ZMod CRT",
            "repo": "leanprover-community/mathlib4",
            "url": "https://github.com/leanprover-community/mathlib4/blob/master/Mathlib/AlgebraicGeometry/EllipticCurve/Weierstrass.lean",
            "toolchain": "Mathlib4 master",
            "status": "mathlib",
            "status_zh": "Mathlib4 已合入",
            "status_en": "In Mathlib4",
            "stars": 4783,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["C1", "C2", "C4"],
            "reusable_zh": "标准库已内置欧拉函数 φ(n)、中国剩余定理、有限域与仿射/射影 Weierstrass 椭圆曲线群律，可直接作为 C1/C2/C4 底座。",
            "reusable_en": "Upstream Mathlib4 provides Euler's totient, CRT, finite fields, and affine/projective Weierstrass elliptic-curve group laws for C1, C2, and C4.",
            "declarations": [
                "Mathlib/AlgebraicGeometry/EllipticCurve/Weierstrass.lean",
                "Mathlib/AlgebraicGeometry/EllipticCurve/Affine/Point.lean",
                "Mathlib/Data/Nat/Totient.lean",
                "Mathlib/Data/ZMod/Basic.lean",
            ],
            "extra_links": [
                {"label": "EllipticCurve Point", "url": "https://github.com/leanprover-community/mathlib4/blob/master/Mathlib/AlgebraicGeometry/EllipticCurve/Affine/Point.lean"},
                {"label": "Nat.Totient", "url": "https://github.com/leanprover-community/mathlib4/blob/master/Mathlib/Data/Nat/Totient.lean"},
                {"label": "ZMod", "url": "https://github.com/leanprover-community/mathlib4/blob/master/Mathlib/Data/ZMod/Basic.lean"},
            ],
        },
        {
            "id": "PA-PK-2",
            "short_name": "zkcrypto/cryptolib",
            "display_zh": "RSA 与 ElGamal 语义安全",
            "display_en": "RSA & ElGamal Security",
            "title_zh": "Lean 4 密码学基础库（RSA 正确性、ElGamal 与 DDH 归约）",
            "title_en": "Lean 4 Cryptography Library: RSA, ElGamal & DDH",
            "repo": "zkcrypto/cryptolib",
            "url": "https://github.com/zkcrypto/cryptolib",
            "toolchain": "leanprover/lean4:v4.19.0-rc2",
            "status": "verified",
            "status_zh": "社区已证 (RSA/DDH)",
            "status_en": "Proven (RSA/DDH)",
            "stars": 13,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["C1", "C3", "C6"],
            "reusable_zh": "在 Lean 4 中形式化 RSA 加解密正确性、有限循环群上 ElGamal 加密语义安全与判定性 Diffie–Hellman（DDH）假设。",
            "reusable_en": "Formalizes RSA correctness, ElGamal semantic security over finite cyclic groups, and Decisional Diffie–Hellman (DDH) reductions in Lean 4.",
            "declarations": ["RSA correctness", "ElGamal semantic security", "DDH assumption"],
        },
        {
            "id": "PA-PK-3",
            "short_name": "rsa-correctness-lean4",
            "display_zh": "纯 Lean 4 RSA 第一性证明",
            "display_en": "First-Principles RSA in Lean 4",
            "title_zh": "无外部依赖纯 Lean 4 第一性原理 RSA 正确性（196 条机检引理）",
            "title_en": "First-Principles RSA Correctness in Pure Lean 4 (196 Lemmas)",
            "repo": "adventurelands/rsa-correctness-lean4",
            "url": "https://github.com/adventurelands/rsa-correctness-lean4",
            "toolchain": "leanprover/lean4:v4.29.0",
            "status": "verified",
            "status_zh": "社区已证 (196 引理)",
            "status_en": "Proven (196 Lemmas)",
            "stars": 1,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["C1", "C2"],
            "reusable_zh": "从第一性原理出发用 196 条机检引理完整证明欧拉定理、中国剩余定理与全明文 RSA 正确性，可直接对照 C1/C2 拆解结构。",
            "reusable_en": "Self-contained 196-lemma Lean 4 proof of Euler's theorem, CRT, and full-message RSA correctness from first principles.",
            "declarations": ["RSA correctness (196 machine-checked lemmas)"],
        },
        {
            "id": "PA-PK-4",
            "short_name": "EllipticCurves & fast-ecdlp",
            "display_zh": "椭圆曲线与 ECDLP 形式化",
            "display_en": "Elliptic Curves & ECDLP",
            "title_zh": "Michael Stoll 椭圆曲线理论与 ECDLP 算法 Lean 4 形式化",
            "title_en": "Elliptic Curves Theory & Fast ECDLP Formalizations in Lean 4",
            "repo": "MichaelStollBayreuth/EllipticCurves",
            "url": "https://github.com/MichaelStollBayreuth/EllipticCurves",
            "toolchain": "leanprover/lean4:v4.37.0-rc2",
            "status": "active",
            "status_zh": "社区前沿推进",
            "status_en": "Active Research",
            "stars": 2,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["C4", "C5"],
            "reusable_zh": "形式化椭圆曲线基础算术理论（Stoll）及椭圆曲线离散对数快速算法（fast-ecdlp，★6），直接支撑 C4/C5 曲线群与配对方向。",
            "reusable_en": "Formalizes foundational elliptic curve theory (M. Stoll) alongside fast ECDLP analysis (kaarelkaarelson/fast-ecdlp, ★6).",
            "declarations": ["MichaelStollBayreuth/EllipticCurves", "kaarelkaarelson/fast-ecdlp"],
            "extra_links": [
                {"label": "fast-ecdlp (★6)", "url": "https://github.com/kaarelkaarelson/fast-ecdlp"},
            ],
        },
    ],
    "t5-sym-zk": [
        {
            "id": "PA-ZK-1",
            "short_name": "Verified-zkEVM/ArkLib",
            "display_zh": "ArkLib 零知识证明库",
            "display_en": "ArkLib SNARK Library",
            "title_zh": "ArkLib：面向 SNARK / 交互式预言机归约（IOR / FRI / Sumcheck / Fiat–Shamir）的 Lean 4 验证库",
            "title_en": "ArkLib: Formally Verified Arguments of Knowledge (IOR, FRI, Sumcheck, Fiat–Shamir)",
            "repo": "Verified-zkEVM/ArkLib",
            "url": "https://github.com/Verified-zkEVM/ArkLib",
            "toolchain": "leanprover/lean4:v4.36.0",
            "status": "active",
            "status_zh": "社区旗舰库 (★361)",
            "status_en": "Flagship Lib (★361)",
            "stars": 361,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["S4", "S5", "S6"],
            "reusable_zh": "Lean 4 零知识形式化生态旗舰项目，系统建模多项式承诺（FRI/WHIR）、Sumcheck、Schwartz–Zippel 与 Fiat–Shamir / BCS 变换。",
            "reusable_en": "Flagship Lean 4 library for formally verified SNARKs, modeling IORs, Sumcheck, FRI/WHIR polynomial commitments, and Fiat–Shamir / BCS transforms.",
            "declarations": ["ArkLib/OracleReduction", "ArkLib/ProofSystem/Sumcheck", "ArkLib/Data/CodingTheory"],
        },
        {
            "id": "PA-ZK-2",
            "short_name": "Verified-zkEVM/VCVio",
            "display_zh": "VCVio 博弈密码框架",
            "display_en": "VCVio Game-Based Crypto",
            "title_zh": "VCVio：基于代数效应与预言机的 Lean 4 博弈式密码安全证明框架",
            "title_en": "VCVio: Oracle-Effect Framework for Machine-Checked Cryptographic Proofs",
            "repo": "Verified-zkEVM/VCVio",
            "url": "https://github.com/Verified-zkEVM/VCVio",
            "toolchain": "leanprover/lean4:v4.36.0",
            "status": "active",
            "status_zh": "社区核心框架 (★188)",
            "status_en": "Core Framework (★188)",
            "stars": 188,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["S3", "S5", "S6"],
            "reusable_zh": "提供概率敌手、随机预言机（ROM）与 Game-Hopping 证明范式，是形式化抗碰撞哈希、Fiat–Shamir 与零知识模拟器的基础设施。",
            "reusable_en": "Provides probabilistic adversaries, random oracle models (ROM), and game-hopping machinery for collision-resistant hashes, Fiat–Shamir, and ZK simulators.",
            "declarations": ["VCVio/OracleComp", "VCVio/CryptoFoundations"],
        },
        {
            "id": "PA-ZK-3",
            "short_name": "reilabs/proven-zk",
            "display_zh": "Proven-ZK 电路验证库",
            "display_en": "Proven-ZK Circuit Verifier",
            "title_zh": "Proven-ZK：面向零知识电路、有限域门与约束健全性的 Lean 4 验证库",
            "title_en": "Proven-ZK: Lean 4 Library for Zero-Knowledge Circuit & Constraint Verification",
            "repo": "reilabs/proven-zk",
            "url": "https://github.com/reilabs/proven-zk",
            "toolchain": "leanprover/lean4:v4.29.1",
            "status": "verified",
            "status_zh": "社区已证 (★52)",
            "status_en": "Verified Lib (★52)",
            "stars": 52,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["S3", "S4", "S5"],
            "reusable_zh": "支持 Poseidon 哈希、Merkle 树成员证明与算术电路约束等价性机检，直接打通抽象密码学定理与真实 ZK 工程实现。",
            "reusable_en": "Verifies Poseidon hashing, Merkle membership circuits, and arithmetic constraint soundness—bridging abstract ZK math and deployed circuits.",
            "declarations": ["ProvenZK/Gates", "ProvenZK/Hash", "ProvenZK/Merkle"],
        },
        {
            "id": "PA-ZK-4",
            "short_name": "lean-crypto & Mathlib FiniteField",
            "display_zh": "有限域与哈希/签名核验",
            "display_en": "Finite Fields & SHA-256",
            "title_zh": "Mathlib4 有限域/多项式根界与 Lean 4 SHA-256 / 密码原语实践",
            "title_en": "Mathlib4 FiniteField / Polynomial Roots & Lean 4 Cryptographic Routines",
            "repo": "joehendrix/lean-crypto",
            "url": "https://github.com/joehendrix/lean-crypto",
            "toolchain": "Lean 4 + Mathlib4",
            "status": "toolkit",
            "status_zh": "可复用原语库 (★54)",
            "status_en": "Reusable Primitives (★54)",
            "stars": 54,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["S1", "S3", "S4"],
            "reusable_zh": "结合 Mathlib4 有限域 𝔽_{2}^{n} 与多项式根数定理，以及 lean-crypto / lean-x509 的 SHA-256 与证书核验范式，直接辅助 S1/S3/S4。",
            "reusable_en": "Combines Mathlib4 FiniteField and polynomial-root bounds with lean-crypto / lean-x509 SHA-256 verification routines for S1, S3, and S4.",
            "declarations": [
                "Mathlib/FieldTheory/Finite/Basic.lean",
                "Mathlib/Algebra/Polynomial/Roots.lean",
                "keithadler/lean-x509 (SHA-256 & RSA)",
            ],
            "extra_links": [
                {"label": "Mathlib FiniteField", "url": "https://github.com/leanprover-community/mathlib4/blob/master/Mathlib/FieldTheory/Finite/Basic.lean"},
                {"label": "Mathlib Poly Roots", "url": "https://github.com/leanprover-community/mathlib4/blob/master/Mathlib/Algebra/Polynomial/Roots.lean"},
                {"label": "lean-x509", "url": "https://github.com/keithadler/lean-x509"},
            ],
        },
    ],
}
