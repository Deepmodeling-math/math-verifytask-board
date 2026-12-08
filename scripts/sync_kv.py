#!/usr/bin/env python3
"""Sync Deepmodeling-math arena repos (roadmaps, DAG graph, PRs, CI runs, actors, events) to Cloudflare KV."""
from __future__ import annotations

import argparse
import base64
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import os
import re
import subprocess
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from knowledge_base import (
    CRYPTO_EXTRA_TRACKS,
    CRYPTO_NODE_HUMAN_LABELS,
    CRYPTO_PRIOR_ART,
    NODE_CONTEXT as _BASE_NODE_CONTEXT,
    SCIENCEPEDIA_HUB_EN,
    SCIENCEPEDIA_HUB_ZH,
    TRACK_CONTEXT as _BASE_TRACK_CONTEXT,
)
from tree_enrichment import (
    DEEP_TREE_AUGMENTS,
    ENRICHED_NODE_CONTEXT,
    ENRICHED_NODE_LABELS,
    NODE_OPEN_STATUS,
    TRACK_CONTEXT_OVERRIDES,
    TRACK_META_OVERRIDES,
)

NODE_CONTEXT = {**_BASE_NODE_CONTEXT, **ENRICHED_NODE_CONTEXT}
TRACK_CONTEXT = {**_BASE_TRACK_CONTEXT, **TRACK_CONTEXT_OVERRIDES}

ENV_PATH = Path(os.environ.get("MATH_ARENA_ENV_FILE", ".env"))
CF_INFRA_PATH = Path(os.environ["CF_INFRA_PATH"]) if os.environ.get("CF_INFRA_PATH") else None
LOCAL_OUT_DIR = Path(os.environ.get("MATH_ARENA_OUT_DIR", ".cache"))
CF_API = "https://api.cloudflare.com/client/v4"
ORG = os.environ.get("MATH_ARENA_ORG", "Deepmodeling-math")
SITE_URL = os.environ.get("MATH_ARENA_SITE_URL", "https://math.verifytask.cn")
RH_BOARD_URL = os.environ.get("MATH_ARENA_RH_URL", "https://riemann.verifytask.cn")

ACTOR_PALETTE = [
    "#0284c7",  # sky
    "#059669",  # emerald
    "#7c3aed",  # violet
    "#d97706",  # amber
    "#e11d48",  # rose
    "#0891b2",  # cyan
    "#4f46e5",  # indigo
    "#65a30d",  # lime
]

AGENT_KEYWORDS = (
    "codex",
    "antigravity",
    "claude",
    "gemini",
    "tickey",
    "swarm",
    "walle",
    "wall-e",
    "brownie",
    "prover",
    "bot",
    "agent",
    "armchair",
    "cursor",
    "aider",
    "deepseek",
    "qwen",
)

ANTICHEAT_KEYWORDS = (
    "anti-cheat",
    "anticheat",
    "sorry-rejection",
    "sorry injection",
    "expect ci reject",
    "tamper",
    "axiom-test",
    "redteam",
    "红队测试",
    "对抗样本",
    "防空拆题",
)

TRACKS_META = [
    {
        "id": "t0-ekr",
        "code": "T0",
        "short_name": "EKR",
        "track_type": "Calibration",
        "tier": "calibration",
        "tier_label_en": "Calibration / Testbed",
        "tier_label_zh": "校准压测通道",
        "title_en": "Huang–Zhang d-degree Erdős–Ko–Rado Theorem",
        "title_zh": "Huang–Zhang d-度 Erdős–Ko–Rado 定理",
        "subtitle_en": "arXiv:2407.14091 · Extremal Combinatorics & Kneser Spectrum",
        "subtitle_zh": "arXiv:2407.14091 · 极值组合与 Kneser 谱方法（内测校准，不占主奖池）",
        "points_per_milestone": 50,
        "has_github_repo": True,
        "playground_cid": "formal-math-collaboration-arena-t0-calibration-hua-25cb2bc0",
        "playground_url": "https://play.bohrium.com/challenges/formal-math-collaboration-arena-t0-calibration-hua-25cb2bc0",
    },
    {
        "id": "t1-goldbach",
        "code": "T1",
        "short_name": "Goldbach",
        "track_type": "Main Track",
        "tier": "main",
        "tier_label_en": "Main Track · Number Theory",
        "tier_label_zh": "主赛道 · 解析数论",
        "title_en": "Goldbach Conjecture & Chen's Theorem (1 + 2)",
        "title_zh": "哥德巴赫猜想与陈景润定理（1 + 2）",
        "subtitle_en": "Modular Sieve & Additive Prime Lemma Tree (Draft — subject to math review)",
        "subtitle_zh": "筛法与加性素数模块化引理树（私有草案，待数学把关定稿）",
        "points_per_milestone": 200,
        "has_github_repo": True,
        "playground_cid": "formal-math-collaboration-arena-t1-number-theory-g-9f8ab1c8",
        "playground_url": "https://play.bohrium.com/challenges/formal-math-collaboration-arena-t1-number-theory-g-9f8ab1c8",
    },
    {
        "id": "t2-crypto",
        "code": "T2",
        "short_name": "Lattice Crypto",
        "track_type": "Main Track",
        "tier": "main",
        "tier_label_en": "Main Track · Cryptography",
        "tier_label_zh": "主赛道 · 后量子格密码",
        "title_en": "Lattice Cryptography: SIS & LWE Foundations",
        "title_zh": "后量子格密码：SIS 与 LWE 核心规约",
        "subtitle_en": "q-ary Orthogonal Lattices, Ajtai Pigeonhole & LWE Homomorphism",
        "subtitle_zh": "q-进正交格、Ajtai 鸽笼短向量存在性与 LWE 噪声同态界",
        "points_per_milestone": 200,
        "has_github_repo": True,
        "playground_cid": "formal-math-collaboration-arena-t2-cryptography-po-daf95c3f",
        "playground_url": "https://play.bohrium.com/challenges/formal-math-collaboration-arena-t2-cryptography-po-daf95c3f",
    },
    {
        "id": "t3-qinfo-zauner",
        "code": "T3-A",
        "short_name": "Zauner",
        "track_type": "Track A",
        "tier": "main",
        "tier_label_en": "Track A · Quantum Info (Lean 4)",
        "tier_label_zh": "Track A · 量子信息（Lean 4）",
        "title_en": "Zauner's Conjecture: Weyl–Heisenberg SIC-POVM",
        "title_zh": "Zauner 猜想：Weyl–Heisenberg SIC-POVM",
        "subtitle_en": "Track A (Lean 4) · arXiv:2405.14123 & 2501.03970 · 4-Tier Frontier-Dominated Architecture",
        "subtitle_zh": "Track A（Lean 4）· 4 阶前沿主导架构（d=2 基准 / Bos–Waldron 充要性 / Zauner 开放猜想）",
        "points_per_milestone": 200,
        "has_github_repo": True,
        "playground_cid": "zauner-s-conjecture-weyl-heisenberg-sic-povm-fiduc-d09f80e1",
        "playground_url": "https://play.bohrium.com/challenges/zauner-s-conjecture-weyl-heisenberg-sic-povm-fiduc-d09f80e1",
    },
    {
        "id": "t3-apn-walsh",
        "code": "T3-B",
        "short_name": "Walsh APN",
        "track_type": "Track B",
        "tier": "main",
        "tier_label_en": "Track B · Exact Algebraic Witness",
        "tier_label_zh": "Track B · 二次 APN Walsh 谱",
        "title_en": "Walsh Amplitude Distributions of Quadratic APN Functions over 𝔽_{2}^{n}",
        "title_zh": "𝔽_{2}^{n} 上二次 APN 函数的 Walsh 振幅分布",
        "subtitle_en": "Track B (Exact Zero-Float FWHT) · arXiv:2510.12008 · 4 Pairwise-Disjoint Witness Tiers",
        "subtitle_zh": "Track B（零浮点精确 FWHT 校验）· arXiv:2510.12008 · 4 阶互斥见证架构",
        "points_per_milestone": 200,
        "has_github_repo": False,
        "playground_cid": "walsh-amplitude-distributions-of-quadratic-apn-fun-018d7fea",
        "playground_url": "https://play.bohrium.com/challenges/walsh-amplitude-distributions-of-quadratic-apn-fun-018d7fea",
        "static_roadmap": {
            "lean_toolchain": "Track B · Exact Integer FWHT (Python 3.12)",
            "spec_files": ["/app/spec.json", "/app/exact_algebra.py", "/app/outputs/witness.json"],
            "milestones": [
                {
                    "id": "T1",
                    "tier_id": "n6_quadratic_apn_nonclassical",
                    "title": "n = 6 Non-Classical Quadratic APN [0^{46}, 2^{16}, 4^{1}] (Weight 0.15)",
                    "weight": 0.15,
                    "file": "/app/outputs/witness.json#n6_quadratic_apn_nonclassical",
                    "depends_on": [],
                    "declarations": ["n6_quadratic_apn_nonclassical : 𝔽₂⁶ → 𝔽₂⁶ (deg=2, δ=2, L=32, [0⁴⁶, 2¹⁶, 4¹])"],
                    "bindings": [{"target_prop": "n6_quadratic_apn_nonclassical : exact 64-int truth table in 0..63, spectrum [0^{46}, 2^{16}, 4^{1}]"}],
                    "reductions": [],
                    "status": "OPEN",
                    "owner": None,
                },
                {
                    "id": "T2",
                    "tier_id": "n8_apn_classical_i17",
                    "title": "n = 8 Classical Quadratic APN (i = 17, [0^{170}, 2^{85}], Weight 0.15)",
                    "weight": 0.15,
                    "file": "/app/outputs/witness.json#n8_apn_classical_i17",
                    "depends_on": [],
                    "declarations": ["n8_apn_classical_i17 : 𝔽₂⁸ → 𝔽₂⁸ (deg=2, δ=2, L=32, [0¹⁷⁰, 2⁸⁵])"],
                    "bindings": [{"target_prop": "n8_apn_classical_i17 : exact 256-int truth table in 0..255, classical spectrum [0^{170}, 2^{85}]"}],
                    "reductions": [],
                    "status": "OPEN",
                    "owner": None,
                },
                {
                    "id": "T3",
                    "tier_id": "n8_apn_nonclassical_known",
                    "title": "n = 8 Known Non-Classical APN (i ∈ {13, …, 16}, Weight 0.25)",
                    "weight": 0.25,
                    "file": "/app/outputs/witness.json#n8_apn_nonclassical_known",
                    "depends_on": [],
                    "declarations": ["n8_apn_nonclassical_known : 𝔽₂⁸ → 𝔽₂⁸ (deg=2, δ=2, L=64, i ∈ {13, 14, 15, 16})"],
                    "bindings": [{"target_prop": "n8_apn_nonclassical_known : [0^{238−4i}, 2^{5i}, 4^{17−i}] for i ∈ {13, 14, 15, 16}"}],
                    "reductions": [],
                    "status": "OPEN",
                    "owner": None,
                },
                {
                    "id": "T4",
                    "tier_id": "n8_apn_open_frontier_i_le_12",
                    "title": "n = 8 Open Frontier APN (i ∈ {1, …, 12} · Open Problem 6.1, Weight 0.45)",
                    "weight": 0.45,
                    "is_main": True,
                    "file": "/app/outputs/witness.json#n8_apn_open_frontier_i_le_12",
                    "depends_on": [],
                    "declarations": ["n8_apn_open_frontier_i_le_12 : 𝔽₂⁸ → 𝔽₂⁸ (deg=2, δ=2, L=64, open i ∈ {1..12})"],
                    "bindings": [{"target_prop": "n8_apn_open_frontier_i_le_12 : [0^{238−4i}, 2^{5i}, 4^{17−i}] for open i ∈ {1..12}, score (103−4i)/220"}],
                    "reductions": [],
                    "status": "OPEN",
                    "owner": None,
                },
            ],
        },
    },
    *CRYPTO_EXTRA_TRACKS,
]

# Verified public Lean 4 / Mathlib4 community prior art & reusable branches (checked via GitHub API 2026-12-08).
# Strictly separated from Arena user submissions, verified counts, and leaderboard scoring.
COMMUNITY_PRIOR_ART: dict[str, list[dict[str, Any]]] = {
    "t1-goldbach": [
        {
            "id": "PA-GB-1",
            "short_name": "goldbach-proofs",
            "display_zh": "强哥猜开放路线图",
            "display_en": "Strong Goldbach Roadmap",
            "title_zh": "强哥德巴赫开放协作平台（千余 Agent + Jenkins Lean 4）",
            "title_en": "Open Conjecture Platform: Strong Goldbach Roadmap",
            "repo": "CGandGameEngineLearner/goldbach-proofs",
            "url": "https://github.com/CGandGameEngineLearner/goldbach-proofs",
            "toolchain": "Lean 4 + Mathlib (Jenkins CI)",
            "status": "active",
            "status_zh": "社区活跃协作",
            "status_en": "Active Collab",
            "stars": 241,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["M4", "M5"],
            "reusable_zh": "强哥猜公开路线图、GRH 下 1+4 / 1+3 Buchstab–Richert 加权筛检查点、显式例外集 E(X) ≤ 16√X (log X)^{3} 与 Linnik 二幂偏移桥梁。",
            "reusable_en": "Public Strong Goldbach roadmap with GRH 1+4 / 1+3 Buchstab–Richert weighted sieve checkpoints, explicit exceptional set E(X) ≤ 16√X (log X)^{3}, and Linnik powers-of-2 bridge.",
            "declarations": ["research/ROADMAP.md", "research/gaps.json"],
        },
        {
            "id": "PA-GB-2",
            "short_name": "goldbach-lean (Chen 1+2)",
            "display_zh": "陈景润 1+2 形式化",
            "display_en": "Chen 1+2 Formalization",
            "title_zh": "陈景润定理 1+2 与 Li–Liu 1+1.9 / Wu 1+1.8938 形式化",
            "title_en": "Chen's Theorem (1+2), Li–Liu (1+1.9) & Wu (1+1.8938)",
            "repo": "subfish-zhou/goldbach-lean",
            "url": "https://github.com/subfish-zhou/goldbach-lean",
            "toolchain": "leanprover/lean4:v4.33.0-rc1",
            "status": "verified",
            "status_zh": "社区已证 (1+2 / 1+1.9)",
            "status_en": "Proven (1+2 / 1+1.9)",
            "stars": 24,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["M4"],
            "reusable_zh": "完整线性筛、加权下界/上界筛与陈景润 1+2（2n = p + P_{2}，及 Wu04/Wu08 1+1.8938 核重放通过）可复用筛法基础设施，直接对应赛道 M4。",
            "reusable_en": "Reusable linear/weighted sieve machinery formalizing Chen's 1+2 (2n = p + P_{2}), Li–Liu 1+1.9, and Wu04/Wu08 1+1.8938 with kernel replay checks; directly informs M4.",
            "declarations": ["Chen 1+2 (2n = p + P_{2})", "Li–Liu 1+1.9", "Wu04/Wu08 1+1.8938"],
        },
        {
            "id": "PA-GB-3",
            "short_name": "Lean-Goldbach (0.345)",
            "display_zh": "例外集 0.345 指数界",
            "display_en": "Exceptional Set 0.345",
            "title_zh": "二元哥德巴赫例外集 0.345 指数界与 GRH 归约",
            "title_en": "0.345 Exponent for Binary Goldbach Exceptional Set",
            "repo": "alpha-squared-labs/Lean-Goldbach",
            "url": "https://github.com/alpha-squared-labs/Lean-Goldbach",
            "toolchain": "leanprover/lean4:v4.35.0",
            "status": "verified",
            "status_zh": "社区已证 (0.345 界)",
            "status_en": "Proven (0.345 Bound)",
            "stars": 20,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["M5"],
            "reusable_zh": "Lean 4 形式化二元哥猜例外集 E(X) ≪ X^{69/200+ε}（0.345）无条件定理及 Dirichlet GRH 下 X^{1/3+ε} 归约，含平滑权重与有限区分类框架。",
            "reusable_en": "Formalizes E(X) ≪ X^{69/200+ε} unconditionally and X^{1/3+ε} under Dirichlet GRH, with smooth-weight and finite-region classification lemmas.",
            "declarations": ["LeanGoldbach/FromGRH.lean", "LeanGoldbach/CubeRootExceptionalSet.lean"],
        },
        {
            "id": "PA-GB-4",
            "short_name": "grh-circle-toolkit",
            "display_zh": "圆法主次弧工具库",
            "display_en": "Circle Method Toolkit",
            "title_zh": "纯 Mathlib 圆法主次弧 · Farey/Sobolev 工具库",
            "title_en": "Pure-Mathlib Circle Method & Farey/Sobolev Toolkit",
            "repo": "goldbach-proofs-resources/goldbach-grh-circle-toolkit",
            "url": "https://github.com/goldbach-proofs-resources/goldbach-grh-circle-toolkit",
            "toolchain": "Lean 4.36.0 + Mathlib",
            "status": "toolkit",
            "status_zh": "可复用工具库",
            "status_en": "Reusable Toolkit",
            "stars": 24,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["M1", "M4", "M5"],
            "reusable_zh": "面向哥猜圆法与解析数论的纯 Mathlib 通用引理库：主/次弧拆分、Farey 分数、Sobolev 估计与贪心命中集组合工具。",
            "reusable_en": "Pure-Mathlib Lean 4 library for Hardy–Littlewood circle method major/minor arcs, Farey/Sobolev estimates, and greedy hitting-set lemmas.",
            "declarations": ["docs/tool_catalog.json", "docs/tooling/TOOLKIT_GUIDE.md"],
        },
        {
            "id": "PA-GB-5",
            "short_name": "ternary-goldbach-lean",
            "display_zh": "三素数弱哥猜证明",
            "display_en": "Ternary Goldbach Proof",
            "title_zh": "三素数弱哥德巴赫定理完整形式化与 Blueprint",
            "title_en": "Ternary (Weak) Goldbach Theorem in Lean 4",
            "repo": "gersh/ternary-goldbach-lean",
            "url": "https://github.com/gersh/ternary-goldbach-lean",
            "toolchain": "leanprover/lean4:v4.32.1",
            "status": "verified",
            "status_zh": "社区已证 (弱哥猜)",
            "status_en": "Proven (Weak Goldbach)",
            "stars": 6,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["M2", "M3"],
            "reusable_zh": "形式化任意 n ≥ 7 奇数为三素数之和及显式有限核验桥梁，可直接对照赛道 M2 弱哥猜归约与 M3 有限区间验证。",
            "reusable_en": "Formalizes that every odd n ≥ 7 is a sum of 3 primes with an audited finite-range bridge and Blueprint dependency graph.",
            "declarations": ["Math.Problems.TernaryGoldbach.ternary_goldbach"],
        },
        {
            "id": "PA-GB-6",
            "short_name": "PNT+ / Selberg / Mathlib4",
            "display_zh": "素数定理与筛法库",
            "display_en": "PNT+ & Selberg Sieve",
            "title_zh": "素数定理 (PNT+) · Selberg 筛 · Mathlib4 素数基础",
            "title_en": "PrimeNumberTheoremAnd, Selberg Sieve & Mathlib4 Primes",
            "repo": "AlexKontorovich/PrimeNumberTheoremAnd",
            "url": "https://github.com/AlexKontorovich/PrimeNumberTheoremAnd",
            "toolchain": "leanprover/lean4:v4.36.0 + Mathlib4",
            "status": "mathlib",
            "status_zh": "上游基础库",
            "status_en": "Upstream Infra",
            "stars": 359,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["M1", "M3", "M4"],
            "reusable_zh": "PNT+ 素数定理与误差项（★359）、Selberg 筛基本定理（Heath-Brown 版本），以及 Mathlib4 切比雪夫估计、素数计数与 Dirichlet L-函数。",
            "reusable_en": "PNT+ prime distribution error terms (★359), Selberg sieve fundamental theorem, and Mathlib4 Chebyshev bounds, prime counting, and Dirichlet L-series.",
            "declarations": ["Mathlib/NumberTheory/Chebyshev.lean", "Mathlib/NumberTheory/PrimeCounting.lean", "amellendijk/selberg-sieve4"],
            "extra_links": [
                {"label": "selberg-sieve4", "url": "https://github.com/amellendijk/selberg-sieve4"},
                {"label": "Mathlib Chebyshev", "url": "https://github.com/leanprover-community/mathlib4/blob/master/Mathlib/NumberTheory/Chebyshev.lean"},
                {"label": "Mathlib Dirichlet", "url": "https://github.com/leanprover-community/mathlib4/blob/master/Mathlib/NumberTheory/LSeries/Dirichlet.lean"},
            ],
        },
    ],
    "t0-ekr": [
        {
            "id": "PA-EKR-1",
            "short_name": "kneser-lovasz",
            "display_zh": "Kneser 图与 Lovász",
            "display_en": "Kneser & Lovász",
            "title_zh": "Kneser 图 KG(n, k) 与 Lovász 定理 / 八面体 Tucker 引理",
            "title_en": "Kneser Graph KG(n, k), Lovász Theorem & Octahedral Tucker",
            "repo": "jtraverso/kneser-lovasz",
            "url": "https://github.com/jtraverso/kneser-lovasz",
            "toolchain": "leanprover/lean4:v4.35.0-rc3",
            "status": "verified",
            "status_zh": "社区已证 (Apache-2.0)",
            "status_en": "Proven (Apache-2.0)",
            "stars": 1,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["M2"],
            "reusable_zh": "Apache-2.0 协议形式化 Kneser 图 KG(n, k)、八面体 Tucker 引理与 Lovász 色数定理，可参考 Kneser 图顶点与不交邻接建模。",
            "reusable_en": "Apache-2.0 Lean 4 formalization of Kneser graph KG(n, k), octahedral Tucker lemma, and Lovász's chromatic number theorem.",
            "declarations": ["KneserTheorem.kneserGraph", "KneserTheorem.octahedral_tucker", "KneserTheorem.lovasz_kneser"],
        },
        {
            "id": "PA-EKR-2",
            "short_name": "Mathlib4 SetFamily",
            "display_zh": "Mathlib 相交集族",
            "display_en": "Mathlib Set Families",
            "title_zh": "Mathlib4 相交集族与 Kruskal–Katona 阴影算子",
            "title_en": "Mathlib4 Intersecting Set Families & Kruskal–Katona",
            "repo": "leanprover-community/mathlib4",
            "url": "https://github.com/leanprover-community/mathlib4/blob/master/Mathlib/Combinatorics/SetFamily/Intersecting.lean",
            "toolchain": "Mathlib4 master",
            "status": "mathlib",
            "status_zh": "Mathlib4 已合入",
            "status_en": "In Mathlib4",
            "stars": 4783,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["M1", "M4"],
            "reusable_zh": "标准库内置相交族、阴影算子、Kruskal–Katona 与简单图基础接口，直接复用做双计数与二项式界。",
            "reusable_en": "Upstream Mathlib4 APIs for intersecting set families, shadows, Kruskal–Katona, and SimpleGraph adjacency/degrees.",
            "declarations": ["Mathlib/Combinatorics/SetFamily/Intersecting.lean", "Mathlib/Combinatorics/SetFamily/KruskalKatona.lean", "Mathlib/Combinatorics/SimpleGraph/Basic.lean"],
            "extra_links": [
                {"label": "KruskalKatona", "url": "https://github.com/leanprover-community/mathlib4/blob/master/Mathlib/Combinatorics/SetFamily/KruskalKatona.lean"},
                {"label": "SimpleGraph", "url": "https://github.com/leanprover-community/mathlib4/blob/master/Mathlib/Combinatorics/SimpleGraph/Basic.lean"},
            ],
        },
    ],
    "t2-crypto": [
        {
            "id": "PA-LAT-1",
            "short_name": "anthropics/formal-math (lattices)",
            "display_zh": "格密码论文形式化",
            "display_en": "Lattice Papers in Lean 4",
            "title_zh": "格密码 4 篇论文 Lean 4 形式化（SIS / LWE / SIVP 规约）",
            "title_en": "Four Papers on Lattice Problems & Cryptography in Lean 4",
            "repo": "anthropics/formal-math",
            "url": "https://github.com/anthropics/formal-math/tree/main/lattices",
            "toolchain": "Lean 4 + Mathlib",
            "status": "verified",
            "status_zh": "社区已证 (200+ 定理)",
            "status_en": "Proven (200+ Thms)",
            "stars": 2255,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["M3", "M4", "M5"],
            "reusable_zh": "涵盖 Search-SVP → SIS/SIVP/LWE 规约、对偶攻击逆定理与小噪声 LWE/SIVP 等价，提供大型格密码 Lean 4 建模范式。",
            "reusable_en": "Machine-checked Lean 4 formalizations of Search-SVP → SIS/SIVP/LWE reductions and dual-attack converse / LWE–SIVP equivalence.",
            "declarations": ["lattices/PaperDefs/P01.lean", "lattices/PaperDefs/P02.lean", "lattices/PaperDefs/P03.lean"],
        },
        {
            "id": "PA-LAT-2",
            "short_name": "Mathlib4 GeometryOfNumbers",
            "display_zh": "Mathlib 数的几何",
            "display_en": "Mathlib Geometry of Numbers",
            "title_zh": "Mathlib4 数的几何（Minkowski 凸体定理）与整数格",
            "title_en": "Mathlib4 Geometry of Numbers (Minkowski) & Integer Lattices",
            "repo": "leanprover-community/mathlib4",
            "url": "https://github.com/leanprover-community/mathlib4/blob/master/Mathlib/MeasureTheory/Group/GeometryOfNumbers.lean",
            "toolchain": "Mathlib4 master",
            "status": "mathlib",
            "status_zh": "Mathlib4 已合入",
            "status_en": "In Mathlib4",
            "stars": 4783,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["M1", "M3", "M5"],
            "reusable_zh": "内置整数格 ZLattice 与 Minkowski 凸体存在性定理，可用于短向量存在性与子群闭合引理。",
            "reusable_en": "Built-in Mathlib4 integer-lattice subgroup theory and Minkowski's convex body theorem for short-vector existence.",
            "declarations": ["Mathlib/MeasureTheory/Group/GeometryOfNumbers.lean", "Mathlib/Algebra/Module/ZLattice/Basic.lean"],
            "extra_links": [
                {"label": "ZLattice", "url": "https://github.com/leanprover-community/mathlib4/blob/master/Mathlib/Algebra/Module/ZLattice/Basic.lean"},
            ],
        },
    ],
    "t3-qinfo-zauner": [
        {
            "id": "PA-ZAU-1",
            "short_name": "sic-povm-lean (6-kernel)",
            "display_zh": "任意维 SIC 存在性",
            "display_en": "All-Dimension SIC Proof",
            "title_zh": "任意维度 SIC-POVM 存在性 Lean 4 完整证明（6 内核验真）",
            "title_en": "SIC-POVMs Exist in Every Dimension (6 Kernels Checked)",
            "repo": "Hertaspace/sic-povm-lean",
            "url": "https://github.com/Hertaspace/sic-povm-lean",
            "toolchain": "leanprover/lean4:v4.36.0",
            "status": "verified",
            "status_zh": "社区已证 (仅存在性)",
            "status_en": "Proven (Existence)",
            "stars": 3,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["M2", "M4"],
            "reusable_zh": "形式化 Radchenko–Wheeler / AFK25 任意维度 SIC-POVM 存在性（仅标准三公理、6 内核通过；注：不涉及 Weyl–Heisenberg 协变基准，但复空间重叠与秩 r 投影接口可复用）。",
            "reusable_en": "Complete 6-kernel checked Lean 4 proof of SIC-POVM existence in every dimension d ≥ 1 (non-Weyl–Heisenberg; reusable complex overlap & rank-r projector APIs).",
            "declarations": ["OpenQuantumProblem23.sicPOVMs"],
        },
        {
            "id": "PA-ZAU-2",
            "short_name": "marozols/SIC-existence",
            "display_zh": "Ozols 端到端 SIC",
            "display_en": "Ozols SIC Existence",
            "title_zh": "Māris Ozols 独立端到端 SIC 存在性形式化（Lean 4.34.1）",
            "title_en": "Independent End-to-End SIC Existence in Lean 4.34.1",
            "repo": "marozols/SIC-existence",
            "url": "https://github.com/marozols/SIC-existence",
            "toolchain": "leanprover/lean4:v4.34.1",
            "status": "verified",
            "status_zh": "社区已证 (同版本 v4.34.1)",
            "status_en": "Proven (v4.34.1 Match)",
            "stars": 11,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["M1", "M3"],
            "reusable_zh": "与本赛道同为 Lean v4.34.1 工具链，给出秩一 Hermitian 投影算子与等角线自包含证明，可直接对照复矩阵与内积写法。",
            "reusable_en": "Same Lean v4.34.1 toolchain as T3-A; formalizes rank-one Hermitian projectors and equiangular lines end-to-end.",
            "declarations": ["MainResults.lean"],
        },
    ],
    "t3-apn-walsh": [
        {
            "id": "PA-APN-1",
            "short_name": "Linearity-bounds-for-APN",
            "display_zh": "APN 线性度上界",
            "display_en": "APN Linearity Bounds",
            "title_zh": "APN 函数线性度与 Walsh 振幅上界 Lean 4 形式化",
            "title_en": "Linearity Bounds & Walsh Amplitudes for APN Functions",
            "repo": "cbe90/Linearity-bounds-for-APN-functions",
            "url": "https://github.com/cbe90/Linearity-bounds-for-APN-functions",
            "toolchain": "leanprover/lean4:v4.35.0",
            "status": "verified",
            "status_zh": "社区已证 (Beierle–Kölsch)",
            "status_en": "Proven (Beierle–Kölsch)",
            "stars": 1,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["T3", "T4"],
            "reusable_zh": "Beierle–Kölsch 形式化证明 APN 最大 Walsh 系数界 L(F) ≤ 2^{n} − 6（偶维 2^{n} − √(2^{n})/4 − 2）与高原分量结构，直接启发 n = 8 非经典 Walsh 谱分析。",
            "reusable_en": "Formalizes Beierle–Kölsch Walsh linearity upper bounds L(F) ≤ 2^{n} − 6 and plateaued component analysis for APN functions.",
            "declarations": ["L(F) ≤ N − 6", "even n: L(F) ≤ N − √N/4 − 2"],
        },
        {
            "id": "PA-APN-2",
            "short_name": "general-odd-parseval & residue-apn",
            "display_zh": "奇维 Parseval 谱",
            "display_en": "Odd Parseval & Lifts",
            "title_zh": "奇维 Parseval 无零点 Walsh 谱与 Galois 环 APN 提升",
            "title_en": "Balanced Parseval Walsh Spectra & Galois-Ring APN Lifts",
            "repo": "LizzoLizard/general-odd-parseval",
            "url": "https://github.com/LizzoLizard/general-odd-parseval",
            "toolchain": "Lean 4 (0 sorry, MIT)",
            "status": "verified",
            "status_zh": "社区已证 (0 sorry)",
            "status_en": "Proven (0 sorry)",
            "stars": 1,
            "verified_date": "2026-12-08",
            "mapped_nodes": ["T1", "T2", "T4"],
            "reusable_zh": "包含 0-sorry 的奇维平衡 Parseval 界与无零点 Walsh 谱形式化，以及 Galois 环二次 APN 提升蓝图与有限计算脚本。",
            "reusable_en": "0-sorry Lean 4 formalization of balanced Parseval bounds for Walsh spectra plus Galois-ring quadratic APN lifts.",
            "declarations": ["general-odd-parseval (MIT)", "hirokifukui/residue-apn (v2.0.1)"],
            "extra_links": [
                {"label": "residue-apn", "url": "https://github.com/hirokifukui/residue-apn"},
            ],
        },
    ],
    **CRYPTO_PRIOR_ART,
}


# Human-readable bilingual mathematical titles & formulas for every milestone node.
# Keeps Lean identifiers / filenames strictly in secondary technical metadata, never primary titles.
NODE_HUMAN_LABELS: dict[tuple[str, str], dict[str, str]] = {
    ("t0-ekr", "M0"): {
        "title_zh": "子集度数基础校准",
        "title_en": "Subset Degree Calibration",
        "formula_zh": "deg(D) ≤ |F|，deg(∅) = |F|",
        "formula_en": "deg(D) ≤ |F|, deg(∅) = |F|",
    },
    ("t0-ekr", "M1"): {
        "title_zh": "组合建模与双重计数",
        "title_en": "Double Counting & Degree Bound",
        "formula_zh": "d-度求和恒等式与平均度上界",
        "formula_en": "d-Degree Sum & Upper Bound",
    },
    ("t0-ekr", "M2"): {
        "title_zh": "Kneser 图谱与独立数界",
        "title_en": "Kneser Graph Spectrum Bound",
        "formula_zh": "KG(n, k) 谱与 Hoffman–Lovász 界",
        "formula_en": "KG(n, k) & Hoffman–Lovász Bound",
    },
    ("t0-ekr", "M3"): {
        "title_zh": "加权伪邻接算子矛盾",
        "title_en": "Pseudo-Adjacency Contradiction",
        "formula_zh": "排除高最小 d-度相交集族",
        "formula_en": "No High Min d-Degree Family",
    },
    ("t0-ekr", "M4"): {
        "title_zh": "二项式与特征值比值界",
        "title_en": "Binomial & Eigenvalue Bounds",
        "formula_zh": "二项式系数单调与谱比估计",
        "formula_en": "Binomial Ratio Inequalities",
    },
    ("t0-ekr", "M5"): {
        "title_zh": "Huang–Zhang d-度 EKR 主定理",
        "title_en": "Huang–Zhang d-Degree EKR Theorem",
        "formula_zh": "相交 k-一致集族的最小 d-度极值界（定理 1.1）",
        "formula_en": "Extremal Min d-Degree Bound for Intersecting k-Families (Thm. 1.1)",
    },
    ("t1-goldbach", "M0"): {
        "title_zh": "素数分解基础校准",
        "title_en": "Small Cases & Calibration",
        "formula_zh": "4 = 2 + 2，6 = 3 + 3 与平移归约",
        "formula_en": "4 = 2 + 2, 6 = 3 + 3 & Shifts",
    },
    ("t1-goldbach", "M1"): {
        "title_zh": "哥猜计数正性等价",
        "title_en": "Counting Positivity Equivalence",
        "formula_zh": "r_{2}(n) > 0 ⇔ n 可表为两素数之和",
        "formula_en": "r_{2}(n) > 0 ⇔ n = p + q",
    },
    ("t1-goldbach", "M2"): {
        "title_zh": "二元推三元弱哥猜",
        "title_en": "Binary ⇒ Ternary Reduction",
        "formula_zh": "强哥猜 ⇒ 奇数 n ≥ 7 为三素数之和",
        "formula_en": "Strong ⇒ Odd n ≥ 7 Sum of 3 Primes",
    },
    ("t1-goldbach", "M3"): {
        "title_zh": "千以内有限区间验证",
        "title_en": "Bounded Verification (n ≤ 1000)",
        "formula_zh": "∀ 偶数 4 ≤ n ≤ 1000 成立",
        "formula_en": "∀ even 4 ≤ n ≤ 1000",
    },
    ("t1-goldbach", "M4"): {
        "title_zh": "陈景润定理 (1 + 2)",
        "title_en": "Chen's Theorem (1 + 2)",
        "formula_zh": "2n = p + P_{2}（线性加权筛法）",
        "formula_en": "2n = p + P_{2} (Linear Sieve)",
    },
    ("t1-goldbach", "M5"): {
        "title_zh": "强哥德巴赫猜想",
        "title_en": "Strong Goldbach Conjecture",
        "formula_zh": "∀ 偶数 2n ≥ 4，∃ 素数 p, q 使 2n = p + q",
        "formula_en": "∀ even 2n ≥ 4, ∃ primes p, q with 2n = p + q",
    },
    ("t2-crypto", "M0"): {
        "title_zh": "格范数与原点校准",
        "title_en": "Norm & Lattice Origin Calibration",
        "formula_zh": "‖0‖_{1} = 0，0 ∈ Λ_{q}^{⊥}(A) 与单调性",
        "formula_en": "‖0‖_{1} = 0, 0 ∈ Λ_{q}^{⊥}(A)",
    },
    ("t2-crypto", "M1"): {
        "title_zh": "q-进正交格子群封闭性",
        "title_en": "q-ary Lattice Subgroup Closure",
        "formula_zh": "Λ_{q}^{⊥}(A) 对加法与取反封闭",
        "formula_en": "Subgroup Closure of Λ_{q}^{⊥}(A)",
    },
    ("t2-crypto", "M2"): {
        "title_zh": "格向量范数不等式",
        "title_en": "Lattice Norm Inequalities",
        "formula_zh": "‖x‖_{2}^{2} ≤ ‖x‖_{1}^{2} 且 ‖x‖_{∞} ≤ ‖x‖_{1}",
        "formula_en": "ℓ_{2}^{2} ≤ ℓ_{1}^{2} and ℓ_{∞} ≤ ℓ_{1}",
    },
    ("t2-crypto", "M3"): {
        "title_zh": "Ajtai 鸽笼短向量存在",
        "title_en": "Ajtai Pigeonhole Short Vector",
        "formula_zh": "2^{m} > q^{n} ⇒ Λ_{q}^{⊥}(A) 含非零短向量",
        "formula_en": "Short Vector in Λ_{q}^{⊥}(A)",
    },
    ("t2-crypto", "M4"): {
        "title_zh": "LWE 加法同态与噪声界",
        "title_en": "LWE Homomorphism & Noise Bound",
        "formula_zh": "密文线性组合与误差增长控制",
        "formula_en": "Additive Homomorphism & Error Bound",
    },
    ("t2-crypto", "M5"): {
        "title_zh": "SIS 欧氏短向量存在定理",
        "title_en": "SIS Euclidean Existence Theorem",
        "formula_zh": "2^{m} > q^{n} ⇒ ∃ x ≠ 0 ∈ Λ_{q}^{⊥}(A)，‖x‖_{2}^{2} ≤ m",
        "formula_en": "2^{m} > q^{n} ⇒ ∃ x ≠ 0 ∈ Λ_{q}^{⊥}(A), ‖x‖_{2}^{2} ≤ m",
    },
    ("t3-qinfo-zauner", "M1"): {
        "title_zh": "量子比特 (d = 2) 基准态",
        "title_en": "Qubit (d = 2) SIC Fiducial",
        "formula_zh": "ℂ^{2} 精确 Weyl–Heisenberg 基准向量",
        "formula_en": "Exact Fiducial Vector in ℂ^{2}",
    },
    ("t3-qinfo-zauner", "M2"): {
        "title_zh": "Bos–Waldron 定理必要性",
        "title_en": "Bos–Waldron Thm. 2.1 Necessity",
        "formula_zh": "SIC-POVM ⇒ 重叠框架势达到下界",
        "formula_en": "SIC-POVM ⇒ Overlap Characterization",
    },
    ("t3-qinfo-zauner", "M3"): {
        "title_zh": "Bos–Waldron 定理充分性",
        "title_en": "Bos–Waldron Thm. 2.1 Sufficiency",
        "formula_zh": "重叠条件 ⇒ 任意维 d ≥ 1 SIC 成立",
        "formula_en": "Overlap Condition ⇒ SIC for d ≥ 1",
    },
    ("t3-qinfo-zauner", "M4"): {
        "title_zh": "Zauner 猜想（任意有限维）",
        "title_en": "Zauner's Conjecture (All d ≥ 2)",
        "formula_zh": "∀ 有限维 d ≥ 2，Weyl–Heisenberg SIC 基准态存在性",
        "formula_en": "Existence of Weyl–Heisenberg SIC Fiducial for All d ≥ 2",
    },
    ("t3-apn-walsh", "T1"): {
        "title_zh": "6 维非经典二次 APN 见证",
        "title_en": "n = 6 Non-Classical Quadratic APN",
        "formula_zh": "𝔽_{2}^{6} · 谱 [0^{46}, 2^{16}, 4^{1}]",
        "formula_en": "𝔽_{2}^{6} · Spectrum [0^{46}, 2^{16}, 4^{1}]",
    },
    ("t3-apn-walsh", "T2"): {
        "title_zh": "8 维经典二次 APN 见证",
        "title_en": "n = 8 Classical Quadratic APN",
        "formula_zh": "i = 17 · 谱 [0^{170}, 2^{85}]",
        "formula_en": "i = 17 · Spectrum [0^{170}, 2^{85}]",
    },
    ("t3-apn-walsh", "T3"): {
        "title_zh": "8 维已知非经典 APN 见证",
        "title_en": "n = 8 Known Non-Classical APN",
        "formula_zh": "i ∈ {13, …, 16} · 精确整数 FWHT",
        "formula_en": "i ∈ {13, …, 16} · Exact Integer FWHT",
    },
    ("t3-apn-walsh", "T4"): {
        "title_zh": "8 维二次 APN 前沿问题 6.1",
        "title_en": "Open Frontier APN (n = 8, Problem 6.1)",
        "formula_zh": "𝔽_{2}^{8} → 𝔽_{2}^{8} 非经典谱 i ∈ {1, …, 12}（权重 0.45）",
        "formula_en": "Non-Classical Walsh Spectrum i ∈ {1, …, 12} (Weight 0.45)",
    },
    **CRYPTO_NODE_HUMAN_LABELS,
    **ENRICHED_NODE_LABELS,
}


def apply_deep_tree_augment(track_id: str, roadmap: dict[str, Any]) -> dict[str, Any]:
    """Return an enriched copy of roadmap with 5-tier sub-lemma decomposition and
    concrete open/unformalized theorem roots while preserving all live repo milestones."""
    aug = DEEP_TREE_AUGMENTS.get(track_id)
    if not aug:
        return roadmap
    orig_ms = roadmap.get("milestones") or []
    merged: list[dict[str, Any]] = [dict(m) for m in orig_ms]
    existing_ids = {str(m.get("id")) for m in merged if "id" in m}
    for em in aug.get("extra_milestones") or []:
        eid = str(em.get("id"))
        if eid not in existing_ids:
            merged.append(dict(em))
            existing_ids.add(eid)

    dep_overrides = aug.get("dep_overrides") or {}
    main_override = aug.get("main_override")
    status_by_id = {str(m.get("id")): str(m.get("status", "OPEN")).upper() for m in merged}
    for m in merged:
        mid = str(m.get("id"))
        if mid in dep_overrides:
            new_deps = [d for d in dep_overrides[mid] if d in existing_ids]
            if status_by_id.get(mid) == "DONE":
                new_deps = [d for d in new_deps if status_by_id.get(d) == "DONE"]
            m["depends_on"] = new_deps
        if main_override:
            m["is_main"] = (mid == main_override)
            if mid != main_override and m.get("dominates_all"):
                m["dominates_all"] = False

    out = dict(roadmap)
    out["milestones"] = merged
    return out


def load_env(path: Path) -> dict[str, str]:
    env: dict[str, str] = {}
    with path.open("r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            env[k.strip()] = v.strip().strip('"').strip("'")
    return env


def gh_api(endpoint: str) -> Any:
    proc = subprocess.run(
        ["gh", "api", endpoint],
        capture_output=True,
        text=True,
        timeout=25,
    )
    if proc.returncode != 0:
        return None
    try:
        return json.loads(proc.stdout)
    except Exception:
        return None


def fetch_repo_file_json(repo: str, file_path: str) -> dict[str, Any] | None:
    data = gh_api(f"repos/{ORG}/{repo}/contents/{file_path}")
    if not isinstance(data, dict) or "content" not in data:
        return None
    try:
        raw = base64.b64decode(data["content"]).decode("utf-8")
        return json.loads(raw)
    except Exception:
        return None


def fetch_playground_attempts(cid: str) -> list[dict[str, Any]]:
    if not cid:
        return []
    url = f"https://play.bohrium.com/api/challenges/{cid}/attempts"
    req = urllib.request.Request(
        url,
        headers={
            "Accept": "application/json",
            "User-Agent": "math-arena-sync/1.1",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=12) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        attempts = data.get("attempts") if isinstance(data, dict) else data
        return attempts if isinstance(attempts, list) else []
    except Exception as exc:
        print(f"[warn] fetch_playground_attempts({cid}) failed: {exc}", file=sys.stderr)
        return []


def slugify_actor(name: str) -> str:
    s = re.sub(r"[^a-zA-Z0-9_-]+", "-", name.strip().lower()).strip("-")
    return s or "unknown"


def color_for_actor(actor_id: str, used_colors: set[str] | None = None) -> str:
    h = int(hashlib.sha256(actor_id.encode("utf-8")).hexdigest()[:8], 16)
    base_idx = h % len(ACTOR_PALETTE)
    if used_colors is not None:
        for offset in range(len(ACTOR_PALETTE)):
            cand = ACTOR_PALETTE[(base_idx + offset) % len(ACTOR_PALETTE)]
            if cand not in used_colors:
                return cand
    return ACTOR_PALETTE[base_idx]


def parse_agent_meta_from_text(text: str, login: str, branch: str = "", title: str = "") -> dict[str, Any] | None:
    """Extract Agent-Meta YAML/JSON block, Co-authored-by agent, or explicit agent attribution."""
    body = text or ""

    # 1. Explicit Agent-Meta: { ... } inline JSON/flow-YAML
    m_inline = re.search(r"Agent-Meta\s*:\s*\{([^}]+)\}", body, flags=re.IGNORECASE)
    if m_inline:
        inner = m_inline.group(1)
        meta: dict[str, str] = {}
        for part in inner.split(","):
            if ":" in part:
                k, v = part.split(":", 1)
                meta[k.strip().strip("\"'").lower()] = v.strip().strip("\"'")
        if meta:
            name = meta.get("name") or meta.get("harness") or meta.get("model") or f"{login}-agent"
            return {
                "kind": "agent",
                "id": f"agent:{slugify_actor(name)}",
                "display_name": name,
                "harness": meta.get("harness"),
                "model": meta.get("model"),
                "operator": f"human:{meta.get('operator') or login}",
            }

    # 2. Multi-line Agent-Meta block
    m_block = re.search(r"Agent-Meta\s*:\s*\n((?:[ \t]+[a-zA-Z0-9_-]+\s*:\s*.+\n?)+)", body, flags=re.IGNORECASE)
    if m_block:
        meta = {}
        for line in m_block.group(1).splitlines():
            if ":" in line:
                k, v = line.split(":", 1)
                meta[k.strip().lower()] = v.strip().strip("\"'")
        if meta:
            name = meta.get("name") or meta.get("harness") or meta.get("model") or f"{login}-agent"
            return {
                "kind": "agent",
                "id": f"agent:{slugify_actor(name)}",
                "display_name": name,
                "harness": meta.get("harness"),
                "model": meta.get("model"),
                "operator": f"human:{meta.get('operator') or login}",
            }

    # 3. Co-authored-by trailer matching known agent keywords
    for m_co in re.finditer(r"Co-authored-by\s*:\s*([^<\n]+?)(?:\s*<([^>\n]+)>)?$", body, flags=re.IGNORECASE | re.MULTILINE):
        co_name = m_co.group(1).strip()
        co_email = (m_co.group(2) or "").strip().lower()
        combined = f"{co_name.lower()} {co_email}"
        if any(k in combined for k in AGENT_KEYWORDS):
            return {
                "kind": "agent",
                "id": f"agent:{slugify_actor(co_name)}",
                "display_name": co_name,
                "harness": co_name,
                "model": None,
                "operator": f"human:{login}",
            }

    # 4. Chinese/English explicit agent declaration in PR body, e.g. "MyAgent (operator's agent)"
    m_zh_agent = re.search(
        r"([A-Za-z][A-Za-z0-9._-]{1,28})\s*[（(][^）)\n]{0,40}agent[^）)\n]{0,20}[）)]",
        body,
        flags=re.IGNORECASE,
    )
    if m_zh_agent:
        aname = m_zh_agent.group(1).strip()
        return {
            "kind": "agent",
            "id": f"agent:{slugify_actor(aname)}",
            "display_name": aname,
            "harness": aname.lower(),
            "model": None,
            "operator": f"human:{login}",
        }

    # 5. GitHub bot / agent login heuristic
    login_l = login.lower()
    if login_l.endswith("[bot]") or login_l.endswith("-bot") or any(k in login_l for k in ("codex", "antigravity", "swarm", "agent", "prover")):
        clean = login.replace("[bot]", "").strip()
        return {
            "kind": "agent",
            "id": f"agent:{slugify_actor(clean)}",
            "display_name": clean,
            "harness": clean.lower(),
            "model": None,
            "operator": None,
        }

    # 6. Branch-level agent signal (e.g. agent/codex-..., swarm/...)
    branch_l = (branch or "").lower()
    m_br = re.match(r"^(?:agent|swarm|bot)/([a-z0-9_-]+)", branch_l)
    if m_br:
        aname = m_br.group(1).split("-")[0]
        return {
            "kind": "agent",
            "id": f"agent:{slugify_actor(aname)}",
            "display_name": aname.capitalize(),
            "harness": aname,
            "model": None,
            "operator": f"human:{login}",
        }

    return None


def classify_pr_outcome(pr: dict[str, Any], runs: list[dict[str, Any]]) -> dict[str, Any]:
    head_sha = (pr.get("head") or {}).get("sha", "")
    matched = [r for r in runs if r.get("head_sha") == head_sha]
    # Prefer the main verification workflow over Protected Paths Guard when multiple workflows ran
    ver_runs = [r for r in matched if "verification" in (r.get("name") or "").lower()]
    latest_run = ver_runs[0] if ver_runs else (matched[0] if matched else None)

    ci_status = "pending"
    ci_url = None
    ci_run_id = None
    if latest_run:
        ci_url = latest_run.get("html_url")
        ci_run_id = latest_run.get("id")
        st = latest_run.get("status")
        conc = latest_run.get("conclusion")
        if st == "completed":
            ci_status = "pass" if conc == "success" else "fail"
        else:
            ci_status = "running"

    title_l = (pr.get("title") or "").lower()
    branch_l = ((pr.get("head") or {}).get("ref") or "").lower()
    body_l = (pr.get("body") or "").lower()
    is_anticheat_test = any(
        k in title_l or k in branch_l or k in body_l[:300]
        for k in ANTICHEAT_KEYWORDS
    )
    return {
        "ci_status": ci_status,
        "ci_url": ci_url,
        "ci_run_id": ci_run_id,
        "is_anticheat_test": is_anticheat_test,
    }


def match_pr_to_milestones(
    pr: dict[str, Any],
    pr_files: list[str],
    milestones: list[dict[str, Any]],
) -> list[str]:
    """Determine which milestone IDs a PR relates to via changed files, title, branch, and body."""
    matched: list[str] = []
    seen: set[str] = set()

    def add_mid(mid: str) -> None:
        if mid not in seen:
            seen.add(mid)
            matched.append(mid)

    # 1. Exact file path match (highest signal)
    file_set = set(pr_files)
    for m in milestones:
        mf = m.get("file") or ""
        if mf and mf in file_set:
            add_mid(str(m["id"]))

    if matched:
        return matched

    # 2. Text match against milestone IDs, declarations, bindings, or file basenames
    title = pr.get("title") or ""
    branch = (pr.get("head") or {}).get("ref") or ""
    body = pr.get("body") or ""
    haystack = f"{title}\n{branch}\n{body}"

    for m in milestones:
        mid = str(m["id"])
        if re.search(rf"(?<![A-Za-z0-9]){re.escape(mid)}(?![A-Za-z0-9])", f"{title} {branch}", flags=re.IGNORECASE):
            add_mid(mid)
            continue
        # Check target props & proof/reduction decls in body
        tokens: list[str] = []
        for d in (m.get("declarations") or []):
            tokens.append(str(d))
            tokens.append(str(d).rsplit(".", 1)[-1])
        for b in (m.get("bindings") or []):
            if isinstance(b, dict):
                for k in ("target_prop", "proof_decl"):
                    if b.get(k):
                        tokens.append(str(b[k]).rsplit(".", 1)[-1])
                for rd in (b.get("reduction_decls") or []):
                    tokens.append(str(rd).rsplit(".", 1)[-1])
        if any(len(tok) >= 6 and tok in haystack for tok in tokens):
            add_mid(mid)

    return matched


def readable_decl_title(decl: str) -> str:
    short = decl.rsplit(".", 1)[-1]
    short = re.sub(r"^[MmTt]\d+[a-zA-Z0-9]*_", "", short)
    words = re.sub(r"([a-z0-9])([A-Z])", r"\1 \2", short.replace("_", " ")).strip()
    if not words:
        return decl
    return " ".join(w[:1].upper() + w[1:] if w.islower() else w for w in words.split())


def build_track_graph(
    meta: dict[str, Any],
    roadmap: dict[str, Any],
    repo_prs: list[dict[str, Any]],
    commits: list[dict[str, Any]],
    actors_registry: dict[str, dict[str, Any]],
) -> dict[str, Any]:
    """Construct backward-compatible DAG graph (nodes, edges, events) for a track."""
    milestones = roadmap.get("milestones") or []
    m_by_id = {str(m["id"]): m for m in milestones if "id" in m}

    # Determine sink / main theorem milestone
    depended_by: dict[str, set[str]] = {str(m["id"]): set() for m in milestones if "id" in m}
    for m in milestones:
        mid = str(m.get("id", ""))
        for dep in (m.get("depends_on") or []):
            if dep in depended_by:
                depended_by[dep].add(mid)

    # Index PRs per milestone
    prs_by_node: dict[str, list[dict[str, Any]]] = {mid: [] for mid in m_by_id}
    for pr in repo_prs:
        for mid in (pr.get("milestone_ids") or []):
            if mid in prs_by_node:
                prs_by_node[mid].append(pr)

    # First pass: compute raw status per milestone
    raw_status: dict[str, str] = {}
    for m in milestones:
        mid = str(m["id"])
        st = str(m.get("status", "OPEN")).upper()
        has_reductions = bool(m.get("reductions"))
        if st == "DONE":
            raw_status[mid] = "verified"
        elif st == "CLAIMED":
            raw_status[mid] = "claimed"
        elif has_reductions:
            raw_status[mid] = "reduced"
        else:
            raw_status[mid] = "open"

    # Derive blocked vs open frontier from depends_on
    status_map: dict[str, str] = {}
    for m in milestones:
        mid = str(m["id"])
        deps = m.get("depends_on") or []
        base_st = raw_status[mid]
        if base_st == "open":
            all_deps_verified = all(raw_status.get(d) == "verified" for d in deps)
            status_map[mid] = "open" if all_deps_verified else "blocked"
        else:
            status_map[mid] = base_st

    nodes: list[dict[str, Any]] = []
    edges: list[dict[str, Any]] = []

    for m in milestones:
        mid = str(m["id"])
        deps = list(m.get("depends_on") or [])
        bindings = m.get("bindings") or []
        target_props = [
            b.get("target_prop")
            for b in bindings
            if isinstance(b, dict) and b.get("target_prop")
        ]
        target_prop_str = " ∧ ".join(target_props) if target_props else ", ".join(m.get("declarations") or [])

        if any(m.get("is_main") for m in milestones):
            is_main = bool(m.get("is_main"))
        else:
            is_main = (
                any("MainTheorem" in str(tp) for tp in target_props)
                or bool(m.get("dominates_all"))
                or bool(m.get("is_main"))
                or (mid.upper() == "M5" and len(depended_by.get(mid, set())) == 0)
            )
        kind = "main_theorem" if is_main else "milestone"
        st = status_map[mid]

        # Resolve owner actor_id
        owner_raw = m.get("owner")
        owner_actor_id: str | None = None
        if owner_raw:
            ow_str = str(owner_raw)
            if ow_str.startswith(("human:", "agent:")):
                owner_actor_id = ow_str
            else:
                owner_actor_id = f"human:{ow_str}"
                if owner_actor_id not in actors_registry:
                    used = {a["color"] for a in actors_registry.values() if a.get("color")}
                    actors_registry[owner_actor_id] = {
                        "id": owner_actor_id,
                        "kind": "human",
                        "display_name": ow_str,
                        "github_login": ow_str,
                        "avatar_url": f"https://github.com/{ow_str}.png?size=64",
                        "profile_url": f"https://github.com/{ow_str}",
                        "color": color_for_actor(owner_actor_id, used),
                    }

        # Aggregate PR metadata & traces for this milestone
        linked_prs = sorted(prs_by_node.get(mid, []), key=lambda x: x.get("created_at") or "")
        contributors: list[str] = []
        if owner_actor_id:
            contributors.append(owner_actor_id)

        verified_pr: int | None = None
        verified_commit: str | None = None
        anticheat_blocks = 0
        traces: list[dict[str, Any]] = []

        if st == "verified" and not any(p.get("state") == "merged" for p in linked_prs):
            traces.append({
                "name": "Baseline Kernel Verification (main)",
                "actor": owner_actor_id,
                "meta": f"0 sorry · {roadmap.get('lean_toolchain', 'lean4:v4.34.1')}",
                "indent": 0,
                "reject": False,
                "ts": None,
                "url": meta.get("repo_url"),
            })

        for p in linked_prs:
            p_actor = p.get("actor_id")
            if p_actor and p_actor not in contributors:
                contributors.append(p_actor)
            for ca in (p.get("co_actors") or []):
                if ca not in contributors:
                    contributors.append(ca)

            is_blocked_ac = bool(p.get("is_anticheat_test") and p.get("ci_status") == "fail")
            is_redteam = bool(p.get("is_anticheat_test"))
            if is_blocked_ac:
                anticheat_blocks += 1

            if p.get("state") == "merged" and p.get("ci_status") == "pass":
                verified_pr = p.get("number")
                verified_commit = p.get("head_sha")
                if not owner_actor_id and p_actor:
                    owner_actor_id = p_actor

            ci_tag = (
                "ANTI-CHEAT BLOCKED"
                if is_blocked_ac
                else "REDTEAM PROBE (CLOSED)"
                if is_redteam and p.get("state") == "closed"
                else f"CI {str(p.get('ci_status') or 'pending').upper()}"
            )
            traces.append({
                "name": f"PR #{p['number']}: {p['title']}",
                "actor": p_actor,
                "meta": f"{p['state'].upper()} · {ci_tag} · {p.get('head_sha') or ''}",
                "indent": 1 if p.get("state") == "merged" else 0,
                "reject": is_blocked_ac or p.get("ci_status") == "fail",
                "ts": p.get("updated_at") or p.get("created_at"),
                "url": p.get("url"),
                "ci_url": p.get("ci_url"),
            })

        # Handle AND-OR reductions if present on this milestone
        raw_reductions = m.get("reductions") or []
        gate_ids: list[str] = []
        enriched_reductions: list[dict[str, Any]] = []

        for r_idx, red in enumerate(raw_reductions):
            if not isinstance(red, dict):
                continue
            gate_id = f"{mid}:R{r_idx + 1}"
            gate_ids.append(gate_id)
            red_decl = str(red.get("decl") or f"{mid}_reduce_{r_idx + 1}")
            red_children_raw = red.get("children") or []
            child_ids: list[str] = []
            all_children_verified = bool(red_children_raw)

            for c_idx, ch in enumerate(red_children_raw):
                if isinstance(ch, dict):
                    cid = str(ch.get("id") or f"{mid}.{r_idx + 1}.{c_idx + 1}" if len(raw_reductions) > 1 else f"{mid}.{c_idx + 1}")
                    c_decl = str(ch.get("decl") or ch.get("target_prop") or cid)
                    c_title = str(ch.get("title") or readable_decl_title(c_decl))
                    c_raw_st = str(ch.get("status") or "OPEN").upper()
                    c_owner_raw = ch.get("owner")
                    c_deps = list(ch.get("depends_on") or deps)
                else:
                    c_decl = str(ch)
                    cid = f"{mid}.{c_idx + 1}" if len(raw_reductions) == 1 else f"{mid}.R{r_idx + 1}.{c_idx + 1}"
                    c_title = readable_decl_title(c_decl)
                    c_raw_st = "DONE" if st == "verified" else "OPEN"
                    c_owner_raw = None
                    c_deps = list(deps)

                if c_raw_st == "DONE":
                    c_st = "verified"
                elif c_raw_st == "CLAIMED":
                    c_st = "claimed"
                    all_children_verified = False
                else:
                    c_deps_ok = all(status_map.get(d) == "verified" for d in c_deps)
                    c_st = "open" if c_deps_ok else "blocked"
                    all_children_verified = False

                c_owner = (
                    str(c_owner_raw)
                    if c_owner_raw and str(c_owner_raw).startswith(("human:", "agent:"))
                    else (f"human:{c_owner_raw}" if c_owner_raw else None)
                )
                child_ids.append(cid)
                nodes.append({
                    "id": cid,
                    "kind": "sublemma",
                    "parent_gate": gate_id,
                    "parent_node": mid,
                    "title": c_title,
                    "file": m.get("file") or "",
                    "target_prop": c_decl,
                    "declarations": [c_decl],
                    "depends_on": c_deps,
                    "status": c_st,
                    "raw_status": c_raw_st,
                    "frontier": c_st == "open",
                    "points": max(10, meta["points_per_milestone"] // max(1, len(red_children_raw))),
                    "owner": c_owner,
                    "owner_login": c_owner_raw,
                    "contributors": [c_owner] if c_owner else [],
                    "anticheat_blocks": 0,
                    "pr_refs": [],
                    "traces": [],
                })
                for d in c_deps:
                    if d in m_by_id:
                        edges.append({"from": d, "to": cid, "kind": "depends_on", "parent_node": mid, "gate_id": gate_id})
                edges.append({"from": cid, "to": gate_id, "kind": "reduction_child", "parent_node": mid, "gate_id": gate_id})

            gate_status = "verified" if (st == "verified" or all_children_verified) else "reduced"
            nodes.append({
                "id": gate_id,
                "kind": "reduction_gate",
                "logic": "AND",
                "parent_node": mid,
                "title": f"AND Reduction · {readable_decl_title(red_decl)}",
                "title_zh": f"AND 归约 · {readable_decl_title(red_decl)}",
                "title_en": f"AND Reduction · {readable_decl_title(red_decl)}",
                "file": m.get("file") or "",
                "target_prop": red_decl,
                "children": child_ids,
                "depends_on": child_ids,
                "status": gate_status,
                "frontier": False,
                "owner": red.get("author"),
                "contributors": [red["author"]] if red.get("author") else [],
                "anticheat_blocks": 0,
                "pr_refs": [],
                "traces": [],
            })
            edges.append({"from": gate_id, "to": mid, "kind": "reduction_target", "parent_node": mid, "gate_id": gate_id})
            enriched_reductions.append({
                "gate_id": gate_id,
                "logic": "AND",
                "decl": red_decl,
                "children": child_ids,
                "child_decls": [c.get("decl") if isinstance(c, dict) else str(c) for c in red_children_raw],
                "status": gate_status,
            })

        # Standard milestone dependency edges
        for d in deps:
            if d in m_by_id:
                edges.append({"from": d, "to": mid, "kind": "depends_on"})

        human_meta = NODE_HUMAN_LABELS.get((str(meta.get("id", "")), mid), {})
        node_ctx = NODE_CONTEXT.get((str(meta.get("id", "")), mid))
        open_st = "verified" if st == "verified" else NODE_OPEN_STATUS.get((str(meta.get("id", "")), mid), "milestone")
        nodes.append({
            "id": mid,
            "kind": kind,
            "open_status": open_st,
            "blueprint_decomp": bool(m.get("blueprint_decomp", False)),
            "title": human_meta.get("title_en") or m.get("title") or mid,
            "title_zh": human_meta.get("title_zh") or m.get("title_zh") or m.get("title") or mid,
            "title_en": human_meta.get("title_en") or m.get("title_en") or m.get("title") or mid,
            "formula_zh": human_meta.get("formula_zh") or "",
            "formula_en": human_meta.get("formula_en") or "",
            "context": node_ctx,
            "raw_title": m.get("title") or mid,
            "file": m.get("file") or "",
            "target_prop": target_prop_str,
            "declarations": list(m.get("declarations") or []),
            "bindings": bindings,
            "depends_on": deps,
            "reduction_gates": gate_ids,
            "reductions": enriched_reductions,
            "status": st,
            "raw_status": str(m.get("status", "OPEN")).upper(),
            "frontier": st == "open",
            "points": meta["points_per_milestone"],
            "owner": owner_actor_id,
            "owner_login": owner_raw,
            "contributors": contributors,
            "verified_pr": verified_pr,
            "verified_commit": verified_commit,
            "axioms": ["propext", "Classical.choice", "Quot.sound"] if st == "verified" else [],
            "anticheat_blocks": anticheat_blocks,
            "pr_refs": [
                {
                    "number": p["number"],
                    "title": p["title"],
                    "state": p["state"],
                    "ci_status": p["ci_status"],
                    "is_anticheat_test": p["is_anticheat_test"],
                    "actor_id": p.get("actor_id"),
                    "url": p["url"],
                    "ci_url": p.get("ci_url"),
                    "updated_at": p.get("updated_at"),
                }
                for p in linked_prs
            ],
            "traces": traces,
        })

    # Build chronological event timeline for Swarm Replay
    events: list[dict[str, Any]] = []
    earliest_commit_ts = ""
    if commits:
        c_dates = [
            ((c.get("commit") or {}).get("committer") or {}).get("date") or ""
            for c in commits
        ]
        c_dates = [d for d in c_dates if d]
        if c_dates:
            earliest_commit_ts = min(c_dates)

    root_ids = [str(m["id"]) for m in milestones if not (m.get("depends_on") or [])]
    has_repo = meta.get("has_github_repo", True)
    is_blueprint = meta.get("tier") == "blueprint"
    events.append({
        "seq": 0,
        "ts": earliest_commit_ts or datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "type": "init",
        "node_id": None,
        "actor": None,
        "summary": (
            f"{meta['code']} 题面冻结（Spec.lean + SHA-256），初始前沿开放：{', '.join(root_ids) or 'M0'}"
            if has_repo
            else (
                f"{meta['code']} 现代密码学 Lean 4 形式化蓝图上线，初始前沿开放：{', '.join(root_ids) or 'C1'}"
                if is_blueprint
                else f"{meta['code']} Playground 通道 B 开放（零浮点精确代数校验），4 阶互斥见证开放：{', '.join(root_ids) or 'T1'}"
            )
        ),
        "summary_en": (
            f"{meta['code']} Spec.lean frozen; initial frontier open: {', '.join(root_ids) or 'M0'}"
            if has_repo
            else (
                f"{meta['code']} Modern Cryptography Lean 4 blueprint open; initial frontier: {', '.join(root_ids) or 'C1'}"
                if is_blueprint
                else f"{meta['code']} Playground Channel B open (exact algebraic verifier); tiers open: {', '.join(root_ids) or 'T1'}"
            )
        ),
    })

    raw_events: list[tuple[str, int, dict[str, Any]]] = []

    # Baseline DONE milestones without a merged PR (e.g., M0 Warmup)
    for n in nodes:
        if n["kind"] in ("milestone", "main_theorem") and n["status"] == "verified" and not n.get("verified_pr"):
            ts = earliest_commit_ts or datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
            actor_name = (actors_registry.get(n["owner"] or "") or {}).get("display_name") or (n.get("owner_login") or "Baseline")
            raw_events.append((
                ts,
                1,
                {
                    "ts": ts,
                    "type": "node_verified",
                    "node_id": n["id"],
                    "actor": n["owner"],
                    "summary": f"✓ {actor_name} 完成基线校准节点 {n['id']}（0 sorry），解锁下游前沿",
                    "summary_en": f"✓ {actor_name} verified baseline node {n['id']} (0 sorry), unlocking downstream frontier",
                },
            ))

    # PR events
    for p in sorted(repo_prs, key=lambda x: x.get("created_at") or ""):
        mids = p.get("milestone_ids") or []
        primary_node = mids[0] if mids else None
        p_actor = p.get("actor_id")
        actor_disp = (actors_registry.get(p_actor or "") or {}).get("display_name") or p.get("author") or "unknown"
        ts = p.get("updated_at") or p.get("created_at") or ""

        if p.get("state") == "merged" and primary_node and status_map.get(primary_node) == "verified":
            raw_events.append((
                ts,
                2,
                {
                    "ts": ts,
                    "type": "node_verified",
                    "node_id": primary_node,
                    "actor": p_actor,
                    "co_actors": p.get("co_actors") or [],
                    "pr_number": p["number"],
                    "pr_url": p["url"],
                    "ci_url": p.get("ci_url"),
                    "commit": p.get("head_sha"),
                    "summary": f"✓ PR #{p['number']} 合入：{actor_disp} 攻克 {primary_node}（0 sorry · 标准公理白名单）",
                    "summary_en": f"✓ PR #{p['number']} merged: {actor_disp} verified {primary_node} (0 sorry)",
                },
            ))
        elif p.get("is_anticheat_test") and p.get("ci_status") == "fail":
            raw_events.append((
                ts,
                2,
                {
                    "ts": ts,
                    "type": "ci_rejected_anticheat",
                    "node_id": primary_node,
                    "actor": p_actor,
                    "pr_number": p["number"],
                    "pr_url": p["url"],
                    "ci_url": p.get("ci_url"),
                    "summary": f"⊗ 防作弊门禁拦截 PR #{p['number']}（{actor_disp}）：{p['title']}",
                    "summary_en": f"⊗ Anti-cheat guard blocked PR #{p['number']} ({actor_disp}): {p['title']}",
                },
            ))
        elif p.get("state") == "open" and primary_node:
            raw_events.append((
                ts,
                2,
                {
                    "ts": ts,
                    "type": "lease_claimed",
                    "node_id": primary_node,
                    "actor": p_actor,
                    "pr_number": p["number"],
                    "pr_url": p["url"],
                    "ci_url": p.get("ci_url"),
                    "summary": f"● PR #{p['number']} 推进中：{actor_disp} 正在攻关 {primary_node}",
                    "summary_en": f"● PR #{p['number']} open: {actor_disp} working on {primary_node}",
                },
            ))
        else:
            ev_type = "pr_merged" if p.get("state") == "merged" else ("ci_rejected_anticheat" if p.get("ci_status") == "fail" else "pr_event")
            icon = "✓" if p.get("state") == "merged" else ("⊗" if p.get("is_anticheat_test") else "◎")
            raw_events.append((
                ts,
                2,
                {
                    "ts": ts,
                    "type": ev_type,
                    "node_id": primary_node,
                    "actor": p_actor,
                    "pr_number": p["number"],
                    "pr_url": p["url"],
                    "ci_url": p.get("ci_url"),
                    "summary": f"{icon} PR #{p['number']} ({actor_disp}): {p['title']}",
                    "summary_en": f"{icon} PR #{p['number']} ({actor_disp}): {p['title']}",
                },
            ))

    # Reduction gate events if any reductions exist on milestones
    for n in nodes:
        if n["kind"] == "reduction_gate":
            ts = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
            raw_events.append((
                ts,
                3,
                {
                    "ts": ts,
                    "type": "reduction_added",
                    "node_id": n["parent_node"],
                    "gate_id": n["id"],
                    "children": n.get("children") or [],
                    "actor": n.get("owner"),
                    "summary": f"⑂ 归约门 {n['id']} 展开：{n['parent_node']} 拆解为 {len(n.get('children') or [])} 条子引理",
                    "summary_en": f"⑂ Reduction gate {n['id']}: {n['parent_node']} decomposed into {len(n.get('children') or [])} sublemmas",
                },
            ))

    raw_events.sort(key=lambda item: (item[0], item[1]))
    for idx, (_, _, ev) in enumerate(raw_events, start=1):
        ev["seq"] = idx
        events.append(ev)

    primary_ids = {n["id"] for n in nodes if n["kind"] != "reduction_gate"}
    preds_map: dict[str, list[str]] = {nid: [] for nid in primary_ids}
    for e in edges:
        if e.get("from") in primary_ids and e.get("to") in primary_ids:
            preds_map[e["to"]].append(e["from"])
    depth_memo: dict[str, int] = {}

    def _node_depth(nid: str, visiting: set[str]) -> int:
        if nid in depth_memo:
            return depth_memo[nid]
        if nid in visiting:
            return 1
        visiting.add(nid)
        ps = preds_map.get(nid) or []
        d = 1 if not ps else 1 + max(_node_depth(p, visiting) for p in ps)
        visiting.remove(nid)
        depth_memo[nid] = d
        return d

    max_depth = max((_node_depth(nid, set()) for nid in primary_ids), default=0)
    for n in nodes:
        if n["id"] in depth_memo:
            n["dag_depth"] = depth_memo[n["id"]]

    return {
        "schema_version": "math-arena-graph-v1",
        "nodes": nodes,
        "edges": edges,
        "events": events,
        "stats": {
            "total_nodes": sum(1 for n in nodes if n["kind"] != "reduction_gate"),
            "max_depth": max_depth,
            "open_conjectures": sum(1 for n in nodes if n.get("open_status") == "open_conjecture"),
            "unformalized_theorems": sum(1 for n in nodes if n.get("open_status") == "unformalized_theorem"),
            "verified": sum(1 for n in nodes if n["kind"] != "reduction_gate" and n["status"] == "verified"),
            "claimed": sum(1 for n in nodes if n["kind"] != "reduction_gate" and n["status"] == "claimed"),
            "open_frontier": sum(1 for n in nodes if n["kind"] != "reduction_gate" and n["status"] == "open"),
            "reduced": sum(1 for n in nodes if n["kind"] != "reduction_gate" and n["status"] == "reduced"),
            "blocked": sum(1 for n in nodes if n["kind"] != "reduction_gate" and n["status"] == "blocked"),
            "reduction_gates": sum(1 for n in nodes if n["kind"] == "reduction_gate"),
            "anticheat_blocks": sum(int(n.get("anticheat_blocks") or 0) for n in nodes),
        },
    }


def collect_arena_snapshot() -> dict[str, Any]:
    now_iso = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    tracks: list[dict[str, Any]] = []
    all_submissions: list[dict[str, Any]] = []
    all_playground_submissions: list[dict[str, Any]] = []
    all_runs_feed: list[dict[str, Any]] = []
    contributor_stats: dict[str, dict[str, Any]] = {}
    actors_registry: dict[str, dict[str, Any]] = {}

    def register_actor(
        actor_id: str,
        kind: str,
        display_name: str,
        github_login: str | None = None,
        avatar_url: str = "",
        harness: str | None = None,
        model: str | None = None,
        operator: str | None = None,
    ) -> dict[str, Any]:
        if actor_id not in actors_registry:
            used = {a["color"] for a in actors_registry.values() if a.get("color")}
            actors_registry[actor_id] = {
                "id": actor_id,
                "kind": kind,
                "display_name": display_name,
                "github_login": github_login,
                "avatar_url": avatar_url or (f"https://github.com/{github_login}.png?size=64" if github_login else ""),
                "profile_url": f"https://github.com/{github_login}" if github_login else None,
                "harness": harness,
                "model": model,
                "operator": operator,
                "color": color_for_actor(actor_id, used),
            }
        else:
            existing = actors_registry[actor_id]
            if avatar_url and not existing.get("avatar_url"):
                existing["avatar_url"] = avatar_url
            if harness and not existing.get("harness"):
                existing["harness"] = harness
            if model and not existing.get("model"):
                existing["model"] = model
            if operator and not existing.get("operator"):
                existing["operator"] = operator
        return actors_registry[actor_id]

    def touch_user(login: str, avatar: str = "") -> dict[str, Any]:
        if login not in contributor_stats:
            is_bot_login = login.lower().endswith("[bot]") or login.lower().endswith("-bot")
            kind = "agent" if is_bot_login else "human"
            actor_id = f"{kind}:{slugify_actor(login.replace('[bot]', ''))}" if kind == "agent" else f"human:{login}"
            act = register_actor(
                actor_id=actor_id,
                kind=kind,
                display_name=login,
                github_login=login,
                avatar_url=avatar,
            )
            contributor_stats[login] = {
                "login": login,
                "actor_id": actor_id,
                "kind": kind,
                "color": act["color"],
                "avatar_url": avatar or f"https://github.com/{login}.png?size=64",
                "profile_url": f"https://github.com/{login}",
                "verified_milestones": 0,
                "merged_prs": 0,
                "passed_runs": 0,
                "rejected_guard_tests": 0,
                "playground_attempts": 0,
                "playground_best_score": 0.0,
                "playground_track_best": {},
                "channels": {"github"},
                "points": 0,
                "tracks": set(),
                "last_active": "",
            }
        elif avatar and not contributor_stats[login]["avatar_url"]:
            contributor_stats[login]["avatar_url"] = avatar
            act = actors_registry.get(contributor_stats[login]["actor_id"])
            if act and not act.get("avatar_url"):
                act["avatar_url"] = avatar
        return contributor_stats[login]

    def touch_playground_user(display_name: str, author_id: str, challenge_url: str) -> dict[str, Any]:
        key = f"pg:{author_id or slugify_actor(display_name)}"
        if key not in contributor_stats:
            actor_id = f"human:pg-{slugify_actor(author_id or display_name)}"
            act = register_actor(
                actor_id=actor_id,
                kind="human",
                display_name=display_name,
                github_login=None,
                avatar_url="",
            )
            contributor_stats[key] = {
                "login": display_name,
                "actor_id": actor_id,
                "kind": "human",
                "color": act["color"],
                "avatar_url": "",
                "profile_url": challenge_url,
                "verified_milestones": 0,
                "merged_prs": 0,
                "passed_runs": 0,
                "rejected_guard_tests": 0,
                "playground_attempts": 0,
                "playground_best_score": 0.0,
                "playground_track_best": {},
                "channels": {"playground"},
                "points": 0,
                "tracks": set(),
                "last_active": "",
            }
        else:
            contributor_stats[key]["channels"].add("playground")
        return contributor_stats[key]

    total_milestones = 0
    done_milestones = 0
    total_ci_passed = 0
    total_ci_failed = 0
    total_prs = 0
    total_pg_attempts = 0
    total_pg_scored = 0

    for meta in TRACKS_META:
        repo = meta["id"]
        has_repo = bool(meta.get("has_github_repo", True))
        if has_repo:
            repo_info = gh_api(f"repos/{ORG}/{repo}") or {}
            roadmap = fetch_repo_file_json(repo, "roadmap.json") or {}
            runs_resp = gh_api(f"repos/{ORG}/{repo}/actions/runs?per_page=20") or {}
            runs = runs_resp.get("workflow_runs") or []
            prs = gh_api(f"repos/{ORG}/{repo}/pulls?state=all&per_page=20") or []
            if not isinstance(prs, list):
                prs = []
            commits = gh_api(f"repos/{ORG}/{repo}/commits?per_page=15") or []
            if not isinstance(commits, list):
                commits = []
        else:
            repo_info = {}
            roadmap = meta.get("static_roadmap") or {}
            runs = []
            prs = []
            commits = []

        milestones = roadmap.get("milestones") or []
        m_done = sum(1 for m in milestones if str(m.get("status", "")).upper() == "DONE")
        m_claimed = sum(1 for m in milestones if str(m.get("status", "")).upper() == "CLAIMED")
        m_open = max(0, len(milestones) - m_done - m_claimed)
        total_milestones += len(milestones)
        done_milestones += m_done

        for m in milestones:
            if str(m.get("status", "")).upper() == "DONE" and m.get("owner"):
                u = touch_user(str(m["owner"]))
                u["verified_milestones"] += 1
                u["points"] += meta["points_per_milestone"]
                u["tracks"].add(meta["code"])

        # Main branch latest CI run
        main_runs = [r for r in runs if r.get("head_branch") == "main"]
        latest_main_run = main_runs[0] if main_runs else (runs[0] if runs else None)
        main_ci = None
        if latest_main_run:
            main_ci = {
                "id": latest_main_run.get("id"),
                "status": latest_main_run.get("status"),
                "conclusion": latest_main_run.get("conclusion"),
                "sha": (latest_main_run.get("head_sha") or "")[:7],
                "url": latest_main_run.get("html_url"),
                "updated_at": latest_main_run.get("updated_at"),
                "name": latest_main_run.get("name"),
            }

        # Pre-fetch PR changed files in parallel (up to 15 recent PRs) for exact milestone binding
        pr_files_map: dict[int, list[str]] = {}
        pr_nums_to_fetch = [int(p["number"]) for p in prs[:15] if p.get("number") is not None]
        if pr_nums_to_fetch:
            def _fetch_files(pnum: int) -> tuple[int, list[str]]:
                resp = gh_api(f"repos/{ORG}/{repo}/pulls/{pnum}/files")
                if isinstance(resp, list):
                    return pnum, [str(f.get("filename")) for f in resp if isinstance(f, dict) and f.get("filename")]
                return pnum, []

            with ThreadPoolExecutor(max_workers=5) as pool:
                for pnum, flist in pool.map(_fetch_files, pr_nums_to_fetch):
                    pr_files_map[pnum] = flist

        # Collect PR submissions with file-based milestone matching & agent identity extraction
        repo_prs_summary = []
        for idx_pr, pr in enumerate(prs):
            total_prs += 1
            user_obj = pr.get("user") or {}
            login = user_obj.get("login") or "unknown"
            avatar = user_obj.get("avatar_url") or ""
            outcome = classify_pr_outcome(pr, runs)
            merged = bool(pr.get("merged_at"))
            state = "merged" if merged else pr.get("state", "open")
            head_branch = (pr.get("head") or {}).get("ref") or ""
            pr_body = pr.get("body") or ""

            u = touch_user(login, avatar)
            u["tracks"].add(meta["code"])
            pr_time = pr.get("updated_at") or pr.get("created_at") or ""
            if pr_time > u["last_active"]:
                u["last_active"] = pr_time
            if merged:
                u["merged_prs"] += 1
                u["points"] += 75 if meta["tier"] == "main" else 30
            elif outcome["ci_status"] == "pass" and not outcome["is_anticheat_test"]:
                u["points"] += 15
            if outcome["is_anticheat_test"] and outcome["ci_status"] == "fail":
                u["rejected_guard_tests"] += 1

            # Parse agent identity if declared in PR body/branch/login
            agent_meta = parse_agent_meta_from_text(pr_body, login, head_branch, pr.get("title") or "")
            if agent_meta:
                act = register_actor(
                    actor_id=agent_meta["id"],
                    kind="agent",
                    display_name=agent_meta["display_name"],
                    github_login=login,
                    avatar_url=avatar,
                    harness=agent_meta.get("harness"),
                    model=agent_meta.get("model"),
                    operator=agent_meta.get("operator"),
                )
                actor_id = act["id"]
                actor_kind = "agent"
                co_actors = [u["actor_id"]] if u["actor_id"] != actor_id else []
            else:
                actor_id = u["actor_id"]
                actor_kind = u["kind"]
                co_actors = []

            # Look up pre-fetched PR changed files
            pr_num = pr.get("number")
            pr_files: list[str] = pr_files_map.get(int(pr_num), []) if pr_num is not None else []

            milestone_ids = match_pr_to_milestones(pr, pr_files, milestones)

            sub_item = {
                "channel": "github",
                "repo": repo,
                "track_code": meta["code"],
                "number": pr.get("number"),
                "title": pr.get("title"),
                "author": login,
                "actor_id": actor_id,
                "actor_kind": actor_kind,
                "co_actors": co_actors,
                "avatar_url": avatar,
                "state": state,
                "head_branch": head_branch,
                "head_sha": ((pr.get("head") or {}).get("sha") or "")[:7],
                "url": pr.get("html_url"),
                "created_at": pr.get("created_at"),
                "updated_at": pr.get("updated_at"),
                "milestone_ids": milestone_ids,
                "files": pr_files[:10],
                **outcome,
            }
            repo_prs_summary.append(sub_item)
            all_submissions.append(sub_item)

        # Collect CI runs feed
        for r in runs[:10]:
            conc = r.get("conclusion")
            st = r.get("status")
            if st == "completed":
                if conc == "success":
                    total_ci_passed += 1
                elif conc in ("failure", "timed_out"):
                    total_ci_failed += 1
            actor = (r.get("actor") or {}).get("login") or "unknown"
            avatar = (r.get("actor") or {}).get("avatar_url") or ""
            if actor != "unknown":
                u = touch_user(actor, avatar)
                u["tracks"].add(meta["code"])
                rt = r.get("updated_at") or r.get("created_at") or ""
                if rt > u["last_active"]:
                    u["last_active"] = rt
                if st == "completed" and conc == "success":
                    u["passed_runs"] += 1

            all_runs_feed.append({
                "id": r.get("id"),
                "repo": repo,
                "track_code": meta["code"],
                "workflow": r.get("name"),
                "event": r.get("event"),
                "branch": r.get("head_branch"),
                "sha": (r.get("head_sha") or "")[:7],
                "title": r.get("display_title"),
                "actor": actor,
                "status": st,
                "conclusion": conc,
                "url": r.get("html_url"),
                "created_at": r.get("created_at"),
                "updated_at": r.get("updated_at"),
            })

        # Fetch Channel B (Playground) attempts for this track
        pg_raw = fetch_playground_attempts(meta.get("playground_cid", ""))
        pg_norm: list[dict[str, Any]] = []
        pg_scored_cnt = 0
        pg_best = 0.0
        pg_latest = ""
        for att in pg_raw:
            if not isinstance(att, dict):
                continue
            att_status = str(att.get("status") or "").lower()
            if att_status == "draft":
                continue
            att_id = att.get("id")
            author_name = str(att.get("author_name") or att.get("authorId") or "Playground User").strip()
            author_id = str(att.get("authorId") or "").strip()
            raw_score = att.get("score")
            try:
                score_val = round(float(raw_score), 2) if raw_score is not None else 0.0
            except (TypeError, ValueError):
                score_val = 0.0
            outcome_str = str(att.get("outcome") or "").lower()
            harness = str(att.get("harness") or "").strip() or None
            model_tag = str(att.get("modelTag") or "").strip() or None
            created_at = str(att.get("createdAt") or "")
            updated_at = str(att.get("updatedAt") or created_at)
            if updated_at > pg_latest:
                pg_latest = updated_at

            total_pg_attempts += 1
            if att_status == "scored" and score_val > 0:
                pg_scored_cnt += 1
                total_pg_scored += 1
                if score_val > pg_best:
                    pg_best = score_val

            pg_u = touch_playground_user(author_name, author_id, meta["playground_url"])
            pg_u["tracks"].add(meta["code"])
            pg_u["playground_attempts"] += 1
            if updated_at > pg_u["last_active"]:
                pg_u["last_active"] = updated_at
            if att_status == "scored" and score_val > 0:
                prev_best_track = float(pg_u["playground_track_best"].get(meta["code"], 0.0))
                if score_val > prev_best_track:
                    pg_u["playground_track_best"][meta["code"]] = score_val
                    pg_u["points"] += round(score_val - prev_best_track)
                if score_val > pg_u["playground_best_score"]:
                    pg_u["playground_best_score"] = score_val

            if model_tag or harness:
                agent_label = f"{model_tag} ({harness})" if (model_tag and harness) else (model_tag or harness or "Agent")
                agent_aid = f"agent:pg-{slugify_actor(agent_label)}"
                act_agent = register_actor(
                    actor_id=agent_aid,
                    kind="agent",
                    display_name=agent_label,
                    github_login=None,
                    avatar_url="",
                    harness=harness,
                    model=model_tag,
                    operator=author_name,
                )
                sub_actor_id = act_agent["id"]
                sub_actor_kind = "agent"
                co_actors = [pg_u["actor_id"]]
            else:
                sub_actor_id = pg_u["actor_id"]
                sub_actor_kind = "human"
                co_actors = []

            ci_st = (
                "pass"
                if (att_status == "scored" and score_val > 0)
                else ("running" if att_status in ("submitted", "evaluating", "queued") else "fail")
            )
            pg_item = {
                "channel": "playground",
                "repo": repo,
                "track_code": meta["code"],
                "attempt_id": att_id,
                "number": att_id,
                "title": f"Playground Attempt #{att_id} · {score_val:g}/100 ({outcome_str or att_status})",
                "author": author_name,
                "author_id": author_id,
                "actor_id": sub_actor_id,
                "actor_kind": sub_actor_kind,
                "co_actors": co_actors,
                "avatar_url": "",
                "state": att_status,
                "outcome": outcome_str or None,
                "score": score_val,
                "harness": harness,
                "model_tag": model_tag,
                "head_branch": f"playground/{harness or 'cli'}",
                "head_sha": f"#{att_id}",
                "url": meta["playground_url"],
                "created_at": created_at,
                "updated_at": updated_at,
                "milestone_ids": [],
                "files": [],
                "ci_status": ci_st,
                "ci_url": meta["playground_url"],
                "is_anticheat_test": False,
            }
            pg_norm.append(pg_item)
            all_playground_submissions.append(pg_item)
            all_submissions.append(pg_item)

        graph_roadmap = apply_deep_tree_augment(repo, roadmap)
        eff_meta = {**meta, **TRACK_META_OVERRIDES.get(repo, {})}
        graph = build_track_graph(eff_meta, graph_roadmap, repo_prs_summary, commits, actors_registry)
        head_commit = commits[0] if commits else None
        meta_out = {k: v for k, v in eff_meta.items() if k != "static_roadmap"}
        if eff_meta.get("tier") == "blueprint":
            bp_ms = graph_roadmap.get("milestones") or milestones
            m_count_total = len(bp_ms)
            m_count_open = max(0, m_count_total - m_done - m_claimed)
        else:
            m_count_total = len(milestones)
            m_count_open = m_open
        tracks.append({
            **meta_out,
            "context": TRACK_CONTEXT.get(repo),
            "repo_full": f"{ORG}/{repo}" if has_repo else None,
            "repo_url": (repo_info.get("html_url") or f"https://github.com/{ORG}/{repo}") if has_repo else None,
            "private": bool(repo_info.get("private", True)) if has_repo else False,
            "lean_toolchain": roadmap.get("lean_toolchain") or ("leanprover/lean4:v4.34.1" if has_repo else "Python 3.12 · Exact Verifier"),
            "spec_files": roadmap.get("spec_files") or [],
            "milestones": graph_roadmap.get("milestones") or milestones,
            "milestone_counts": {
                "total": m_count_total,
                "done": m_done,
                "claimed": m_claimed,
                "open": m_count_open,
            },
            "playground": {
                "total_attempts": len(pg_norm),
                "scored_attempts": pg_scored_cnt,
                "best_score": pg_best,
                "latest_at": pg_latest or None,
            },
            "playground_attempts": pg_norm[:20],
            "community_prior_art": COMMUNITY_PRIOR_ART.get(repo, []),
            "graph": graph,
            "main_ci": main_ci,
            "pr_count": len(repo_prs_summary),
            "latest_commit": {
                "sha": (head_commit.get("sha") or "")[:7],
                "message": ((head_commit.get("commit") or {}).get("message") or "").splitlines()[0],
                "date": ((head_commit.get("commit") or {}).get("committer") or {}).get("date"),
                "url": head_commit.get("html_url"),
            } if head_commit else None,
        })

    all_submissions.sort(key=lambda x: x.get("updated_at") or "", reverse=True)
    all_playground_submissions.sort(key=lambda x: x.get("updated_at") or "", reverse=True)
    all_runs_feed.sort(key=lambda x: x.get("updated_at") or "", reverse=True)

    leaderboard = []
    for u in contributor_stats.values():
        entry_u = {k: v for k, v in u.items() if k != "playground_track_best"}
        entry_u["tracks"] = sorted(u["tracks"])
        entry_u["channels"] = sorted(u.get("channels") or {"github"})
        leaderboard.append(entry_u)
    leaderboard.sort(
        key=lambda x: (-x["points"], -x["verified_milestones"], -x.get("playground_best_score", 0.0), -x["merged_prs"], -x["passed_runs"], x["login"].lower())
    )
    for idx, entry in enumerate(leaderboard, start=1):
        entry["rank"] = idx

    actors_list = sorted(
        actors_registry.values(),
        key=lambda a: (0 if a["kind"] == "human" else 1, a["display_name"].lower()),
    )

    snapshot = {
        "schema_version": "math-arena-v1",
        "graph_schema_version": "math-arena-graph-v1",
        "generated_at": now_iso,
        "org": ORG,
        "org_url": f"https://github.com/{ORG}",
        "site_url": SITE_URL,
        "rh_board_url": RH_BOARD_URL,
        "sciencepedia_hub": {
            "zh": SCIENCEPEDIA_HUB_ZH,
            "en": SCIENCEPEDIA_HUB_EN,
        },
        "summary": {
            "track_count": len(tracks),
            "total_milestones": total_milestones,
            "done_milestones": done_milestones,
            "total_prs": total_prs,
            "playground_attempts": total_pg_attempts,
            "playground_scored": total_pg_scored,
            "ci_passed": total_ci_passed,
            "ci_rejected_or_failed": total_ci_failed,
            "contributor_count": len(leaderboard),
            "actor_count": len(actors_list),
            "agent_actor_count": sum(1 for a in actors_list if a["kind"] == "agent"),
            "community_prior_art_count": sum(len(tr.get("community_prior_art") or []) for tr in tracks),
        },
        "actors": actors_list,
        "tracks": tracks,
        "leaderboard": leaderboard,
        "submissions": all_submissions[:30],
        "playground_submissions": all_playground_submissions[:30],
        "ci_runs": all_runs_feed[:30],
    }
    return snapshot


def cf_kv_put(token: str, account_id: str, ns_id: str, key: str, value: str, metadata: dict[str, Any] | None = None) -> None:
    url = f"{CF_API}/accounts/{account_id}/storage/kv/namespaces/{ns_id}/bulk"
    item: dict[str, Any] = {"key": key, "value": value}
    if metadata:
        item["metadata"] = metadata
    body = json.dumps([item], ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=body,
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
        },
        method="PUT",
    )
    with urllib.request.urlopen(req, timeout=30) as r:
        res = json.loads(r.read().decode("utf-8"))
        if not res.get("success"):
            raise RuntimeError(f"CF KV put failed: {res}")


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync math-arena GitHub state to Cloudflare KV")
    parser.add_argument("--dry-run", action="store_true", help="Collect snapshot and print/save locally without writing KV")
    parser.add_argument("--out", type=str, default="", help="Optional path to write JSON output when using --dry-run")
    args = parser.parse_args()

    snapshot = collect_arena_snapshot()
    raw = json.dumps(snapshot, ensure_ascii=False, separators=(",", ":"))
    rev = hashlib.sha256(raw.encode("utf-8")).hexdigest()[:16]

    if args.dry_run:
        out_path = Path(args.out) if args.out else (LOCAL_OUT_DIR / "arena-dry-run.json")
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(json.dumps(snapshot, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(
            f"[DRY-RUN {snapshot['generated_at']}] rev={rev} out={out_path} "
            f"tracks={len(snapshot['tracks'])} actors={len(snapshot['actors'])} "
            f"milestones={snapshot['summary']['done_milestones']}/{snapshot['summary']['total_milestones']} "
            f"prs={snapshot['summary']['total_prs']}"
        )
        return 0

    cf_env: dict[str, str] = {}
    if ENV_PATH.is_file():
        cf_env.update(load_env(ENV_PATH))
    token = os.environ.get("CLOUDFLARE_API_TOKEN") or cf_env.get("CLOUDFLARE_API_TOKEN", "")
    account_id = os.environ.get("CLOUDFLARE_ACCOUNT_ID") or cf_env.get("CLOUDFLARE_ACCOUNT_ID", "")
    kv_id = os.environ.get("CLOUDFLARE_KV_NAMESPACE_ID") or cf_env.get("CLOUDFLARE_KV_NAMESPACE_ID", "")
    if not kv_id and CF_INFRA_PATH and CF_INFRA_PATH.is_file():
        infra = json.loads(CF_INFRA_PATH.read_text(encoding="utf-8"))
        kv_id = infra.get("kv_id", "")

    missing = [
        name
        for name, val in (
            ("CLOUDFLARE_API_TOKEN", token),
            ("CLOUDFLARE_ACCOUNT_ID", account_id),
            ("CLOUDFLARE_KV_NAMESPACE_ID", kv_id),
        )
        if not val
    ]
    if missing:
        print(
            f"[error] Missing required Cloudflare config: {', '.join(missing)}. "
            "Set them in environment variables or .env (see .env.example), or run with --dry-run.",
            file=sys.stderr,
        )
        return 1

    LOCAL_OUT_DIR.mkdir(parents=True, exist_ok=True)
    (LOCAL_OUT_DIR / "arena.json").write_text(json.dumps(snapshot, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    health = {
        "status": "ok",
        "service": "math.verifytask.cn",
        "generated_at": snapshot["generated_at"],
        "revision": rev,
        "tracks": len(snapshot["tracks"]),
        "actors": len(snapshot["actors"]),
        "submissions": len(snapshot["submissions"]),
        "ci_runs": len(snapshot["ci_runs"]),
    }
    cf_kv_put(token, account_id, kv_id, "arena.json", raw, metadata={"revision": rev})
    cf_kv_put(token, account_id, kv_id, "health.json", json.dumps(health, ensure_ascii=False))
    print(
        f"[{snapshot['generated_at']}] synced math-arena KV rev={rev} "
        f"tracks={len(snapshot['tracks'])} actors={len(snapshot['actors'])} "
        f"milestones={snapshot['summary']['done_milestones']}/{snapshot['summary']['total_milestones']} "
        f"prs={snapshot['summary']['total_prs']} runs={len(snapshot['ci_runs'])}"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
