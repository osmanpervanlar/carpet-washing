"""Kaynak JPG/PNG görsellerden web için WebP sürümleri ve ikonlar üretir.
Kullanım: python3 scripts/optimize-images.py  (proje kök klasöründen)"""
from pathlib import Path
from PIL import Image, ImageOps

SRC = Path("kaynak-gorseller")  # orijinal büyük görseller (yayına gitmez)
OUT = Path("public/img")
OUT.mkdir(exist_ok=True)

# (kaynak, çıktı adı, genişlikler)
JOBS = [
    ("wash_machine_2.jpg", "fabrika-hali-yikama-makinesi", [800, 1600]),
    ("rug-washing4.jpg", "hali-yikama", [640]),
    ("armchair-washing2.jpg", "koltuk-yikama", [640]),
    ("curtain-washing.jpg", "perde-yikama", [640]),
    ("rolling_blind.jpg", "stor-perde-yikama", [640]),
    ("blanket-washing.jpg", "yorgan-battaniye-yikama", [640]),
    ("bed_washing.jpg", "yatak-yikama", [640]),
    ("carpet_wash_machine.jpg", "hali-yikama-fabrikasi", [900]),
    ("rug-washing1.jpg", "yerinde-koltuk-hali-temizligi", [900]),
]

def save(im, name, w, ratio=None):
    im = ImageOps.exif_transpose(im).convert("RGB")
    if ratio:  # kırp (en/boy)
        tw, th = im.width, int(im.width / ratio)
        if th > im.height:
            th, tw = im.height, int(im.height * ratio)
        im = ImageOps.fit(im, (tw, th))
    if im.width > w:
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    p = OUT / f"{name}-{w}.webp"
    im.save(p, "WEBP", quality=72, method=6)
    print(p, im.size, p.stat().st_size // 1024, "KB")

for src, name, widths in JOBS:
    im = Image.open(SRC / src)
    for w in widths:
        save(im, name, w, ratio=4 / 3 if w == 640 else None)

# Logo ve ikonlar artık SVG: public/img/logo.svg, public/img/logo-beyaz.svg, public/favicon.svg
logo = Image.open("public/logo.png").convert("RGBA")

# Sosyal medya paylaşım görseli 1200x630
og = ImageOps.fit(Image.open(SRC / "wash_machine_2.jpg").convert("RGB"), (1200, 630)).convert("RGBA")
panel = Image.new("RGBA", (560, 230), (255, 255, 255, 240))
lg = logo.copy(); lg.thumbnail((480, 170), Image.LANCZOS)
panel.alpha_composite(lg, ((560 - lg.width) // 2, (230 - lg.height) // 2))
og.alpha_composite(panel, (60, 200))
og.convert("RGB").save("public/og-image.jpg", quality=82)
print("og ok")
