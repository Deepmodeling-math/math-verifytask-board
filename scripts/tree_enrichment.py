#!/usr/bin/env python3
"""Deep theorem-tree decomposition, open-conjecture root naming, and bilingual
context / verified SciencePedia metadata for math.verifytask.cn (all 7 tracks).

Design invariants:
1. Every track root (main_theorem) is a concrete, specific, unformalized or
   world-open mathematical theorem/conjecture — never a generic field/system name.
2. Every track forms a genuine 5-tier (depth = 5) hierarchical dependency tree
   (10-12 nodes per track) preserving 100% of live GitHub/Playground milestones.
3. No unverified node is ever placed as a prerequisite beneath an already-verified
   repo milestone (M0 / M4), keeping status propagation mathematically sound.
4. Every SciencePedia URL is strictly reused from verified live Bohrium entries.
"""
from __future__ import annotations

from typing import Any

from knowledge_base import sp

# Verified Bohrium SciencePedia URLs (verbatim from knowledge_base.py)
SP_COMBINATORICS = sp("组合数学", "Combinatorics", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/combinatorics", exact=False)
SP_GRAPH_EIG = sp("图特征值与谱界", "Eigenvalues of a Graph", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/eigenvalues_of_a_graph", exact=False)
SP_NUM_BASICS = sp("数论基础", "Number Theory Basics", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/number_theory_basics", exact=False)
SP_NUM_GRAD = sp("解析数论与筛法", "Graduate Number Theory", "https://www.bohrium.com/en/sciencepedia/field/feynman/number_theory_graduate", exact=False)
SP_CHEN = sp("陈景润定理 (1+2)", "Chen's Theorem", "https://www.bohrium.com/sciencepedia/feynman/keyword/chen_jingrun_s_theorem", exact=True)
SP_CIRCLE = sp("圆法", "Circle Method", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/circle_method", exact=True)
SP_SINGULAR = sp("奇异级数", "Singular Series", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/singular_series", exact=True)
SP_RH = sp("黎曼猜想与素数分布", "Riemann Hypothesis", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/riemann_hypothesis", exact=False)
SP_LATTICE = sp("格理论", "Lattice Theory", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/lattice_theory", exact=False)
SP_LWE = sp("带误差学习 (LWE)", "Learning With Errors (LWE)", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/learning_with_errors_(lwe)", exact=True)
SP_PQC = sp("抗量子密码算法", "Quantum-Resistant Algorithms", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/quantum_resistant_algorithms", exact=True)
SP_CONVEX = sp("凸集与几何界", "Properties of Convex Sets", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/properties_of_convex_sets", exact=False)
SP_CRYPTO = sp("密码学总览", "Cryptography", "https://www.bohrium.com/sciencepedia/feynman/keyword/cryptography", exact=False)
SP_POVM = sp("POVM 广义量子测量", "Positive Operator-Valued Measure", "https://www.bohrium.com/sciencepedia/feynman/keyword/positive_operator_valued_measure", exact=True)
SP_PROJ_POVM = sp("投影测量与 POVM", "Projective & POVM Measurements", "https://www.bohrium.com/sciencepedia/feynman/quantum_information_quantum_computation-projective_measurements_and_POVM_measurements", exact=True)
SP_GEN_POVM = sp("广义量子测量与 POVM", "Generalized Measurements & POVMs", "https://www.bohrium.com/sciencepedia/feynman/quantum_mechanics_undergraduate-generalized_measurements_and_POVMs", exact=True)
SP_FINITE_FIELD = sp("有限域 𝔽_{q}", "Finite Field", "https://www.bohrium.com/sciencepedia/feynman/keyword/finite_field", exact=True)
SP_ORTHO = sp("正交展开与谱分析", "Orthogonal Expansion", "https://www.bohrium.com/sciencepedia/feynman/keyword/orthogonal_expansion", exact=False)
SP_PRF = sp("伪随机函数与分组密码", "Pseudorandom Functions", "https://www.bohrium.com/sciencepedia/feynman/keyword/pseudorandom_functions", exact=True)
SP_EULER = sp("欧拉定理", "Euler's Theorem", "https://www.bohrium.com/sciencepedia/feynman/keyword/euler_s_theorem", exact=True)
SP_TOTIENT = sp("欧拉函数 φ(n)", "Euler's Totient φ(n)", "https://www.bohrium.com/sciencepedia/feynman/keyword/%CF%86(n)", exact=True)
SP_EXT_GCD = sp("扩展欧几里得算法", "Extended Euclidean Algorithm", "https://www.bohrium.com/sciencepedia/feynman/keyword/extended_euclidean_algorithm", exact=True)
SP_MOD_DIV = sp("模运算与 CRT 分治", "Modular Division", "https://www.bohrium.com/sciencepedia/feynman/keyword/modular_division", exact=True)
SP_RSA = sp("RSA 公钥算法", "RSA Algorithm", "https://www.bohrium.com/sciencepedia/feynman/keyword/rsa_algorithm", exact=True)
SP_FACTOR = sp("大整数分解难题", "Factoring Problem", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/factoring_problem", exact=True)
SP_DH = sp("Diffie–Hellman 密钥交换", "Diffie–Hellman", "https://www.bohrium.com/sciencepedia/feynman/keyword/diffie_hellman", exact=True)
SP_DLP = sp("离散对数问题 (DLP)", "Discrete Logarithm Problem", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/discrete_logarithm_problem", exact=True)
SP_CYCLIC = sp("密码学中的循环群", "Cyclic Groups in Cryptography", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/cyclic_groups_in_cryptography", exact=True)
SP_ECC = sp("椭圆曲线", "Elliptic Curves", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/elliptic_curves", exact=True)
SP_ECC_LAW = sp("椭圆曲线群律", "Group Law on Elliptic Curves", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/group_law_on_elliptic_curves", exact=True)
SP_ECDLP = sp("椭圆曲线离散对数 (ECDLP)", "ECDLP", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/elliptic_curve_discrete_logarithm_problem", exact=True)
SP_NT_CRYPTO = sp("数论密码学", "Number Theory Cryptography", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/number_theory_cryptography", exact=True)
SP_DIGSIG = sp("数字签名", "Digital Signatures", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/digital_signatures", exact=True)
SP_COMMIT = sp("密码学承诺与哈希", "Commitment Scheme", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/commitment_scheme", exact=True)
SP_HASH_COLL = sp("哈希冲突与分析", "Hash Collisions", "https://www.bohrium.com/sciencepedia/feynman/data_structures_and_algorithms_undergraduate-hash_collisions_and_load_factor", exact=False)
SP_PROOF_SYS = sp("证明系统：完备性与可靠性", "Proof System", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/proof_system", exact=True)
SP_ZKP = sp("零知识证明 (ZKP)", "Zero-Knowledge Proofs", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/zero_knowledge_proofs", exact=True)
SP_INTERACTIVE = sp("交互式证明系统", "Interactive Proof Systems", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/interactive_proof_systems", exact=True)
SP_PROTOCOLS = sp("密码学协议", "Cryptographic Protocols", "https://www.bohrium.com/en/sciencepedia/feynman/keyword/cryptographic_protocols", exact=True)


# ---------------------------------------------------------------------------
# Track-level Overrides (concrete open/unformalized theorem root framing)
# ---------------------------------------------------------------------------
TRACK_META_OVERRIDES: dict[str, dict[str, str]] = {
    "t2-crypto": {
        "title_en": "Regev / Module-LWE Worst-to-Average-Case Reduction & ML-KEM Security",
        "title_zh": "Regev / Module-LWE 紧致格规约与 SIS 短向量定理",
        "subtitle_en": "Open Tight-Factor SIVP → LWE/SIS Frontier · 5-Tier Formal Lemma Tree",
        "subtitle_zh": "SIVP → LWE / SIS 紧致规约未证前沿与 5 层形式化引理树",
    },
    "t4-pubkey-ecc": {
        "short_name": "RSA · BLS",
        "title_en": "Boneh–Venkatesan RSA Conjecture & Tight BLS Pairing Unforgeability",
        "title_zh": "Boneh–Venkatesan 分解等价猜想与 BLS 配对不可伪造定理",
        "subtitle_en": "Open RSA-to-Factoring Equivalence & ECC Pairing Tight Reduction · 5-Tier Tree",
        "subtitle_zh": "RSA–分解等价开放猜想与椭圆曲线 BLS 配对紧致归约 · 5 层形式化引理树",
    },
    "t5-sym-zk": {
        "short_name": "FRI · STARK",
        "title_en": "FRI Capacity Proximity Gap Conjecture & STARK Soundness Theorem",
        "title_zh": "FRI / RS 容量界邻近间隙猜想与 STARK 健全性定理",
        "subtitle_en": "Open 1−√ρ to 1−ρ Reed–Solomon Proximity Gap · AES Wide-Trail & Fiat–Shamir 5-Tier Tree",
        "subtitle_zh": "Reed–Solomon 容量界 (1−ρ) 开放猜想、AES 宽轨迹与 Fiat–Shamir 5 层引理树",
    },
}

TRACK_CONTEXT_OVERRIDES: dict[str, dict[str, Any]] = {
    "t4-pubkey-ecc": {
        "domain_zh": "现代公钥密码 · 分解等价猜想与配对归约",
        "domain_en": "Public-Key Crypto · Factoring Equivalence & Pairing Reductions",
        "background_zh": "1998 年 Boneh–Venkatesan 提出代数归约障碍：破译低指数 RSA 是否严格等价于分解大整数 N = pq 至今仍是公开难题；而在椭圆曲线双线性配对侧，BLS 聚合签名在 co-CDH 假设下的紧致 EUF-CMA 不可伪造性亦尚未完成全链 Lean 4 形式化。",
        "background_en": "Boneh–Venkatesan (1998) left open whether breaking low-exponent RSA is strictly equivalent to factoring N = pq, while tight EUF-CMA unforgeability for BLS pairing signatures under co-CDH awaits full Lean 4 formalization.",
        "value_zh": "直接关系全球 HTTPS/TLS、硬件安全模块（HSM）与以太坊共识层 BLS 聚合签名的可证明安全边界，并精确刻画量子 Shor 算法迁移至 T2 格密码的接口。",
        "value_en": "Directly governs provable security for global HTTPS/TLS, HSMs, and Ethereum BLS aggregate signatures, while demarcating the exact quantum migration boundary to T2 lattices.",
        "sciencepedia": [SP_RSA, SP_FACTOR, SP_ECDLP, SP_NT_CRYPTO],
    },
    "t5-sym-zk": {
        "domain_zh": "对称密码 · 哈希承诺 · STARK 零知识证明",
        "domain_en": "Symmetric Ciphers · Hashing · STARK Zero-Knowledge Proofs",
        "background_zh": "Ben-Sasson 等（2020）提出 Reed–Solomon 码邻近间隙猜想：FRI 协议的相关一致性在已证 Johnson 界 1 − √ρ 之上能否一路推进至列表译码容量界 1 − ρ 仍是零知识领域核心开放猜想；其完整健全性依赖有限域编码、AES/Poseidon 宽轨迹抗代数攻击、海绵哈希与 Fiat–Shamir 编译。",
        "background_en": "The Reed–Solomon Proximity Gap Conjecture asks whether correlated agreement for FRI extends beyond the proved Johnson bound 1 − √ρ all the way to list-decoding capacity 1 − ρ—a flagship open problem governing modern STARK soundness alongside Wide-Trail ciphers, sponge hashes, and Fiat–Shamir.",
        "value_zh": "若容量界邻近间隙获证，可将 ZK-STARK / Rollup 与可验证 AI 推理的证明体积和验证延迟直接减半，无需更换底层协议即可提升真实安全比特数。",
        "value_en": "Proving the capacity-bound proximity gap directly halves proof overhead and boosts concrete security bits across ZK-STARKs, Rollups, and verifiable AI inference.",
        "sciencepedia": [SP_ZKP, SP_PROOF_SYS, SP_COMMIT, SP_PRF],
    },
}


# ---------------------------------------------------------------------------
# Node Open-Frontier Status Tags
# "open_conjecture": unsolved mathematical / cryptographic conjecture or frontier problem
# "unformalized_theorem": proved on paper (or conditional) but not yet 0-sorry formalized
# "milestone": standard supporting lemma / calibration node
# ---------------------------------------------------------------------------
NODE_OPEN_STATUS: dict[tuple[str, str], str] = {
    # T0
    ("t0-ekr", "M5"): "unformalized_theorem",
    ("t0-ekr", "M3"): "unformalized_theorem",
    ("t0-ekr", "M3b"): "unformalized_theorem",
    # T1
    ("t1-goldbach", "M5"): "open_conjecture",
    ("t1-goldbach", "G5a"): "open_conjecture",
    ("t1-goldbach", "G4b"): "open_conjecture",
    ("t1-goldbach", "M4"): "unformalized_theorem",
    ("t1-goldbach", "G4a"): "unformalized_theorem",
    ("t1-goldbach", "G3b"): "unformalized_theorem",
    # T2
    ("t2-crypto", "M6"): "open_conjecture",
    ("t2-crypto", "L5a"): "unformalized_theorem",
    ("t2-crypto", "M5"): "unformalized_theorem",
    ("t2-crypto", "L4a"): "unformalized_theorem",
    # T3-A
    ("t3-qinfo-zauner", "M4"): "open_conjecture",
    ("t3-qinfo-zauner", "Z4a"): "open_conjecture",
    ("t3-qinfo-zauner", "M3"): "unformalized_theorem",
    ("t3-qinfo-zauner", "M2"): "unformalized_theorem",
    # T3-B
    ("t3-apn-walsh", "T4"): "open_conjecture",
    ("t3-apn-walsh", "A4a"): "open_conjecture",
    ("t3-apn-walsh", "T3"): "unformalized_theorem",
    # T4
    ("t4-pubkey-ecc", "C6"): "open_conjecture",
    ("t4-pubkey-ecc", "C2b"): "open_conjecture",
    ("t4-pubkey-ecc", "C5"): "unformalized_theorem",
    ("t4-pubkey-ecc", "C5a"): "unformalized_theorem",
    # T5
    ("t5-sym-zk", "S6"): "open_conjecture",
    ("t5-sym-zk", "S4b"): "open_conjecture",
    ("t5-sym-zk", "S5"): "unformalized_theorem",
    ("t5-sym-zk", "S2"): "unformalized_theorem",
}


# ---------------------------------------------------------------------------
# Deep Tree Augmentation Specification (applied cleanly inside sync_kv.py)
# - extra_milestones: added to roadmap milestones for graph depth (flagged
#   `blueprint_decomp: True` so scored repo milestone_counts remain exact)
# - dep_overrides: refined hierarchical `depends_on` edges (guaranteed DAG,
#   never placing unverified prerequisites below verified repo nodes)
# - main_override: optional node ID promoted to main_theorem root
# ---------------------------------------------------------------------------
DEEP_TREE_AUGMENTS: dict[str, dict[str, Any]] = {
    "t0-ekr": {
        "main_override": "M5",
        "dep_overrides": {
            "M0": [],
            "M4": [],
            "M1": ["M0"],
            "M2a": ["M0"],
            "M2": ["M1", "M2a"],
            "M3a": ["M1", "M2a"],
            "M4b": ["M4"],
            "M3": ["M2", "M3a", "M4b"],
            "M3b": ["M2", "M4b"],
            "M5": ["M3", "M3b"],
        },
        "extra_milestones": [
            {
                "id": "M2a",
                "title": "Johnson Association Scheme Orthogonal Decomposition",
                "file": "T0EKR/Sublemmas/JohnsonScheme.lean",
                "depends_on": ["M0"],
                "declarations": ["T0EKR.Sublemmas.johnson_eigenspace_decomp"],
                "bindings": [{"target_prop": "Orthogonal decomposition of L²(C(n,k)) into Johnson spherical harmonics V₀ ⊕ ⋯ ⊕ V_k"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "M3a",
                "title": "Weighted Pseudo-Adjacency Quadratic Form Bound",
                "file": "T0EKR/Sublemmas/SpectralQuadratic.lean",
                "depends_on": ["M1", "M2a"],
                "declarations": ["T0EKR.Sublemmas.pseudo_adjacency_quadratic_bound"],
                "bindings": [{"target_prop": "⟨1_F, A_w 1_F⟩ ≤ λ_max(A_w) ‖P_⊥ 1_F‖² + c_0 |F|²"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "M4b",
                "title": "Explicit Dimension Threshold n ≥ n₀(k, d) Tightening",
                "file": "T0EKR/Sublemmas/ExplicitThreshold.lean",
                "depends_on": ["M4"],
                "declarations": ["T0EKR.Sublemmas.explicit_threshold_monotonicity"],
                "bindings": [{"target_prop": "∀ n ≥ n₀(k, d), C(n-d-1, k-d-1) / C(n-k, k-d) satisfies strict spectral margin"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "M3b",
                "title": "Hilton–Milner Non-Star Stability Reduction",
                "file": "T0EKR/Sublemmas/HiltonMilnerStability.lean",
                "depends_on": ["M2", "M4b"],
                "declarations": ["T0EKR.Sublemmas.non_star_hilton_milner_gap"],
                "bindings": [{"target_prop": "Non-trivial intersecting family F ⇒ δ_d(F) strictly below star extremal bound"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
        ],
    },
    "t1-goldbach": {
        "main_override": "M5",
        "dep_overrides": {
            "M0": [],
            "G2a": [],
            "M1": ["M0"],
            "M2": ["M0"],
            "M3": ["M0"],
            "G3a": ["G2a"],
            "G4a": ["M1", "G3a"],
            "G4b": ["G3a"],
            "G3b": ["M1", "G2a", "M2", "M3"],
            "M4": ["G4a", "G4b"],
            "G5a": ["G3b", "G4b"],
            "M5": ["M4", "G5a"],
        },
        "extra_milestones": [
            {
                "id": "G2a",
                "title": "Chebyshev Bounds & Dirichlet Character Orthogonality",
                "file": "T1Goldbach/Sublemmas/ChebyshevDirichlet.lean",
                "depends_on": [],
                "declarations": ["T1Goldbach.Sublemmas.chebyshev_psi_and_dirichlet_ortho"],
                "bindings": [{"target_prop": "c₁ x ≤ ψ(x) ≤ c₂ x ∧ ∑_{χ mod q} χ(a) χ̄(b) = φ(q) δ_{a≡b}"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "G3a",
                "title": "Selberg Upper/Lower Sieve & Large Sieve Inequality",
                "file": "T1Goldbach/Sublemmas/SelbergLargeSieve.lean",
                "depends_on": ["G2a"],
                "declarations": ["T1Goldbach.Sublemmas.selberg_and_large_sieve_bound"],
                "bindings": [{"target_prop": "∑_{q≤Q} ∑*_{a mod q} |S(a/q)|² ≤ (N + Q²) ∑ |a_n|² ∧ Buchstab recursion"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "G3b",
                "title": "Hardy–Littlewood Major/Minor Arcs & Singular Series",
                "file": "T1Goldbach/Sublemmas/CircleMethodArcs.lean",
                "depends_on": ["M1", "G2a"],
                "declarations": ["T1Goldbach.Sublemmas.circle_method_singular_series_pos"],
                "bindings": [{"target_prop": "r₂(2n) = ∫_ℳ S(α)² e(-2nα) dα + ∫_𝔪 S(α)² e(-2nα) dα ∧ 𝔖(2n) ≥ 2 C₂"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "G4a",
                "title": "Chen's Switching Principle & Weighted Linear Sieve",
                "file": "T1Goldbach/Sublemmas/ChenSwitchingSieve.lean",
                "depends_on": ["M1", "G3a"],
                "declarations": ["T1Goldbach.Sublemmas.chen_weighted_sieve_switching"],
                "bindings": [{"target_prop": "S(A, P, z₁) - ½ ∑ S(A_p, P, z₂) - ½ ∑ S(B, P, z₃) > 0 for 2n ≥ N₀"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "G4b",
                "title": "Bombieri–Vinogradov Mean Value & Elliott–Halberstam Frontier",
                "file": "T1Goldbach/Sublemmas/BombieriVinogradovEH.lean",
                "depends_on": ["G3a"],
                "declarations": ["T1Goldbach.Sublemmas.bombieri_vinogradov_level_half_and_eh_open"],
                "bindings": [{"target_prop": "∑_{q ≤ x^{θ-ε}} max_{(a,q)=1} |ψ(x;q,a) - x/φ(q)| ≪ x/(log x)^A (θ=1/2 proved; θ→1 OPEN)"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "G5a",
                "title": "Binary Goldbach Exceptional Set Vanishing & Parity Barrier",
                "file": "T1Goldbach/Sublemmas/ExceptionalSetParity.lean",
                "depends_on": ["G3b", "G4b", "M2", "M3"],
                "declarations": ["T1Goldbach.Sublemmas.exceptional_set_zero_open_frontier"],
                "bindings": [{"target_prop": "E(X) = #{2n ≤ X : r₂(2n) = 0} = 0 (improving E(X) ≪ X^{0.345}; OPEN)"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
        ],
    },
    "t2-crypto": {
        "main_override": "M6",
        "dep_overrides": {
            "M0": [],
            "M1": ["M0"],
            "M2": ["M0"],
            "L2a": ["M0"],
            "L3a": ["M0"],
            "M3": ["M1", "L2a"],
            "L4a": ["L2a", "M2"],
            "M4": ["L3a", "M0"],
            "M5": ["M2", "M3"],
            "L5a": ["L4a", "M4"],
            "M6": ["M5", "L5a"],
        },
        "extra_milestones": [
            {
                "id": "L2a",
                "title": "Minkowski Convex Body & First Minimum λ₁(Λ) Bound",
                "file": "T2Crypto/Sublemmas/MinkowskiFirstMin.lean",
                "depends_on": ["M0"],
                "declarations": ["T2Crypto.Sublemmas.minkowski_first_minimum_bound"],
                "bindings": [{"target_prop": "λ₁(Λ) ≤ √n · det(Λ)^{1/n} via Minkowski convex body theorem"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "L3a",
                "title": "Cyclotomic Ring R_q = ℤ_q[X]/(X^n+1) & Module-LWE Structure",
                "file": "T2Crypto/Sublemmas/CyclotomicModuleLWE.lean",
                "depends_on": ["M0"],
                "declarations": ["T2Crypto.Sublemmas.cyclotomic_ring_ntt_module_lwe"],
                "bindings": [{"target_prop": "Canonical embedding of R_q = ℤ_q[X]/(X^n+1) & Module-LWE decryption margin"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "L4a",
                "title": "Discrete Gaussian Smoothing Parameter η_ε(Λ) & Dual Poisson Sum",
                "file": "T2Crypto/Sublemmas/DiscreteGaussianSmoothing.lean",
                "depends_on": ["L2a", "M2"],
                "declarations": ["T2Crypto.Sublemmas.discrete_gaussian_smoothing_bound"],
                "bindings": [{"target_prop": "s ≥ η_ε(Λ) ⇒ Δ(D_{Λ,s} mod P(Λ), U) ≤ ε/2 via dual lattice Λ*"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "L5a",
                "title": "Regev Quantum Sampling & GapSVP / SIVP → LWE Reduction",
                "file": "T2Crypto/Sublemmas/RegevWorstToAverage.lean",
                "depends_on": ["L4a", "M4"],
                "declarations": ["T2Crypto.Sublemmas.regev_sivp_to_lwe_reduction"],
                "bindings": [{"target_prop": "Poly-time LWE oracle ⇒ Quantum poly-time SIVP_{Õ(n/α)} solver (unformalized)"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "M6",
                "title": "Tight Classical Module-LWE Worst-to-Average Reduction & ML-KEM IND-CCA Theorem",
                "file": "T2Crypto/MainRegevModuleLWE.lean",
                "depends_on": ["M5", "L5a"],
                "declarations": ["T2Crypto.tight_module_lwe_reduction_and_mlkem_cca_security"],
                "is_main": True,
                "bindings": [{"target_prop": "Classical poly-time Module-SIVP_{γ} → Module-LWE (tight γ = Õ(√n) OPEN) ∧ ML-KEM IND-CCA2"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
        ],
    },
    "t3-qinfo-zauner": {
        "main_override": "M4",
        "dep_overrides": {
            "Z1a": [],
            "M1": ["Z1a"],
            "Z2a": ["Z1a"],
            "Z1b": ["Z1a"],
            "M2": ["M1", "Z1b"],
            "Z2b": ["Z1b"],
            "Z3a": ["Z2a", "M1"],
            "M3": ["M2", "Z2b"],
            "Z4a": ["Z3a", "M2"],
            "M4": ["M3", "Z4a"],
        },
        "extra_milestones": [
            {
                "id": "Z1a",
                "title": "Hilbert Space ℂ^d Unit Sphere & POVM Resolution of Identity",
                "file": "T3Zauner/Sublemmas/HilbertPOVM.lean",
                "depends_on": [],
                "declarations": ["T3Zauner.Sublemmas.povm_completeness_and_rank_one"],
                "bindings": [{"target_prop": "∑_{k=1}^{d²} (1/d) |ψ_k⟩⟨ψ_k| = I_d ∧ ‖ψ_k‖ = 1"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "Z1b",
                "title": "Rank-One Hermitian Projectors & Equiangular Tight Frame Gram Matrix",
                "file": "T3Zauner/Sublemmas/EquiangularFrame.lean",
                "depends_on": ["Z1a"],
                "declarations": ["T3Zauner.Sublemmas.equiangular_tight_frame_gram"],
                "bindings": [{"target_prop": "Tr(Π_i Π_j) = (d δ_{ij} + 1)/(d + 1) ⇔ maximal equiangular lines in ℂ^d"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "Z2a",
                "title": "Weyl–Heisenberg Displacement Operators & Clifford Group SL(2, ℤ_d)",
                "file": "T3Zauner/Sublemmas/WeylHeisenbergClifford.lean",
                "depends_on": ["Z1a"],
                "declarations": ["T3Zauner.Sublemmas.wh_group_and_clifford_normalizer"],
                "bindings": [{"target_prop": "D_{p,q} = τ^{pq} X^p Z^q projective representation & Clifford covariance"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "Z2b",
                "title": "Welch Frame Potential Lower Bound & Complex Projective 2-Design",
                "file": "T3Zauner/Sublemmas/WelchFramePotential.lean",
                "depends_on": ["Z1b"],
                "declarations": ["T3Zauner.Sublemmas.welch_frame_potential_2design"],
                "bindings": [{"target_prop": "∑_{i,j} |⟨ψ_i|ψ_j⟩|^4 ≥ 2d³/(d+1), equality iff SIC-POVM 2-design"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "Z3a",
                "title": "Zauner Order-3 Clifford Symmetry Subspace Reduction",
                "file": "T3Zauner/Sublemmas/ZaunerOrder3Symmetry.lean",
                "depends_on": ["Z2a", "M1"],
                "declarations": ["T3Zauner.Sublemmas.zauner_order3_eigenspace_reduction"],
                "bindings": [{"target_prop": "F_Z = (0 -1; 1 -1) ∈ SL(2,ℤ_d), U_{F_Z} |ψ⟩ = e^{iφ} |ψ⟩ reduces search space to ≈ d/3"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "Z4a",
                "title": "Real Quadratic Stark Units & Ray Class Field Conjecture (Hilbert 12th)",
                "file": "T3Zauner/Sublemmas/StarkUnitsRayClass.lean",
                "depends_on": ["Z3a", "M2"],
                "declarations": ["T3Zauner.Sublemmas.stark_units_ray_class_sic_open"],
                "bindings": [{"target_prop": "SIC overlaps generate ray class fields over ℚ(√((d+1)(d-3))) via Stark units (OPEN)"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
        ],
    },
    "t3-apn-walsh": {
        "main_override": "T4",
        "dep_overrides": {
            "A1a": [],
            "T1": ["A1a"],
            "A2a": ["A1a"],
            "A2b": ["A1a"],
            "T2": ["T1", "A2a"],
            "A3a": ["T1", "A2a"],
            "A3b": ["A2b"],
            "T3": ["T2", "A3a"],
            "A4a": ["A3a", "A3b"],
            "T4": ["T3", "A4a"],
        },
        "extra_milestones": [
            {
                "id": "A1a",
                "title": "Vectorial Boolean Functions over 𝔽₂ⁿ & Algebraic Degree 2 ANF",
                "file": "/app/spec.json#anf_quadratic_def",
                "depends_on": [],
                "declarations": ["ANF(F) algebraic degree = 2 over 𝔽₂ⁿ"],
                "bindings": [{"target_prop": "F : 𝔽₂ⁿ → 𝔽₂ⁿ quadratic ⇔ D_a D_b D_c F = 0 for all a,b,c"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "A2a",
                "title": "Differential Uniformity δ(F) = 2 & Exact Integer FWHT",
                "file": "/app/exact_algebra.py#fwht_and_diff_uniformity",
                "depends_on": ["A1a"],
                "declarations": ["diffUniformity(F) = 2 ∧ exact_fwht_int(F)"],
                "bindings": [{"target_prop": "∀ a ≠ 0, b, #{x : F(x⊕a)⊕F(x) = b} ≤ 2 ∧ zero-float FWHT spectrum"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "A2b",
                "title": "Parseval Energy Identity & Fourth-Moment APN Characterization",
                "file": "/app/exact_algebra.py#parseval_fourth_moment",
                "depends_on": ["A1a"],
                "declarations": ["parseval_and_fourth_moment_apn"],
                "bindings": [{"target_prop": "∑ W_F(a,b)² = 2^{2n} ∧ APN ⇔ ∑_{b≠0,a} W_F(a,b)⁴ = 2^{3n+1}(2ⁿ - 1)"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "A3a",
                "title": "CCZ-Equivalence Invariants & Bilinear Derivative Kernel Rank",
                "file": "/app/spec.json#ccz_invariants",
                "depends_on": ["T1", "A2a"],
                "declarations": ["ccz_preserves_walsh_multiset_and_apn"],
                "bindings": [{"target_prop": "CCZ-equivalent quadratic APN functions share extended Walsh spectrum & Γ-rank"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "A3b",
                "title": "Three-Valued Plateaued Spectrum & Bent-Component Counting Identity",
                "file": "/app/spec.json#plateaued_component_count",
                "depends_on": ["A2b"],
                "declarations": ["n8_walsh_amplitude_parametrization"],
                "bindings": [{"target_prop": "For n = 8 quadratic APN: amplitude counts [0^{238-4i}, 2^{5i}, 4^{17-i}]"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "A4a",
                "title": "Beierle–Kölsch Linearity Upper Bound & Low-i Obstruction Analysis",
                "file": "/app/spec.json#beierle_kolsch_frontier",
                "depends_on": ["A3a", "A3b"],
                "declarations": ["beierle_kolsch_linearity_and_low_i_open"],
                "bindings": [{"target_prop": "L(F) ≤ 2ⁿ - √(2ⁿ)/4 - 2 ∧ existence of i ∈ {1..12} for n = 8 (OPEN)"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
        ],
    },
    "t4-pubkey-ecc": {
        "main_override": "C6",
        "dep_overrides": {
            "C0": [],
            "C4a": [],
            "C1": ["C0"],
            "C3a": ["C0"],
            "C4": ["C4a"],
            "C2": ["C1"],
            "C3": ["C1", "C3a"],
            "C5a": ["C4"],
            "C2b": ["C2", "C3"],
            "C5": ["C3", "C5a"],
            "C6": ["C2b", "C5"],
        },
        "extra_milestones": [
            {
                "id": "C0",
                "title": "Extended Euclidean Bézout Identity & Modular Ring ℤ/Nℤ",
                "file": "CryptoBlueprint/PublicKey/BezoutZMod.lean",
                "depends_on": [],
                "declarations": ["CryptoBlueprint.PublicKey.bezout_and_zmod_units"],
                "bindings": [{"target_prop": "∀ a b, ∃ x y, gcd a b = a*x + b*y ∧ (ZMod N)ˣ ≃ {a < N | Coprime a N}"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "C4a",
                "title": "Elliptic Curve Discriminant Non-Singularity & Projective Closure",
                "file": "CryptoBlueprint/ECC/ProjectiveNonsingular.lean",
                "depends_on": [],
                "declarations": ["CryptoBlueprint.ECC.weierstrass_discriminant_nonzero"],
                "bindings": [{"target_prop": "Δ = -16(4a³ + 27b²) ≠ 0 in 𝔽_p ⇒ smooth projective cubic with unique point 𝒪"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "C3a",
                "title": "Prime-Order Cyclic Subgroups & Pohlig–Hellman Reduction",
                "file": "CryptoBlueprint/PublicKey/PohligHellman.lean",
                "depends_on": ["C0"],
                "declarations": ["CryptoBlueprint.PublicKey.pohlig_hellman_subgroup_reduction"],
                "bindings": [{"target_prop": "DLP in cyclic group of order ∏ p_i^{e_i} reduces to prime-power subgroups"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "C5a",
                "title": "Hasse's Point-Count Bound & MOV Pairing Embedding Degree",
                "file": "CryptoBlueprint/ECC/HasseMOV.lean",
                "depends_on": ["C4"],
                "declarations": ["CryptoBlueprint.ECC.hasse_bound_and_mov_embedding"],
                "bindings": [{"target_prop": "|#E(𝔽_p) - (p+1)| ≤ 2√p ∧ MOV reduces ECDLP to 𝔽_{p^k}ˣ DLP"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "C2b",
                "title": "Boneh–Venkatesan Low-Exponent RSA–Factoring Equivalence Barrier",
                "file": "CryptoBlueprint/PublicKey/BonehVenkatesan.lean",
                "depends_on": ["C2", "C3"],
                "declarations": ["CryptoBlueprint.PublicKey.boneh_venkatesan_rsa_factoring_open"],
                "bindings": [{"target_prop": "Algebraic non-equivalence of low-e RSA & factoring vs general RSA ⇔ Factoring (OPEN)"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
        ],
    },
    "t5-sym-zk": {
        "main_override": "S6",
        "dep_overrides": {
            "S0": [],
            "S1": ["S0"],
            "S2a": ["S0"],
            "S3a": ["S0"],
            "S4": ["S0"],
            "S2": ["S1", "S2a"],
            "S3": ["S3a"],
            "S5a": ["S4"],
            "S4b": ["S4", "S2"],
            "S5": ["S3", "S5a"],
            "S6": ["S4b", "S5"],
        },
        "extra_milestones": [
            {
                "id": "S0",
                "title": "Finite Field Polynomial Ring 𝔽_q[X] & Reed–Solomon Code Distance",
                "file": "CryptoBlueprint/ZK/ReedSolomonCode.lean",
                "depends_on": [],
                "declarations": ["CryptoBlueprint.ZK.rs_code_singleton_distance"],
                "bindings": [{"target_prop": "RS[𝔽_q, D, ρ] has minimum relative Hamming distance 1 - ρ + 1/|D|"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "S2a",
                "title": "AES MixColumns MDS Matrix & Branch Number B = 5 Lower Bound",
                "file": "CryptoBlueprint/Symmetric/MDSDiffusion.lean",
                "depends_on": ["S0"],
                "declarations": ["CryptoBlueprint.Symmetric.mds_branch_number_five"],
                "bindings": [{"target_prop": "∀ x ≠ 0 ∈ (𝔽₂⁸)⁴, wt(x) + wt(MixColumns(x)) ≥ 5"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "S3a",
                "title": "Merkle Vector Commitment Binding & Random-Oracle Birthday Bound",
                "file": "CryptoBlueprint/Hash/MerkleBinding.lean",
                "depends_on": ["S0"],
                "declarations": ["CryptoBlueprint.Hash.merkle_tree_binding_birthday_bound"],
                "bindings": [{"target_prop": "Collision-free hash ⇒ Merkle opening binding with advantage ≤ q² / 2^{n+1}"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "S5a",
                "title": "3-Move Sigma Special Soundness & Sumcheck Interactive Proof",
                "file": "CryptoBlueprint/ZK/SigmaSumcheck.lean",
                "depends_on": ["S4"],
                "declarations": ["CryptoBlueprint.ZK.sigma_special_soundness_and_sumcheck"],
                "bindings": [{"target_prop": "2 accepting transcripts extract witness ∧ Sumcheck error ≤ ν·d / |𝔽|"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
            {
                "id": "S4b",
                "title": "FRI Low-Degree Folding & Johnson-to-Capacity Proximity Gap",
                "file": "CryptoBlueprint/ZK/FRIProximityGap.lean",
                "depends_on": ["S4", "S2"],
                "declarations": ["CryptoBlueprint.ZK.fri_johnson_to_capacity_proximity_gap"],
                "bindings": [{"target_prop": "Correlated agreement up to Johnson 1-√ρ (proved) → Capacity 1-ρ (OPEN Conjecture)"}],
                "status": "OPEN",
                "blueprint_decomp": True,
            },
        ],
    },
}


# ---------------------------------------------------------------------------
# Human-Readable Bilingual Titles & Clean Unicode Formulas (New + Upgraded Roots)
# ---------------------------------------------------------------------------
ENRICHED_NODE_LABELS: dict[tuple[str, str], dict[str, str]] = {
    # T0 new sub-lemmas
    ("t0-ekr", "M2a"): {
        "title_zh": "Johnson 结合方案正交分解",
        "title_en": "Johnson Scheme Decomposition",
        "formula_zh": "L^{2}(C(n,k)) = V_{0} ⊕ ⋯ ⊕ V_{k}",
        "formula_en": "L^{2}(C(n,k)) = V_{0} ⊕ ⋯ ⊕ V_{k}",
    },
    ("t0-ekr", "M3a"): {
        "title_zh": "伪邻接算子二次型谱界",
        "title_en": "Pseudo-Adjacency Quadratic Bound",
        "formula_zh": "⟨1_{F}, A_{w} 1_{F}⟩ 特征空间估计",
        "formula_en": "⟨1_{F}, A_{w} 1_{F}⟩ Spectral Bound",
    },
    ("t0-ekr", "M4b"): {
        "title_zh": "显式维度阈值 n ≥ n_{0}(k, d)",
        "title_en": "Explicit Threshold n ≥ n_{0}(k, d)",
        "formula_zh": "收紧二项式比值并消除隐常数",
        "formula_en": "Sharp Binomial Margin Threshold",
    },
    ("t0-ekr", "M3b"): {
        "title_zh": "Hilton–Milner 非星形稳定性",
        "title_en": "Hilton–Milner Stability Gap",
        "formula_zh": "排除非平凡相交族达到极值",
        "formula_en": "Non-Star Intersecting Suboptimality",
    },
    # T1 new sub-lemmas
    ("t1-goldbach", "G2a"): {
        "title_zh": "切比雪夫界与 Dirichlet 特征",
        "title_en": "Chebyshev & Dirichlet Characters",
        "formula_zh": "ψ(x) ≍ x · 特征正交关系",
        "formula_en": "ψ(x) ≍ x & Character Orthogonality",
    },
    ("t1-goldbach", "G3a"): {
        "title_zh": "Selberg 筛与大筛法不等式",
        "title_en": "Selberg & Large Sieve Bounds",
        "formula_zh": "∑ |S(a/q)|^{2} ≤ (N + Q^{2}) ∑ |a_{n}|^{2}",
        "formula_en": "Large Sieve & Buchstab Identity",
    },
    ("t1-goldbach", "G3b"): {
        "title_zh": "圆法主次弧与奇异级数",
        "title_en": "Circle Method & Singular Series",
        "formula_zh": "∫_{ℳ} + ∫_{𝔪} · 𝔖(2n) ≥ 2 C_{2}",
        "formula_en": "Major/Minor Arcs & 𝔖(2n) ≥ 2 C_{2}",
    },
    ("t1-goldbach", "G4a"): {
        "title_zh": "陈氏切换原理与加权线性筛",
        "title_en": "Chen's Switching & Weighted Sieve",
        "formula_zh": "线性筛上下界 F(s), f(s) 切换",
        "formula_en": "Weighted Linear Sieve Switching",
    },
    ("t1-goldbach", "G4b"): {
        "title_zh": "Bombieri–Vinogradov / EH 猜想",
        "title_en": "Bombieri–Vinogradov & EH Frontier",
        "formula_zh": "素数分布水平 θ = 1/2 → 1（开放）",
        "formula_en": "Distribution Level θ = 1/2 → 1 (Open)",
    },
    ("t1-goldbach", "G5a"): {
        "title_zh": "二元例外集归零与奇偶障碍",
        "title_en": "Exceptional Set & Parity Barrier",
        "formula_zh": "E(X) ≪ X^{0.345} → E(X) = 0（开放）",
        "formula_en": "E(X) ≪ X^{0.345} → E(X) = 0 (Open)",
    },
    # T2 new sub-lemmas & upgraded frontier root M6
    ("t2-crypto", "L2a"): {
        "title_zh": "Minkowski 凸体与 λ_{1}(Λ) 上界",
        "title_en": "Minkowski Convex Body & λ_{1}(Λ)",
        "formula_zh": "λ_{1}(Λ) ≤ √n · det(Λ)^{1/n}",
        "formula_en": "λ_{1}(Λ) ≤ √n · det(Λ)^{1/n}",
    },
    ("t2-crypto", "L3a"): {
        "title_zh": "分圆环 R_{q} 与 Module-LWE 结构",
        "title_en": "Cyclotomic Ring & Module-LWE",
        "formula_zh": "R_{q} = ℤ_{q}[X]/(X^{n}+1) · NTT 嵌入",
        "formula_en": "R_{q} = ℤ_{q}[X]/(X^{n}+1) Embedding",
    },
    ("t2-crypto", "L4a"): {
        "title_zh": "离散高斯平滑参数与对偶格",
        "title_en": "Gaussian Smoothing & Dual Lattice",
        "formula_zh": "s ≥ η_{ε}(Λ) ⇒ D_{Λ,s} 近似均匀",
        "formula_en": "s ≥ η_{ε}(Λ) Smoothing Parameter",
    },
    ("t2-crypto", "L5a"): {
        "title_zh": "Regev 量子采样与 SIVP→LWE",
        "title_en": "Regev SIVP → LWE Reduction",
        "formula_zh": "LWE 预言机 ⇒ SIVP_{Õ(n/α)} 求解",
        "formula_en": "LWE Oracle ⇒ SIVP_{Õ(n/α)} Solver",
    },
    ("t2-crypto", "M6"): {
        "title_zh": "Regev / Module-LWE 紧致格规约定理",
        "title_en": "Tight Module-LWE Reduction & ML-KEM Security",
        "formula_zh": "经典紧致 Module-SIVP_{γ} → LWE（γ = Õ(√n) 开放）与 ML-KEM IND-CCA2",
        "formula_en": "Classical Tight Module-SIVP_{γ} → LWE (γ = Õ(√n) Open) & ML-KEM IND-CCA2",
    },
    # T3-A new sub-lemmas
    ("t3-qinfo-zauner", "Z1a"): {
        "title_zh": "希尔伯特空间 POVM 完备性",
        "title_en": "Hilbert Space POVM Completeness",
        "formula_zh": "∑ (1/d) |ψ_{k}⟩⟨ψ_{k}| = I_{d}",
        "formula_en": "∑ (1/d) |ψ_{k}⟩⟨ψ_{k}| = I_{d}",
    },
    ("t3-qinfo-zauner", "Z1b"): {
        "title_zh": "秩一投影与等角紧框架",
        "title_en": "Rank-1 Projectors & ETF Gram",
        "formula_zh": "Tr(Π_{i} Π_{j}) = (d δ_{ij} + 1)/(d + 1)",
        "formula_en": "Tr(Π_{i} Π_{j}) = (d δ_{ij} + 1)/(d + 1)",
    },
    ("t3-qinfo-zauner", "Z2a"): {
        "title_zh": "Weyl–Heisenberg 与 Clifford 群",
        "title_en": "Weyl–Heisenberg & Clifford Group",
        "formula_zh": "D_{p,q} = τ^{pq} X^{p} Z^{q} · SL(2, ℤ_{d})",
        "formula_en": "D_{p,q} = τ^{pq} X^{p} Z^{q} & SL(2, ℤ_{d})",
    },
    ("t3-qinfo-zauner", "Z2b"): {
        "title_zh": "Welch 框架势与复 2-设计界",
        "title_en": "Welch Bound & Complex 2-Design",
        "formula_zh": "∑ |⟨ψ_{i}|ψ_{j}⟩|^{4} ≥ 2d^{3}/(d+1)",
        "formula_en": "∑ |⟨ψ_{i}|ψ_{j}⟩|^{4} ≥ 2d^{3}/(d+1)",
    },
    ("t3-qinfo-zauner", "Z3a"): {
        "title_zh": "Zauner 阶 3 对称子空间约化",
        "title_en": "Zauner Order-3 Symmetry Reduction",
        "formula_zh": "U_{F_Z} |ψ⟩ = e^{iφ} |ψ⟩ · 维数降约 d/3",
        "formula_en": "U_{F_Z} |ψ⟩ = e^{iφ} |ψ⟩ (dim ≈ d/3)",
    },
    ("t3-qinfo-zauner", "Z4a"): {
        "title_zh": "实二次域 Stark 单位猜想桥梁",
        "title_en": "Stark Units & Ray Class Conjecture",
        "formula_zh": "ℚ(√((d+1)(d−3))) 射线类域（开放）",
        "formula_en": "Ray Class Fields & Hilbert 12th (Open)",
    },
    # T3-B new sub-lemmas
    ("t3-apn-walsh", "A1a"): {
        "title_zh": "𝔽_{2}^{n} 二次矢量布尔函数",
        "title_en": "Quadratic Boolean Maps on 𝔽_{2}^{n}",
        "formula_zh": "deg(F) = 2 · 三阶导数恒为零",
        "formula_en": "deg(F) = 2 · D_{a} D_{b} D_{c} F = 0",
    },
    ("t3-apn-walsh", "A2a"): {
        "title_zh": "差分均匀度 δ = 2 与整数 FWHT",
        "title_en": "δ = 2 & Exact Integer FWHT",
        "formula_zh": "#{x : D_{a} F(x) = b} ≤ 2 · 零浮点谱",
        "formula_en": "δ(F) = 2 & Zero-Float FWHT",
    },
    ("t3-apn-walsh", "A2b"): {
        "title_zh": "Parseval 能量与四次矩刻画",
        "title_en": "Parseval & 4th-Moment APN Law",
        "formula_zh": "∑ W^{4} = 2^{3n+1}(2^{n} − 1)",
        "formula_en": "∑ W^{4} = 2^{3n+1}(2^{n} − 1)",
    },
    ("t3-apn-walsh", "A3a"): {
        "title_zh": "CCZ 等价不变量与微分核秩",
        "title_en": "CCZ Invariants & Kernel Rank",
        "formula_zh": "CCZ 保持扩展 Walsh 振幅多重集",
        "formula_en": "CCZ Preserves Walsh Multiset",
    },
    ("t3-apn-walsh", "A3b"): {
        "title_zh": "高原分量与三值谱参数恒等式",
        "title_en": "Plateaued Bent-Component Identity",
        "formula_zh": "[0^{238−4i}, 2^{5i}, 4^{17−i}] 谱结构",
        "formula_en": "[0^{238−4i}, 2^{5i}, 4^{17−i}] Spectrum",
    },
    ("t3-apn-walsh", "A4a"): {
        "title_zh": "Beierle–Kölsch 界与低 i 障碍",
        "title_en": "Beierle–Kölsch & Low-i Frontier",
        "formula_zh": "L(F) ≤ 2^{n} − √(2^{n})/4 − 2（i ≤ 12 开放）",
        "formula_en": "L(F) Upper Bound & i ≤ 12 Open",
    },
    # T4 new sub-lemmas & upgraded concrete root C6
    ("t4-pubkey-ecc", "C0"): {
        "title_zh": "扩展欧几里得与模环 ℤ/Nℤ",
        "title_en": "Bézout Identity & Ring ℤ/Nℤ",
        "formula_zh": "gcd(a, b) = ax + by · 乘法单位群",
        "formula_en": "gcd(a, b) = ax + by & (ℤ/Nℤ)ˣ",
    },
    ("t4-pubkey-ecc", "C4a"): {
        "title_zh": "曲线判别式非奇异性与射影闭包",
        "title_en": "Curve Non-Singularity & Point 𝒪",
        "formula_zh": "Δ = −16(4a^{3} + 27b^{2}) ≠ 0",
        "formula_en": "Δ = −16(4a^{3} + 27b^{2}) ≠ 0",
    },
    ("t4-pubkey-ecc", "C3a"): {
        "title_zh": "素数阶子群与 Pohlig–Hellman",
        "title_en": "Prime Subgroups & Pohlig–Hellman",
        "formula_zh": "合数阶 DLP 归约至素幂子群",
        "formula_en": "Subgroup DLP Security Margin",
    },
    ("t4-pubkey-ecc", "C5a"): {
        "title_zh": "Hasse 点数界与 MOV 嵌入度规约",
        "title_en": "Hasse Bound & MOV Reduction",
        "formula_zh": "|#E(𝔽_{p}) − (p+1)| ≤ 2√p · 嵌入度 k",
        "formula_en": "|#E(𝔽_{p}) − (p+1)| ≤ 2√p & MOV",
    },
    ("t4-pubkey-ecc", "C2b"): {
        "title_zh": "Boneh–Venkatesan 低指数分解障碍",
        "title_en": "Boneh–Venkatesan RSA Barrier",
        "formula_zh": "低指数 RSA ⇌ 分解 N 等价性（开放）",
        "formula_en": "Low-e RSA ⇔ Factoring Barrier (Open)",
    },
    ("t4-pubkey-ecc", "C6"): {
        "title_zh": "Boneh–Venkatesan 猜想与 BLS 配对不可伪造定理",
        "title_en": "Boneh–Venkatesan Conjecture & BLS Unforgeability",
        "formula_zh": "RSA ⇌ 分解等价开放猜想 · co-CDH 下 BLS 聚合签名紧致 EUF-CMA 归约",
        "formula_en": "Open RSA–Factoring Equivalence & Tight BLS Aggregate Signature Unforgeability",
    },
    # T5 new sub-lemmas & upgraded concrete root S6
    ("t5-sym-zk", "S0"): {
        "title_zh": "有限域多项式环与 RS 码极小距离",
        "title_en": "𝔽_{q}[X] & Reed–Solomon Distance",
        "formula_zh": "RS[𝔽_{q}, D, ρ] 相对距离 ≥ 1 − ρ",
        "formula_en": "RS[𝔽_{q}, D, ρ] Min Distance ≥ 1 − ρ",
    },
    ("t5-sym-zk", "S2a"): {
        "title_zh": "MDS 列混合矩阵与分支数 B = 5",
        "title_en": "MDS MixColumns Branch Number 5",
        "formula_zh": "wt(x) + wt(M x) ≥ 5（最大可分扩散）",
        "formula_en": "wt(x) + wt(M x) ≥ 5 (MDS Diffusion)",
    },
    ("t5-sym-zk", "S3a"): {
        "title_zh": "Merkle 向量承诺绑定与生日界",
        "title_en": "Merkle Binding & Birthday Bound",
        "formula_zh": "碰撞优势 ≤ q^{2} / 2^{n+1}",
        "formula_en": "Collision Advantage ≤ q^{2} / 2^{n+1}",
    },
    ("t5-sym-zk", "S5a"): {
        "title_zh": "Sigma 特殊健全性与 Sumcheck 协议",
        "title_en": "Sigma Soundness & Sumcheck IOP",
        "formula_zh": "双记录见证提取 · Sumcheck 误差 ≤ νd/|𝔽|",
        "formula_en": "Witness Extraction & Sumcheck ≤ νd/|𝔽|",
    },
    ("t5-sym-zk", "S4b"): {
        "title_zh": "FRI 折叠与 Johnson→容量界邻近间隙",
        "title_en": "FRI Johnson-to-Capacity Proximity Gap",
        "formula_zh": "δ ∈ (1 − √ρ, 1 − ρ) 关联一致性（开放）",
        "formula_en": "Correlated Agreement up to 1 − ρ (Open)",
    },
    ("t5-sym-zk", "S6"): {
        "title_zh": "FRI / RS 容量界邻近间隙猜想与 STARK 健全性定理",
        "title_en": "RS Capacity Proximity Gap Conjecture & STARK Soundness",
        "formula_zh": "RS 码容量界 (1 − ρ) 邻近间隙开放猜想 · Fiat–Shamir 零知识 STARK 紧致健全性",
        "formula_en": "Open Reed–Solomon Capacity (1 − ρ) Proximity Gap & Fiat–Shamir STARK Soundness",
    },
}


# ---------------------------------------------------------------------------
# Node-Level Background, Application Value & Verified SciencePedia Links
# ---------------------------------------------------------------------------
ENRICHED_NODE_CONTEXT: dict[tuple[str, str], dict[str, Any]] = {
    # ==================== T0 Sub-lemmas ====================
    ("t0-ekr", "M2a"): {
        "background_zh": "将 k-子集空间 L^{2}(C(n, k)) 正交分解为 Johnson 结合方案的 k + 1 个不可约球谐特征空间 V_{0} ⊕ V_{1} ⊕ ⋯ ⊕ V_{k}。",
        "background_en": "Decomposes L^{2}(C(n, k)) orthogonally into the k + 1 irreducible eigenspaces V_{0} ⊕ ⋯ ⊕ V_{k} of the Johnson association scheme.",
        "value_zh": "同时对角化 Kneser 图、Johnson 图与所有对称包含算子，是把高维组合计数瞬间转化为有限维特征值计算的“离散傅里叶变换”。",
        "value_en": "Simultaneously diagonalizes Kneser and Johnson operators—acting as the discrete Fourier transform of extremal set theory and coding bounds.",
        "sciencepedia": [SP_GRAPH_EIG, SP_COMBINATORICS],
    },
    ("t0-ekr", "M3a"): {
        "background_zh": "利用 Johnson 特征空间分解计算相交集族示性向量 1_{F} 在加权伪邻接矩阵 A_{w} 下的二次型上界，分离主特征方向与正交余量。",
        "background_en": "Bounds the quadratic form ⟨1_{F}, A_{w} 1_{F}⟩ across Johnson eigenspaces, separating the principal direction from the orthogonal spectral residual.",
        "value_zh": "直接对应半定规划（SDP）与量子信道零误差容量的特征值松弛步骤，决定能否精确击穿非极值结构。",
        "value_en": "Mirrors semidefinite spectral relaxations used in zero-error channel capacity and Delsarte linear-programming coding bounds.",
        "sciencepedia": [SP_GRAPH_EIG],
    },
    ("t0-ekr", "M4b"): {
        "background_zh": "把渐近成立的二项式特征值比值估计收紧为显式可计算的有限维门槛 n ≥ n_{0}(k, d)，消除所有非构造性大 O 常数。",
        "background_en": "Tightens asymptotic eigenvalue-to-binomial ratios into an explicit threshold n ≥ n_{0}(k, d) with zero hidden asymptotic constants.",
        "value_zh": "形式化组合极值定理的最大工程障碍往往在显式常数区间；收紧门槛直接提升有限码长纠错码与仲裁集合的可用参数范围。",
        "value_en": "Eliminating hidden constants makes finite-parameter bounds directly actionable for finite-blocklength error-correcting codes and quorum design.",
        "sciencepedia": [SP_COMBINATORICS],
    },
    ("t0-ekr", "M3b"): {
        "background_zh": "推广 1967 年 Hilton–Milner 稳定性定理：证明任何不包含公共元素的非平凡相交族，其最小 d-度与星形极值族之间存在严格间隙。",
        "background_en": "Extends Hilton–Milner stability (1967) to show any non-trivial intersecting family stays strictly below the star extremal minimum d-degree.",
        "value_zh": "不仅告诉你“最优值是多少”，还刻画“接近最优的结构必然近似星形”，对分布式容错拓扑鲁棒性评估极为关键。",
        "value_en": "Characterizes structural stability near optimality, guiding robustness analysis of extremal quorum and fault-tolerant topologies.",
        "sciencepedia": [SP_COMBINATORICS, SP_GRAPH_EIG],
    },

    # ==================== T1 Sub-lemmas ====================
    ("t1-goldbach", "G2a"): {
        "background_zh": "确立切比雪夫素数计数函数 ψ(x) 的显式上下界与 Dirichlet 模 q 特征正交关系，为算术级数中的素数分布铺路。",
        "background_en": "Establishes explicit Chebyshev bounds for ψ(x) alongside orthogonality of Dirichlet characters modulo q for primes in arithmetic progressions.",
        "value_zh": "解析数论与现代数论密码学（大素数生成、素性检验）的公共地基，连接离散素数与复分析 L-函数。",
        "value_en": "Shared foundation of analytic number theory and cryptographic prime generation, bridging discrete primes with Dirichlet L-functions.",
        "sciencepedia": [SP_NUM_BASICS, SP_NUM_GRAD],
    },
    ("t1-goldbach", "G3a"): {
        "background_zh": "建立 Selberg 上界筛、Buchstab 迭代恒等式与大筛法不等式 ∑ |S(a/q)|^{2} ≤ (N + Q^{2}) ∑ |a_{n}|^{2}，量化多模同余筛除后的余项均值。",
        "background_en": "Formalizes the Selberg sieve, Buchstab recursion, and the Large Sieve inequality bounding exponential sums averaged over moduli q ≤ Q.",
        "value_zh": "筛法是人类在无条件（不假设 GRH）情形下控制素数与几乎素数密度的核心引擎，同样应用于密码学平滑数分解分析。",
        "value_en": "The primary unconditional engine for controlling prime and almost-prime densities, also crucial in analyzing smooth-number factoring algorithms.",
        "sciencepedia": [SP_NUM_GRAD, SP_CHEN],
    },
    ("t1-goldbach", "G3b"): {
        "background_zh": "将哥德巴赫表法数 r_{2}(2n) 写为指数和平方在单位圆上的积分，拆分为贡献主项奇异级数 𝔖(2n) ≥ 2 C_{2} 的主弧 ℳ 与高频振荡的次弧 𝔪。",
        "background_en": "Expresses r_{2}(2n) as a circle-method integral split into major arcs ℳ (yielding the positive singular series 𝔖(2n)) and oscillatory minor arcs 𝔪.",
        "value_zh": "Hardy–Littlewood 圆法把加性素数问题转化为傅里叶频谱分析，是攻克三素数定理、华林问题与二元哥猜例外集的核心框架。",
        "value_en": "Turns additive prime problems into Fourier harmonic analysis, powering ternary Goldbach, Waring's problem, and exceptional-set bounds.",
        "sciencepedia": [SP_CIRCLE, SP_SINGULAR],
    },
    ("t1-goldbach", "G4a"): {
        "background_zh": "陈景润 1966 年引入加权线性筛与双线性“切换原理”（Chen's Switching），把最难估计的三素因子项转写为可直接应用上界筛的素数计数。",
        "background_en": "Chen's 1966 weighted linear sieve and switching principle transforms the intractable 3-factor remainder into a prime-counting sum tractable by upper-bound sieves.",
        "value_zh": "这是人类迄今最接近绕过“筛法奇偶障碍”的经典技巧，直接启发了张益唐与 Maynard–Tao 的有界素数间隔突破。",
        "value_en": "A landmark maneuver around the sieve parity barrier that directly inspired Zhang and Maynard–Tao's bounded prime-gap breakthroughs.",
        "sciencepedia": [SP_CHEN, SP_NUM_GRAD],
    },
    ("t1-goldbach", "G4b"): {
        "background_zh": "Bombieri–Vinogradov 定理无条件给出素数在算术级数中平均分布水平 θ = 1/2（堪称“平均意义下的广义黎曼猜想”）；将其推进至 θ → 1 即著名的未证 Elliott–Halberstam 猜想。",
        "background_en": "Bombieri–Vinogradov unconditionally gives prime distribution level θ = 1/2 (GRH on average); extending θ toward 1 is the famous open Elliott–Halberstam Conjecture.",
        "value_zh": "该均值定理是陈景润 1+2 与几乎所有现代筛法定量结果的发动机；推进分布水平 θ 的任何微小进展都能直接刷新素数间隔与哥猜逼近界。",
        "value_en": "Powers Chen's 1+2 and modern sieve theory; any advance in the level of distribution θ immediately tightens prime-gap and Goldbach bounds.",
        "sciencepedia": [SP_RH, SP_NUM_GRAD],
    },
    ("t1-goldbach", "G5a"): {
        "background_zh": "二元哥猜例外集 E(X) = #{2n ≤ X : r_{2}(2n) = 0} 目前无条件最佳界为 X^{0.345}（社区已有 Lean 4 形式化），而证明 E(X) = 0 需突破困扰筛法百年的奇偶障碍（开放前沿）。",
        "background_en": "While the binary Goldbach exceptional set is known to satisfy E(X) ≪ X^{0.345} (formalized in Lean 4), proving E(X) = 0 requires breaking the century-old parity barrier (open).",
        "value_zh": "精确划出“已形式化的例外集指数界”与“完全攻克强哥德巴赫猜想”之间的最后一道鸿沟，为 AI 探索新条件归约或次弧消除指明主战场。",
        "value_en": "Maps the exact remaining chasm between formalized exceptional-set bounds and full Strong Goldbach, focusing AI proof search on the true bottleneck.",
        "sciencepedia": [SP_CIRCLE, SP_SINGULAR, SP_RH],
    },

    # ==================== T2 Sub-lemmas & Upgraded Root M6 ====================
    ("t2-crypto", "L2a"): {
        "background_zh": "Minkowski 凸体定理（1896）断言：体积大于 2^{n} det(Λ) 的原点对称凸体必含非零格点，由此导出任意 n 维格第一极小向量长度 λ_{1}(Λ) ≤ √n · det(Λ)^{1/n}。",
        "background_en": "Minkowski's 1896 convex body theorem guarantees a nonzero lattice point in any symmetric convex body of volume > 2^{n} det(Λ), yielding λ_{1}(Λ) ≤ √n · det(Λ)^{1/n}.",
        "value_zh": "所有格约化算法（LLL / BKZ）安全强度估算与 NIST 后量子密码参数选型的几何基石，直接决定抗量子密钥长度。",
        "value_en": "Geometric cornerstone for LLL/BKZ attack estimation and NIST post-quantum parameter sizing, governing concrete key sizes.",
        "sciencepedia": [SP_CONVEX, SP_LATTICE],
    },
    ("t2-crypto", "L3a"): {
        "background_zh": "将无结构整数格升级为分圆多项式商环 R_{q} = ℤ_{q}[X]/(X^{n} + 1) 上的模格（Module-LWE），利用数论变换（NTT）把矩阵乘法压降至 O(n log n)。",
        "background_en": "Lifts unstructured lattices to Module-LWE over the cyclotomic quotient ring R_{q} = ℤ_{q}[X]/(X^{n} + 1), accelerating arithmetic to O(n log n) via NTT.",
        "value_zh": "NIST 全球标准 ML-KEM（Kyber）与 ML-DSA（Dilithium）实际部署的正是 Module-LWE/Module-SIS，而非原始高维矩阵 LWE。",
        "value_en": "Directly captures the algebraic ring actually deployed in NIST's ML-KEM (Kyber) and ML-DSA (Dilithium) across modern TLS and PKI.",
        "sciencepedia": [SP_LWE, SP_PQC],
    },
    ("t2-crypto", "L4a"): {
        "background_zh": "Micciancio–Regev 引入平滑参数 η_{ε}(Λ)：当离散高斯宽度超过 η_{ε}(Λ) 时，格上高斯分布模基本平行多面体后统计不可区分于均匀分布（由对偶格 Λ* 泊松求和证明）。",
        "background_en": "Micciancio–Regev's smoothing parameter η_{ε}(Λ) guarantees via Poisson summation over the dual lattice Λ* that discrete Gaussians become statistically uniform mod P(Λ).",
        "value_zh": "平滑参数是 Regev 规约、格陷门采样（GPV 签名 / Falcon）与全同态加密自举噪声分析不可或缺的解析工具。",
        "value_en": "Indispensable for Regev's reduction, lattice trapdoor sampling (Falcon signatures), and FHE bootstrapping noise control.",
        "sciencepedia": [SP_LATTICE, SP_LWE],
    },
    ("t2-crypto", "L5a"): {
        "background_zh": "Regev（2005）迭代量子规约：利用 LWE 判定/搜索预言机构造量子周期采样器，从而在量子多项式时间内求解最坏情况格难题 SIVP_{Õ(n/α)} 与 GapSVP。",
        "background_en": "Regev's 2005 iterative quantum reduction converts an LWE oracle into a quantum Gaussian sampler solving worst-case SIVP_{Õ(n/α)} and GapSVP.",
        "value_zh": "赋予 LWE 密码体制独一无二的“最坏情况保证平均安全”护城河——只要存在哪怕一个高维格难例，随机生成的所有密文均不可攻破。",
        "value_en": "Gives lattice cryptography its unmatched worst-case-to-average-case guarantee: random keys are secure as long as worst-case lattice problems remain hard.",
        "sciencepedia": [SP_LWE, SP_PQC],
    },
    ("t2-crypto", "M6"): {
        "background_zh": "核心未形式化前沿与开放界：一方面需在 Lean 4 中端到端机检 Module-LWE / ML-KEM（FO 变换）的 IND-CCA2 抗量子安全性；另一方面，能否给出多项式模数 q 下的经典（非量子）紧致最坏-平均规约（逼近 γ = Õ(√n)）仍是格密码学著名开放问题。",
        "background_en": "Combines end-to-end Lean 4 formalization of Module-LWE / ML-KEM IND-CCA2 security with the major open problem of a classical tight worst-to-average-case reduction (approaching γ = Õ(√n)) for polynomial moduli q.",
        "value_zh": "直接守护全球后量子互联网迁移（Chrome、Cloudflare、Apple iMessage PQ3 与金融基础设施），消除标准协议文本与形式化证明之间的最后缺口。",
        "value_en": "Anchors the global post-quantum internet transition (TLS, PQ3, banking), closing the gap between NIST PQC standards and machine-checked proofs.",
        "sciencepedia": [SP_LWE, SP_PQC, SP_LATTICE],
    },

    # ==================== T3-A Sub-lemmas ====================
    ("t3-qinfo-zauner", "Z1a"): {
        "background_zh": "形式化 d 维复希尔伯特空间 ℂ^{d} 上的单位向量球面、秩一算子 |ψ⟩⟨ψ| 与正算子值测量（POVM）完备性条件 ∑ E_{k} = I_{d}。",
        "background_en": "Formalizes unit vectors in ℂ^{d}, rank-one projectors |ψ⟩⟨ψ|, and the POVM completeness identity ∑ E_{k} = I_{d}.",
        "value_zh": "量子力学测量公理与量子信息协议的底层形式化接口，确保高维内积与复共轭运算无歧义。",
        "value_en": "Foundational formal interface for quantum measurement axioms and high-dimensional complex inner-product calculations.",
        "sciencepedia": [SP_POVM, SP_GEN_POVM],
    },
    ("t3-qinfo-zauner", "Z1b"): {
        "background_zh": "证明 ℂ^{d} 中至多存在 d^{2} 条等角复直线；达到上界 d^{2} 且满足 Tr(Π_{i} Π_{j}) = (d δ_{ij} + 1)/(d + 1) 时即构成极大等角紧框架（SIC-POVM）。",
        "background_en": "Proves at most d^{2} equiangular lines exist in ℂ^{d}, with saturation Tr(Π_{i} Π_{j}) = (d δ_{ij} + 1)/(d + 1) characterizing a maximal equiangular tight frame (SIC-POVM).",
        "value_zh": "等角紧框架同时是压缩感知最优测量矩阵、5G/雷达抗干扰码本与最优量子层析基的统一几何模型。",
        "value_en": "Equiangular tight frames unify optimal compressed-sensing matrices, interference-resistant radar/5G codebooks, and quantum tomography bases.",
        "sciencepedia": [SP_PROJ_POVM, SP_POVM],
    },
    ("t3-qinfo-zauner", "Z2a"): {
        "background_zh": "构造 d 维有限离散 Weyl–Heisenberg 移位算子 X 与相位算子 Z 及其正规化子 Clifford 群（同态于 SL(2, ℤ_{d})），生成 d^{2} 个协变量子态轨道。",
        "background_en": "Constructs finite-dimensional Weyl–Heisenberg shift/clock operators X, Z and their Clifford normalizer (mapping to SL(2, ℤ_{d})) generating covariant d^{2}-state orbits.",
        "value_zh": "Clifford 群是容错量子计算（稳定子码 / 表面码）与量子基准测试（Randomized Benchmarking）的核心代数群。",
        "value_en": "The Clifford group is the core symmetry group of fault-tolerant stabilizer/surface codes and randomized benchmarking in quantum hardware.",
        "sciencepedia": [SP_POVM, SP_PROJ_POVM],
    },
    ("t3-qinfo-zauner", "Z2b"): {
        "background_zh": "证明 Welch 框架势下界 ∑_{i,j} |⟨ψ_{i}|ψ_{j}⟩|^{4} ≥ 2d^{3}/(d + 1)，且等号成立当且仅当该态集构成复射影 2-设计（SIC-POVM 达到最小势能）。",
        "background_en": "Proves the Welch frame-potential bound ∑ |⟨ψ_{i}|ψ_{j}⟩|^{4} ≥ 2d^{3}/(d + 1), attained iff the ensemble forms a complex projective 2-design.",
        "value_zh": "为 Bos–Waldron 充要刻画与数值梯度寻优提供全局能量极小值判据，把存在性问题化为精确代数优化。",
        "value_en": "Supplies the global variational minimum behind Bos–Waldron's characterization and exact numerical-to-symbolic fiducial discovery.",
        "sciencepedia": [SP_GEN_POVM],
    },
    ("t3-qinfo-zauner", "Z3a"): {
        "background_zh": "Zauner 强对称猜想：在任意维度 d ≥ 2 中，至少存在一个基准态位于阶 3 Zauner Clifford 矩阵 F_{Z} 的特征子空间内，将自由度从 d 压缩约三倍至 d/3。",
        "background_en": "Zauner's symmetry ansatz restricts fiducial search to an eigenspace of the order-3 Clifford matrix F_{Z}, cutting degrees of freedom roughly threefold to ≈ d/3.",
        "value_zh": "所有迄今已知精确解（覆盖至 d = 193 及数百个高维特例）均借此对称约化发现，是 AI 符号搜索的关键降维杠杆。",
        "value_en": "Every exact SIC solution discovered so far (past d = 193 and sporadic higher dimensions) leverages this symmetry reduction.",
        "sciencepedia": [SP_PROJ_POVM],
    },
    ("t3-qinfo-zauner", "Z4a"): {
        "background_zh": "Appleby–Flammia–McConnell–Yard 惊人猜想（开放）：d 维 SIC-POVM 的重叠相位竟由实二次域 ℚ(√((d+1)(d−3))) 上的 Stark 单位显式生成，直指希尔伯特第十二问题。",
        "background_en": "The open Appleby–Flammia–McConnell–Yard conjecture links SIC overlap phases directly to Stark units generating ray class fields over ℚ(√((d+1)(d−3)))—a bridge to Hilbert's 12th problem.",
        "value_zh": "把量子测量几何与代数数论百年核心悬案合二为一；即便攻克单族高维构造（如 d = n^{2} + 3），也将产生里程碑级数论与量子突破。",
        "value_en": "Unites quantum measurement geometry with explicit class field theory; resolving even an infinite subfamily would be a landmark breakthrough.",
        "sciencepedia": [SP_POVM, SP_NUM_GRAD],
    },

    # ==================== T3-B Sub-lemmas ====================
    ("t3-apn-walsh", "A1a"): {
        "background_zh": "定义有限域 𝔽_{2}^{n} 上代数次数 deg(F) = 2 的矢量布尔函数（代数正规型 ANF 仅含至多二次单项式），其二阶导数 D_{a} D_{b} F 为常数。",
        "background_en": "Defines quadratic vectorial Boolean maps F : 𝔽_{2}^{n} → 𝔽_{2}^{n} (algebraic degree 2 in ANF), characterized by constant second-order derivatives.",
        "value_zh": "二次置换与二次 APN 映射在硬件掩码防护（抵抗功耗侧信道攻击）中面积开销最低，是轻量级密码 S 盒首选族。",
        "value_en": "Quadratic S-boxes minimize side-channel masking cost in hardware, making them prime building blocks for lightweight ciphers.",
        "sciencepedia": [SP_FINITE_FIELD],
    },
    ("t3-apn-walsh", "A2a"): {
        "background_zh": "刻画最优抗差分条件 δ(F) = 2（每个非零差分方程 F(x ⊕ a) ⊕ F(x) = b 至多 2 解），并定义零浮点精确整数快速 Walsh–Hadamard 变换（FWHT）。",
        "background_en": "Characterizes optimal differential uniformity δ(F) = 2 and zero-float exact integer Fast Walsh–Hadamard Transform (FWHT) computation.",
        "value_zh": "差分均匀度 δ = 2 是对抗差分密码分析的理论极限；零浮点整数校验彻底杜绝数值舍入误判。",
        "value_en": "Differential uniformity δ = 2 is the information-theoretic optimum against differential attacks; exact integer FWHT eliminates floating-point error.",
        "sciencepedia": [SP_FINITE_FIELD, SP_ORTHO],
    },
    ("t3-apn-walsh", "A2b"): {
        "background_zh": "由 Parseval 恒等式 ∑ W_{F}(a, b)^{2} = 2^{2n} 与四次矩定理证明：F 为 APN 当且仅当其 Walsh 谱四次矩精确达到极小值 2^{3n+1}(2^{n} − 1)。",
        "background_en": "Proves via Parseval's identity and the fourth-moment characterization that F is APN iff ∑_{b≠0,a} W_{F}(a, b)^{4} achieves the exact minimum 2^{3n+1}(2^{n} − 1).",
        "value_zh": "将时域差分性质与频域 Walsh 振幅完全对偶化，是推导可能 Walsh 振幅分布方程的核心约束。",
        "value_en": "Dualizes differential resistance into a sharp spectral moment law governing all admissible Walsh amplitude distributions.",
        "sciencepedia": [SP_ORTHO, SP_FINITE_FIELD],
    },
    ("t3-apn-walsh", "A3a"): {
        "background_zh": "Carlet–Charpin–Zinoviev（CCZ）等价刻画仿射图同构；保持 APN 性质与扩展 Walsh 振幅多重集不变，同时由二次双线性微分核维数区分不同等价类。",
        "background_en": "CCZ-equivalence preserves APNness and the extended Walsh amplitude multiset while bilinear derivative kernel ranks distinguish inequivalent families.",
        "value_zh": "大幅压缩 2^{2048} 级搜索空间，避免 AI 重复产出与已知构造（如 Gold/Kasami/Dillon）同构的平凡解。",
        "value_en": "Prunes the vast search space modulo affine/CCZ symmetries so search agents target genuinely new algebraic families.",
        "sciencepedia": [SP_FINITE_FIELD, SP_PRF],
    },
    ("t3-apn-walsh", "A3b"): {
        "background_zh": "对于 n = 8 二次 APN 函数，每个非零分量均为高原函数（弯曲或 2-高原），由此严格导出振幅分布必呈单参数族 [0^{238−4i}, 2^{5i}, 4^{17−i}]。",
        "background_en": "Every nonzero component of a quadratic APN map on 𝔽_{2}^{8} is plateaued (bent or 2-plateaued), forcing the exact 1-parameter amplitude family [0^{238−4i}, 2^{5i}, 4^{17−i}].",
        "value_zh": "将“无限繁杂的 8 比特函数频谱”凝练为单个整数不变量 i ∈ {1, …, 17}，精准标定已探索区（i ≥ 13）与无人区（i ≤ 12）。",
        "value_en": "Collapses 8-bit spectral classification into a single integer parameter i ∈ {1..17}, cleanly separating known (i ≥ 13) from open (i ≤ 12) spectra.",
        "sciencepedia": [SP_ORTHO, SP_FINITE_FIELD],
    },
    ("t3-apn-walsh", "A4a"): {
        "background_zh": "Beierle–Kölsch 证明偶维 APN 线性度上界 L(F) ≤ 2^{n} − √(2^{n})/4 − 2（社区已 Lean 4 形式化），但 n = 8 下低参数 i ∈ {1..12} 究竟存在新构造还是不可实现仍是开放难题。",
        "background_en": "Beierle–Kölsch bounds even-dimensional APN linearity L(F) ≤ 2^{n} − √(2^{n})/4 − 2, leaving open whether low-i spectra (i ∈ {1..12}) for n = 8 exist or admit an obstruction.",
        "value_zh": "指引双向攻关：既可通过结构化代数搜索找到 i ≤ 12 的新见证（直接刷新记录），也可通过谱障碍理论收紧 i 的存在下界。",
        "value_en": "Guides two-pronged discovery: searching for new witnesses at i ≤ 12 or proving tighter algebraic obstructions against low-i spectra.",
        "sciencepedia": [SP_FINITE_FIELD, SP_PRF],
    },

    # ==================== T4 Sub-lemmas & Upgraded Root C6 ====================
    ("t4-pubkey-ecc", "C0"): {
        "background_zh": "欧几里得辗转相除导出 Bézout 恒等式 gcd(a, b) = ax + by，并在剩余类环 ℤ/Nℤ 中构造乘法可逆单位群 (ℤ/Nℤ)ˣ。",
        "background_en": "The extended Euclidean algorithm yields Bézout's identity gcd(a, b) = ax + by and constructs the multiplicative unit group (ℤ/Nℤ)ˣ.",
        "value_zh": "所有数论公钥密码实现最底层的可计算原语：一次模逆运算出错就会导致私钥泄露或全网验签崩溃。",
        "value_en": "The lowest-level computational primitive of number-theoretic PKI; a single modular-inverse bug breaks signatures or leaks private keys.",
        "sciencepedia": [SP_EXT_GCD, SP_MOD_DIV],
    },
    ("t4-pubkey-ecc", "C4a"): {
        "background_zh": "检验有限域 𝔽_{p} 上 Weierstrass 三次方程判别式 Δ = −16(4a^{3} + 27b^{2}) ≠ 0，确保曲线无尖点或结点奇点并在射影平面引入唯一无穷远零元 𝒪。",
        "background_en": "Verifies nonsingularity Δ = −16(4a^{3} + 27b^{2}) ≠ 0 over 𝔽_{p}, ruling out cusps/nodes and adjoining the unique projective point at infinity 𝒪.",
        "value_zh": "奇异曲线上的离散对数会在多项式时间内退化并瞬间被攻破；形式化判别式非零是曲线安全准入的第一道闸门。",
        "value_en": "Discrete logs on singular curves collapse in polynomial time; verifying Δ ≠ 0 is the mandatory first safety gate of elliptic curve deployment.",
        "sciencepedia": [SP_ECC, SP_FINITE_FIELD],
    },
    ("t4-pubkey-ecc", "C3a"): {
        "background_zh": "Pohlig–Hellman 算法证明：合数阶循环群的离散对数可按中国剩余定理拆解至各素因子子群，因此安全协议必须限定在大型素数阶子群内运行。",
        "background_en": "Pohlig–Hellman reduces cyclic-group DLP to prime-power subgroups via CRT, mandating large prime-order subgroups for cryptographic security.",
        "value_zh": "直接解释为何 Curve25519 需要辅因子清零（clamping）以及 TLS 参数必须校验子群阶——防止小子群密钥泄露攻击。",
        "value_en": "Explains cofactor clamping in Curve25519 and subgroup validation in TLS to defeat small-subgroup key-recovery attacks.",
        "sciencepedia": [SP_CYCLIC, SP_DLP],
    },
    ("t4-pubkey-ecc", "C5a"): {
        "background_zh": "Hasse 定理（1933）界定有限域椭圆曲线有理点数 |#E(𝔽_{p}) − (p + 1)| ≤ 2√p；MOV 归约利用 Weil 配对把低嵌入度曲线的 ECDLP 映射到有限域乘法群 DLP。",
        "background_en": "Hasse's 1933 theorem bounds |#E(𝔽_{p}) − (p + 1)| ≤ 2√p, while the MOV attack embeds ECDLP into 𝔽_{p^k}ˣ via Weil pairings whenever embedding degree k is small.",
        "value_zh": "既用于筛选抗 MOV 攻击的常规签名曲线（secp256k1/P-256），又反过来指导配对友好曲线（BLS12-381）的精准构造。",
        "value_en": "Guides both safe curve selection against MOV attacks (secp256k1/P-256) and pairing-friendly curve design (BLS12-381) for ZK/BLS.",
        "sciencepedia": [SP_ECC, SP_ECDLP],
    },
    ("t4-pubkey-ecc", "C2b"): {
        "background_zh": "1998 年 Boneh 与 Venkatesan 证明：对低公钥指数（如 e = 3）不存在代数直线程序能把 RSA 求根预言机转化为分解 N 的算法；“破译一般 RSA 是否严格等价于分解大整数”至今仍是开放猜想。",
        "background_en": "Boneh–Venkatesan (1998) proved algebraic straight-line reductions cannot turn low-exponent RSA breaking into factoring—leaving general RSA ⇔ Factoring equivalence an open conjecture.",
        "value_zh": "揭示全球部署数十年的 RSA 协议底层隐藏的核心理论悬案：我们知道分解能破 RSA，但仍未证明“不分解就不能破 RSA”。",
        "value_en": "Highlights the foundational open gap behind decades of global RSA deployment: factoring breaks RSA, yet the converse remains unproven.",
        "sciencepedia": [SP_RSA, SP_FACTOR, SP_NT_CRYPTO],
    },
    ("t4-pubkey-ecc", "C6"): {
        "background_zh": "以两大核心未解/未形式化命题为树根：① 开放猜想——Boneh–Venkatesan RSA 求根与大整数分解等价性问题；② 待形式化核心定理——co-CDH 假设下椭圆曲线 BLS 聚合签名的紧致 EUF-CMA 不可伪造归约（含 Shor 量子迁移边界 → T2）。",
        "background_en": "Anchors the tree in two concrete targets: the open Boneh–Venkatesan RSA–factoring equivalence conjecture and machine-checked tight EUF-CMA unforgeability for BLS pairing aggregate signatures under co-CDH.",
        "value_zh": "把抽象的经典公钥数论聚焦为可精确陈述、可分步形式化且直击现代安全协议极限的开放/待证主定理。",
        "value_en": "Focuses classical public-key mathematics onto concrete open and unformalized security theorems governing TLS, PKI, and consensus signatures.",
        "sciencepedia": [SP_NT_CRYPTO, SP_FACTOR, SP_ECDLP, SP_DIGSIG],
    },

    # ==================== T5 Sub-lemmas & Upgraded Root S6 ====================
    ("t5-sym-zk", "S0"): {
        "background_zh": "在有限域多项式环 𝔽_{q}[X] 上定义码率为 ρ = k/|D| 的 Reed–Solomon 码 RS[𝔽_{q}, D, ρ]，由非零多项式根数定理直接确立其达到 Singleton 极大距离 1 − ρ。",
        "background_en": "Defines Reed–Solomon codes RS[𝔽_{q}, D, ρ] over 𝔽_{q}[X] and proves they achieve the Singleton optimal relative distance 1 − ρ via polynomial root bounds.",
        "value_zh": "RS 码既是卫星通信、二维码与云存储纠删码的基石，更是几乎所有透明零知识证明（STARK / FRI / Brakedown）的编码骨架。",
        "value_en": "Underpins QR codes, cloud erasure coding, and the algebraic backbone of transparent zero-knowledge proofs (STARKs / FRI).",
        "sciencepedia": [SP_FINITE_FIELD, SP_PROOF_SYS],
    },
    ("t5-sym-zk", "S2a"): {
        "background_zh": "证明 AES 列混合（MixColumns）在 𝔽_{2}^{8} 上构成最大距离可分（MDS）矩阵，其分支数 B = min_{x≠0} (wt(x) + wt(Mx)) 严格达到理论极值 5。",
        "background_en": "Proves AES MixColumns is a Maximum Distance Separable (MDS) matrix over 𝔽_{2}^{8}, attaining the optimal branch number B = 5.",
        "value_zh": "保证任何单字节差分在 1 轮内立刻扩散至 4 字节，是 AES 宽轨迹定理与 Poseidon 算术化哈希抵抗统计攻击的关键杠杆。",
        "value_en": "Guarantees rapid multi-byte diffusion in a single round, powering both AES Wide Trail bounds and ZK-friendly Poseidon hash diffusion.",
        "sciencepedia": [SP_FINITE_FIELD, SP_PRF],
    },
    ("t5-sym-zk", "S3a"): {
        "background_zh": "基于抗碰撞哈希构建 Merkle 树向量承诺，证明敌手在 q 次预言机查询内伪造两份冲突开窗证明的概率受生日界 q^{2}/2^{n+1} 严格控制。",
        "background_en": "Builds Merkle-tree vector commitments from collision-resistant hashes, bounding equivocation advantage by the birthday bound q^{2}/2^{n+1}.",
        "value_zh": "STARK / FRI 每一轮低次多项式求值都靠 Merkle 树承诺固化，确保证明者无法在看到验证者随机挑战后事后篡改多项式。",
        "value_en": "Locks prover polynomials in every FRI/STARK round so a malicious prover cannot adaptively alter evaluations after seeing verifier challenges.",
        "sciencepedia": [SP_COMMIT, SP_HASH_COLL],
    },
    ("t5-sym-zk", "S5a"): {
        "background_zh": "结合三轮 Sigma 协议的特殊健全性（两条同承诺异挑战记录即可提取秘密见证）与 Lund–Fortnow–Karloff–Nisan 的 Sumcheck 多元求和检验协议（误差 ≤ νd/|𝔽|）。",
        "background_en": "Unifies 3-move Sigma special soundness (two accepting transcripts extract a witness) with the Sumcheck interactive proof (soundness error ≤ νd/|𝔽|).",
        "value_zh": "现代超快证明系统（HyperPlonk / Jolt / Binius / ArkLib）的核心交互引擎，把指数级求和检验压缩为线性验证开销。",
        "value_en": "Core interactive engine of modern ultra-fast provers (HyperPlonk, Jolt, Binius, ArkLib), compressing exponential sums into linear verification.",
        "sciencepedia": [SP_INTERACTIVE, SP_ZKP],
    },
    ("t5-sym-zk", "S4b"): {
        "background_zh": "FRI 协议通过随机线性组合把次数 d 的 Reed–Solomon 码字逐轮折半；Ben-Sasson 等证明相关一致性可达 Johnson 界 1 − √ρ，但能否推进至列表译码容量界 1 − ρ 仍是零知识核心开放猜想。",
        "background_en": "FRI folds Reed–Solomon codewords by random linear combinations; correlated agreement is proved up to the Johnson bound 1 − √ρ, while extending to capacity 1 − ρ remains a flagship open conjecture.",
        "value_zh": "直接决定以太坊 ZK-Rollup、RISC Zero / SP1 等零知识虚拟机所需的查询轮数、证明字节大小与真实安全比特数。",
        "value_en": "Directly determines query count, proof size, and concrete security bits in Ethereum ZK-Rollups and zkVMs (RISC Zero, SP1).",
        "sciencepedia": [SP_PROOF_SYS, SP_ZKP],
    },
    ("t5-sym-zk", "S6"): {
        "background_zh": "世界级密码学开放猜想与未形式化核心定理：在容量界邻近间隙（1 − ρ）下，结合抗碰撞海绵/Merkle 承诺、Schwartz–Zippel 与 Fiat–Shamir 编译，建立非交互 STARK 的紧致知识健全性（对接 Lean 4 ArkLib / VCVio）。",
        "background_en": "Flagship open conjecture & unformalized core theorem: establish tight knowledge soundness of Fiat–Shamir compiled STARKs up to the Reed–Solomon capacity proximity gap 1 − ρ, bridging ArkLib and VCVio in Lean 4.",
        "value_zh": "让“任意大规模计算与 AI 推理的透明、抗量子可验证性”从启发式安全参数跃升为 0-sorry 机检验真的数学定理。",
        "value_en": "Elevates transparent, post-quantum verifiable computation and verifiable AI from heuristic parameters to 0-sorry machine-checked theorems.",
        "sciencepedia": [SP_ZKP, SP_PROTOCOLS, SP_PROOF_SYS],
    },
}
