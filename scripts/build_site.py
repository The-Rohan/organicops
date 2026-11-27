"""Copy the public website into a clean output folder for static hosting."""

import argparse
from pathlib import Path
import shutil
from urllib.parse import urlparse

PUBLIC_FILES = [
    "index.html",
    "styles.css",
    "app.js",
    "privacy.html",
    "thank-you.html",
    "shopify-seo.html",
    "woocommerce-seo.html",
    "ecommerce-technical-seo.html",
    "ecommerce-content-seo.html",
    "robots.txt",
    "sitemap.xml",
]

parser = argparse.ArgumentParser()
parser.add_argument("--output", required=True, type=Path)
parser.add_argument("--url", required=True)
args = parser.parse_args()
base_url = args.url.rstrip("/")
if urlparse(base_url).scheme != "https" or not urlparse(base_url).netloc:
    parser.error("--url must be an absolute HTTPS URL")

root = Path(__file__).resolve().parent.parent
output = args.output.resolve()
if output.exists():
    parser.error("--output must be a new directory")
output.mkdir(parents=True)

for name in PUBLIC_FILES:
    content = (root / name).read_text()
    content = content.replace("https://organicops.com", base_url)
    (output / name).write_text(content)

shutil.copytree(
    root / "assets",
    output / "assets",
    ignore=shutil.ignore_patterns("SOURCES.md"),
)
(output / ".nojekyll").touch()
print(f"Built site for {base_url}/ in {output}")
