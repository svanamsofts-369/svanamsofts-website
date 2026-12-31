from html.parser import HTMLParser
from pathlib import Path
import hashlib
import struct
import sys

ROOT = Path(__file__).resolve().parents[1]
PAGES = ["index.html", "downloads.html", "about.html", "solutions.html", "products.html", "404.html", "pocketdental-pro/index.html", "pocketdental-pro/free-trial.html"]
EXPECTED = {
    "assets/brand/official-wordmark.png": {
        "sha256": "ee886f11dedf2f3d763b1db063fd62bb34496b374acfe38d3acd656fa496fc52",
        "dimensions": (1450, 265),
    },
    "assets/brand/official-app-icon.png": {
        "sha256": "fd040572efe0be942663c5018a92ec9e3c1763c8466b952826140cb0db4d9c2d",
        "dimensions": (183, 183),
    },
}

class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.refs = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        for key in ("href", "src"):
            value = attrs.get(key)
            if value:
                self.refs.append((key, value))

errors = []
for page in PAGES:
    path = ROOT / page
    if not path.is_file():
        errors.append(f"Missing page: {page}")
        continue
    parser = PageParser()
    parser.feed(path.read_text(encoding="utf-8"))
    for kind, ref in parser.refs:
        if ref.startswith(("https://", "http://", "mailto:", "tel:", "data:")):
            continue
        if ref.startswith("#"):
            if ref[1:] and ref[1:] not in parser.ids:
                errors.append(f"{page}: missing anchor #{ref[1:]}")
            continue
        local_path, _, fragment = ref.partition("#")
        local_path = local_path.partition("?")[0]
        if local_path in ("", "/"):
            target = path if local_path == "" else ROOT / "index.html"
        else:
            target = ROOT / local_path.lstrip("/")
            if local_path.endswith("/"):
                target = target / "index.html"
        if not target.is_file():
            errors.append(f"{page}: missing {kind} target {ref}")
        elif fragment and target.suffix == ".html":
            target_parser = PageParser()
            target_parser.feed(target.read_text(encoding="utf-8"))
            if fragment not in target_parser.ids:
                errors.append(f"{page}: missing target anchor {ref}")

for rel, spec in EXPECTED.items():
    path = ROOT / rel
    if not path.is_file():
        errors.append(f"Missing approved brand master: {rel}")
        continue
    data = path.read_bytes()
    digest = hashlib.sha256(data).hexdigest()
    if digest != spec["sha256"]:
        errors.append(f"Brand master hash mismatch: {rel} ({digest})")
    if len(data) < 24 or data[:8] != b"\x89PNG\r\n\x1a\n":
        errors.append(f"Invalid PNG file: {rel}")
        continue
    dimensions = struct.unpack(">II", data[16:24])
    if dimensions != spec["dimensions"]:
        errors.append(f"Brand master dimensions mismatch: {rel} ({dimensions})")

if errors:
    print("\n".join(f"ERROR: {item}" for item in errors))
    sys.exit(1)
print(f"PASS: {len(PAGES)} HTML pages, local links, anchors and both locked brand masters verified.")
