"""Make the 720 px copy of every blog image that phones load. Usage: python scripts/small-images.py"""
from pathlib import Path
from PIL import Image

for src in sorted((Path(__file__).parent.parent / "public/images/blog").glob("*.webp")):
    small = src.with_name(f"{src.stem}-720.webp")
    if src.stem.endswith("-720") or small.exists():
        continue
    im = Image.open(src).convert("RGB")
    im.resize((720, round(im.height * 720 / im.width)), Image.LANCZOS).save(small, quality=80, method=6)
    print(small.name, f"{src.stat().st_size // 1024} KB -> {small.stat().st_size // 1024} KB")
