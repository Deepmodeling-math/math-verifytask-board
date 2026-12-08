#!/usr/bin/env python3
"""Build self-contained zero-waterfall HTML bundles for math.verifytask.cn."""
from __future__ import annotations

import gzip
import hashlib
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "src"
PUB_DIR = ROOT / "public"
STATIC_DIR = PUB_DIR / "static"
BUN = shutil.which("bun")


def check_js(path: Path) -> None:
    if shutil.which("node"):
        subprocess.run(["node", "--check", str(path)], check=True)


def minify_asset(path: Path) -> str:
    if BUN:
        proc = subprocess.run(
            [BUN, "build", str(path), "--minify"],
            capture_output=True,
            text=True,
            check=True,
        )
        return proc.stdout.strip()
    return path.read_text(encoding="utf-8")


def build_page(tpl_path: Path, out_path: Path, css_files: list[Path], js_files: list[Path]) -> None:
    for jf in js_files:
        check_js(jf)
    css_min = "\n".join(minify_asset(cf) for cf in css_files).replace("</style", "<\\/style")
    js_min = ";\n".join(minify_asset(jf) for jf in js_files).replace("</script", "<\\/script")
    tpl = tpl_path.read_text(encoding="utf-8")
    html = tpl.replace("<!--__INLINE_CSS__-->", f"<style>{css_min}</style>").replace(
        "<!--__INLINE_JS__-->", f"<script>{js_min}</script>"
    )
    out_path.write_text(html, encoding="utf-8")
    raw = html.encode("utf-8")
    gz = gzip.compress(raw, compresslevel=9)
    print(f"[build] {out_path.name}: raw={len(raw):,} B | gzip={len(gz):,} B | sha={hashlib.sha256(raw).hexdigest()[:10]}")


def main() -> int:
    build_page(
        SRC_DIR / "index.tpl.html",
        PUB_DIR / "index.html",
        [STATIC_DIR / "styles.css", STATIC_DIR / "folio.css"],
        [STATIC_DIR / "folio-renderer.js", STATIC_DIR / "app.js"],
    )
    build_page(
        SRC_DIR / "folio.tpl.html",
        PUB_DIR / "folio.html",
        [STATIC_DIR / "folio.css"],
        [STATIC_DIR / "folio-renderer.js", STATIC_DIR / "folio-page.js"],
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
