#!/usr/bin/env python3
"""Migrate WordPress posts and media into local Next.js content."""

from __future__ import annotations

import hashlib
import html
import json
import os
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path("/agent/repos/tmp-9e963f967b450577")
SRC = Path("/cursor/stores/bot/raokc-build")
BACKUP_DIRS = [
    SRC / "media-backup/media-backup/wp-content/uploads",
    SRC / "media-backup/wp-content/uploads",
]
PHOTOS = SRC / "photos"
BLOG_OUT = ROOT / "public/blog-media"
IMG_OUT = ROOT / "public/images"
BRAND_OUT = ROOT / "public/brand"
CONTENT_OUT = ROOT / "src/content"
TMP = Path("/tmp/raokc-media")

SIZE_RE = re.compile(r"-(\d+)x(\d+)(?=\.(?:jpe?g|png|webp|gif)$)", re.I)
SCALED_RE = re.compile(r"-scaled(?=\.(?:jpe?g|png|webp|gif)$)", re.I)
IMG_EXT_RE = re.compile(r"\.(jpe?g|png|webp|gif)$", re.I)

UA = "Mozilla/5.0 (compatible; RAOKC-migrator/1.0)"


def ensure_dirs() -> None:
    for p in (BLOG_OUT, IMG_OUT, BRAND_OUT, CONTENT_OUT, TMP):
        p.mkdir(parents=True, exist_ok=True)


def strip_related(content: str) -> str:
    content = re.sub(
        r'<div class="row large-columns-3[\s\S]*$',
        "",
        content,
        flags=re.I,
    )
    content = re.sub(r'<div class="col post-item"[\s\S]*$', "", content, flags=re.I)
    return content


def canonicalize_upload_url(url: str) -> tuple[str, str] | None:
    url = html.unescape(url).strip().split("?")[0]
    url = url.replace("http://", "https://")
    url = re.sub(r"https://i[0-3]\.wp\.com/", "https://", url)
    parsed = urlparse(url)
    path = unquote(parsed.path)
    if "/wp-content/uploads/" not in path and "ar15news.com" not in parsed.netloc:
        if not IMG_EXT_RE.search(path) and "Screenshot-" not in path:
            return None
    fname = path.rstrip("/").split("/")[-1]
    if not fname:
        return None
    original_name = fname
    fname_nosize = SIZE_RE.sub("", fname)
    fname_nosize = SCALED_RE.sub("", fname_nosize)
    m = re.search(r"/uploads/(\d{4}/\d{2})/", path)
    if m:
        key = f"{m.group(1)}/{fname_nosize}"
        origin = f"https://rainierarmsokc.com/wp-content/uploads/{m.group(1)}/{original_name}"
        return key, origin
    if "ar15news.com" in parsed.netloc or "i0.wp.com" in url or "wp.com" in parsed.netloc:
        host = parsed.netloc.replace("i0.wp.com", "").strip("/")
        key = f"external/{fname_nosize}"
        return key, url if url.startswith("http") else f"https://{url}"
    if IMG_EXT_RE.search(fname_nosize) or fname_nosize.startswith("Screenshot-"):
        return f"misc/{fname_nosize}", url
    return None


def local_backup_path(key: str) -> Path | None:
    # key like 2024/02/DSC09879.jpg
    candidates = []
    base = Path(key)
    stem_ext = base.name
    parent = str(base.parent)
    names = [stem_ext]
    stem, ext = os.path.splitext(stem_ext)
    if ext:
        names.append(f"{stem}-scaled{ext}")
    for uploads in BACKUP_DIRS:
        for name in names:
            p = uploads / parent / name
            if p.exists():
                candidates.append(p)
            # also try original unscaled jpg if key is png? skip
    if not candidates:
        return None
    # prefer scaled if smaller? prefer largest original under 8MB else scaled
    candidates.sort(key=lambda p: p.stat().st_size)
    # pick the largest file that is still a real image
    return candidates[-1]


def download(url: str, dest: Path) -> bool:
    dest.parent.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=45) as r:
            data = r.read()
            ctype = r.headers.get("Content-Type", "")
        if len(data) < 200:
            return False
        if "text/html" in ctype or data[:15].lower().startswith(b"<!doctype") or data[:6].lower().startswith(b"<html"):
            return False
        dest.write_bytes(data)
        return True
    except Exception:
        return False


def photon(url: str) -> str:
    url = url.replace("http://", "https://")
    url = re.sub(r"https://i[0-3]\.wp\.com/", "https://", url)
    if url.startswith("https://rainierarmsokc.com/"):
        return "https://i0.wp.com/" + url[len("https://") :]
    if url.startswith("https://www.ar15news.com/") or url.startswith("https://ar15news.com/"):
        host_path = url.split("://", 1)[1]
        return "https://i0.wp.com/" + host_path
    return url


def fetch_image(key: str, sample_urls: list[str]) -> Path | None:
    raw = TMP / "raw" / key
    raw.parent.mkdir(parents=True, exist_ok=True)
    backup = local_backup_path(key)
    if backup:
        raw.write_bytes(backup.read_bytes())
        return raw

    parent, name = key.split("/", 1) if "/" in key else ("misc", key)
    stem, ext = os.path.splitext(name)
    attempts: list[str] = []
    if parent != "external" and parent != "misc":
        base = f"https://rainierarmsokc.com/wp-content/uploads/{parent}/{stem}"
        if ext:
            attempts.extend(
                [
                    photon(f"{base}-scaled{ext}"),
                    photon(f"{base}{ext}"),
                ]
            )
        else:
            for guess in (".png", ".jpg", ".jpeg", ".webp"):
                attempts.append(photon(f"{base}{guess}"))
                attempts.append(photon(f"{base}-scaled{guess}"))
    for u in sample_urls:
        attempts.append(photon(u))
        attempts.append(u)

    seen = set()
    for url in attempts:
        if url in seen:
            continue
        seen.add(url)
        tmp = raw.with_suffix(raw.suffix or ".bin")
        if download(url, tmp):
            return tmp
        time.sleep(0.05)
    return None


def compress_to_jpeg(src: Path, dest: Path, max_kb: int = 350, max_w: int = 1800) -> bool:
    dest.parent.mkdir(parents=True, exist_ok=True)
    # keep animated gifs as compressed gif/jpeg first frame if huge
    qualities = [4, 6, 8, 10, 12]
    widths = [max_w, 1400, 1200, 1000]
    for w in widths:
        for q in qualities:
            cmd = [
                "ffmpeg",
                "-y",
                "-i",
                str(src),
                "-vf",
                f"scale='min({w},iw)':-2",
                "-q:v",
                str(q),
                str(dest),
            ]
            subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            if dest.exists() and dest.stat().st_size <= max_kb * 1024 and dest.stat().st_size > 1000:
                return True
    return dest.exists() and dest.stat().st_size > 1000


def compress_png(src: Path, dest: Path, max_kb: int = 350) -> bool:
    dest.parent.mkdir(parents=True, exist_ok=True)
    # convert logos/diagrams to optimized jpeg unless transparency is useful
    jpg = dest.with_suffix(".jpg")
    ok = compress_to_jpeg(src, jpg, max_kb=max_kb)
    if ok:
        if dest != jpg and dest.exists():
            dest.unlink()
        return True
    return False


def slug_filename(key: str) -> str:
    safe = re.sub(r"[^a-zA-Z0-9._-]+", "-", key.replace("/", "-")).strip("-").lower()
    if not safe.endswith((".jpg", ".jpeg", ".png", ".webp", ".gif")):
        safe += ".jpg"
    # always output jpeg except we convert everything to jpg
    return os.path.splitext(safe)[0] + ".jpg"


def collect_post_images(content: str) -> dict[str, list[str]]:
    found: dict[str, list[str]] = {}
    urls = re.findall(r"""(?:src|href)=["']([^"']+)["']""", content, flags=re.I)
    srcsets = re.findall(r"""srcset=["']([^"']+)["']""", content, flags=re.I)
    for ss in srcsets:
        urls.extend(re.findall(r"https?://[^\s,]+", ss))
    for u in urls:
        can = canonicalize_upload_url(u)
        if not can:
            continue
        key, origin = can
        found.setdefault(key, [])
        if origin not in found[key]:
            found[key].append(origin)
        if u not in found[key]:
            found[key].append(u)
    return found


def rewrite_html(content: str, mapping: dict[str, str]) -> str:
    def repl_url(url: str) -> str:
        can = canonicalize_upload_url(url)
        if not can:
            # rewrite internal site links
            url2 = url.replace("http://rainierarmsokc.com", "https://rainierarmsokc.com")
            url2 = url2.replace("https://rainierarmsokc.com/elements/pages/about/", "/about/")
            url2 = url2.replace("https://rainierarmsokc.com/elements/pages/contact/", "/contact/")
            url2 = url2.replace("https://rainierarmsokc.com/elements/pages/faq/", "/faq/")
            url2 = url2.replace("https://rainierarmsokc.com/elements/pages/our-stores/", "/our-stores/")
            url2 = url2.replace("https://rainierarmsokc.com/", "/")
            url2 = url2.replace("http://rainierarmsokc.com/", "/")
            return url2
        key, _ = can
        return mapping.get(key, url)

    def attr_repl(match: re.Match[str]) -> str:
        attr, quote, url = match.group(1), match.group(2), match.group(3)
        return f"{attr}={quote}{repl_url(url)}{quote}"

    content = re.sub(
        r"""(src|href)=(["'])([^"']+)\2""",
        attr_repl,
        content,
        flags=re.I,
    )

    def srcset_repl(match: re.Match[str]) -> str:
        quote = match.group(1)
        body = match.group(2)
        parts = []
        for chunk in body.split(","):
            chunk = chunk.strip()
            if not chunk:
                continue
            bits = chunk.split()
            bits[0] = repl_url(bits[0])
            parts.append(" ".join(bits[:1]))  # drop density; local single asset
            break
        return f"srcset={quote}{', '.join(parts)}{quote}" if parts else ""

    content = re.sub(r"""srcset=(["'])(.*?)\1""", srcset_repl, content, flags=re.I)
    content = re.sub(r"""\s+sizes=(["']).*?\1""", "", content, flags=re.I)
    content = re.sub(r"""\s+srcset=(["'])\1""", "", content)
    # drop inline wp dimensions that fight responsive CSS
    content = re.sub(r"""\s(?:width|height)=["']\d+["']""", "", content)
    content = re.sub(r'\sstyle="[^"]*"', "", content)
    content = re.sub(r"<span[^>]*>", "", content)
    content = content.replace("</span>", "")
    # drop duplicated leading h1
    content = re.sub(r"^\s*<h1[^>]*>[\s\S]*?</h1>", "", content, count=1, flags=re.I)
    content = re.sub(r"<p>\s*</p>", "", content)
    content = re.sub(r"\n{3,}", "\n\n", content)
    return content.strip()


def text_excerpt(html_content: str, fallback: str) -> str:
    text = re.sub(r"<[^>]+>", " ", html_content)
    text = html.unescape(re.sub(r"\s+", " ", text)).strip()
    if not text:
        text = html.unescape(re.sub(r"<[^>]+>", " ", fallback))
        text = re.sub(r"\s+", " ", text).strip()
    if len(text) > 180:
        text = text[:177].rsplit(" ", 1)[0] + "..."
    return text


def process_storefront() -> None:
    mapping = {
        "okc-hero-showroom-crowd.jpg": PHOTOS / "okc-hero-showroom-crowd.jpg",
        "okc-showroom-rifle-crowd.jpg": PHOTOS / "okc-showroom-rifle-crowd.jpg",
        "okc-counter-crowd.jpg": PHOTOS / "okc-counter-crowd.jpg",
        "okc-staccato-sico-booths.jpg": PHOTOS / "okc-staccato-sico-booths.jpg",
        "okc-cars-exterior-1.jpg": PHOTOS / "okc-cars-exterior-1.jpg",
        "okc-cars-exterior-2.jpg": PHOTOS / "okc-cars-exterior-2.jpg",
        "okc-staccato-lineup.jpg": PHOTOS / "okc-staccato-lineup.jpg",
        "okc-suppressors.jpg": PHOTOS / "okc-suppressors.jpg",
        "okc-showroom-empty.jpg": BACKUP_DIRS[0] / "2024/02/DSC09879-scaled.jpg",
        "okc-building-exterior.jpg": BACKUP_DIRS[0] / "2024/02/DSC09888-scaled.jpg",
        "okc-mezzanine.jpg": BACKUP_DIRS[0] / "2024/02/DSC09885-scaled.jpg",
        "okc-showroom-floor.jpg": BACKUP_DIRS[0] / "2024/02/DSC09880-scaled.jpg",
    }
    for name, src in mapping.items():
        dest = IMG_OUT / name
        compress_to_jpeg(src, dest, max_kb=350, max_w=2000)
        print(f"storefront {name}: {dest.stat().st_size // 1024} KB")

    logo_src = BACKUP_DIRS[0] / "2024/02/cropped-OKC-removebg-preview.png"
    logo_dest = BRAND_OUT / "okc-logo.png"
    # keep png logo, modest size
    subprocess.run(
        ["ffmpeg", "-y", "-i", str(logo_src), "-vf", "scale=256:-2", str(logo_dest)],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    peak = BACKUP_DIRS[0] / "2024/02/RA_LogoBIG.png"
    subprocess.run(
        ["ffmpeg", "-y", "-i", str(peak), "-vf", "scale=256:-2", str(BRAND_OUT / "peak.png")],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def main() -> int:
    ensure_dirs()
    process_storefront()

    posts = json.loads((SRC / "wp-posts.json").read_text())
    cats = {c["id"]: {"name": c["name"], "slug": c["slug"]} for c in json.loads((SRC / "wp-categories.json").read_text())}
    tags = {t["id"]: {"name": t["name"], "slug": t["slug"]} for t in json.loads((SRC / "wp-tags.json").read_text())}

    all_images: dict[str, list[str]] = {}
    cleaned_posts = []
    for p in posts:
        content = strip_related(p["content"]["rendered"])
        imgs = collect_post_images(content)
        for k, urls in imgs.items():
            all_images.setdefault(k, [])
            for u in urls:
                if u not in all_images[k]:
                    all_images[k].append(u)
        cleaned_posts.append((p, content, imgs))

    print(f"Downloading/compressing {len(all_images)} blog images...")
    mapping: dict[str, str] = {}
    failures: list[str] = []

    def work(item: tuple[str, list[str]]) -> tuple[str, str | None]:
        key, urls = item
        raw = fetch_image(key, urls)
        if not raw:
            return key, None
        out_name = slug_filename(key)
        dest = BLOG_OUT / out_name
        ok = compress_to_jpeg(raw, dest, max_kb=350, max_w=1600)
        if not ok:
            return key, None
        return key, f"/blog-media/{out_name}"

    with ThreadPoolExecutor(max_workers=8) as ex:
        futs = [ex.submit(work, item) for item in all_images.items()]
        for fut in as_completed(futs):
            key, local = fut.result()
            if local:
                mapping[key] = local
                print("OK", key, "->", local)
            else:
                failures.append(key)
                print("FAIL", key)

    # fallbacks for failures: topic-based local photos
    fallback = "/images/okc-hero-showroom-crowd.jpg"
    for key in failures:
        mapping[key] = fallback

    migrated = []
    for p, content, imgs in cleaned_posts:
        html_content = rewrite_html(content, mapping)
        # featured: first local image in rewritten content
        feat_match = re.search(r'src="(/blog-media/[^"]+|/images/[^"]+)"', html_content)
        featured = feat_match.group(1) if feat_match else "/images/okc-hero-showroom-crowd.jpg"
        title = html.unescape(re.sub("<[^>]+>", "", p["title"]["rendered"]))
        excerpt_html = p.get("excerpt", {}).get("rendered", "")
        categories = [cats[c] for c in p.get("categories", []) if c in cats and cats[c]["slug"] != "uncategorized"]
        post_tags = [tags[t] for t in p.get("tags", []) if t in tags]
        migrated.append(
            {
                "id": p["id"],
                "slug": p["slug"],
                "title": title,
                "date": p["date"],
                "modified": p["modified"],
                "excerpt": text_excerpt(html_content, excerpt_html),
                "contentHtml": html_content,
                "featuredImage": featured,
                "categories": categories,
                "tags": post_tags,
            }
        )

    migrated.sort(key=lambda x: x["date"], reverse=True)
    (CONTENT_OUT / "posts.json").write_text(json.dumps(migrated, indent=2, ensure_ascii=False))
    report = {
        "posts": len(migrated),
        "images": len(mapping),
        "failures": failures,
        "blog_media_files": len(list(BLOG_OUT.glob("*"))),
    }
    (CONTENT_OUT / "migrate-report.json").write_text(json.dumps(report, indent=2))
    print(json.dumps(report, indent=2))
    # verify no leftover wp hotlinks
    leftover = []
    for post in migrated:
        if "wp-content/uploads" in post["contentHtml"] or "rainierarmsokc.com/wp-content" in post["contentHtml"]:
            leftover.append(post["slug"])
    print("leftover hotlink posts:", leftover)
    return 0 if not leftover else 1


if __name__ == "__main__":
    sys.exit(main())
