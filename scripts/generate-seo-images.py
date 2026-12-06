"""Картинки для SEO в public/: превью для соцсетей и иконки сайта.

Запуск (нужен Pillow):  python scripts/generate-seo-images.py
Результат коммитится — при сборке сайта скрипт не нужен.

  og-image.jpg          1200×630 — превью ссылки в Telegram, Instagram, Facebook (og:image): логотип + фото козочек
  favicon.ico           16/32/48 — вкладка браузера
  favicon-32.png        32×32
  apple-touch-icon.png  180×180 — иконка на экране iPhone
  icon-192.png, icon-512.png — для site.webmanifest (Android) и logo в JSON-LD
"""

from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "src" / "assets" / "img"
PUBLIC = ROOT / "public"

CREAM = (243, 227, 206)
CHERRY = (153, 44, 37)


def fit(logo: Image.Image, width: int) -> Image.Image:
    height = round(logo.height * width / logo.width)
    return logo.resize((width, height), Image.LANCZOS)


def og_image() -> None:
    """Слева логотип на креме, справа фото трёх козочек с первого экрана."""
    w, h = 1200, 630
    canvas = Image.new("RGB", (w, h), CREAM)

    photo = Image.open(IMG / "hero-fanfare-960.webp").convert("RGB")
    photo = fit(photo, 600)  # 600×800
    canvas.paste(photo.crop((0, 150, 600, 150 + h)), (600, 0))

    logo = fit(Image.open(IMG / "logo-red.png").convert("RGBA"), 380)
    canvas.paste(logo, (110, (h - logo.height) // 2), logo)
    canvas.save(PUBLIC / "og-image.jpg", quality=88, optimize=True, progressive=True)

def icon(size: int, *, rounded: bool) -> Image.Image:
    """Кремовый логотип на вишнёвом фоне — читается даже в 16 px."""
    scale = 4  # рисуем крупнее и уменьшаем — ровные края
    s = size * scale
    canvas = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    draw = ImageDraw.Draw(canvas)
    if rounded:
        draw.rounded_rectangle((0, 0, s - 1, s - 1), round(s * 0.22), fill=CHERRY + (255,))
    else:
        draw.rectangle((0, 0, s, s), fill=CHERRY + (255,))
    logo = fit(Image.open(IMG / "logo-cream.png").convert("RGBA"), round(s * 0.74))
    canvas.alpha_composite(logo, ((s - logo.width) // 2, (s - logo.height) // 2))
    return canvas.resize((size, size), Image.LANCZOS)


def main() -> None:
    PUBLIC.mkdir(exist_ok=True)
    og_image()
    icon(32, rounded=True).save(PUBLIC / "favicon-32.png", optimize=True)
    icon(48, rounded=True).save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    # iOS сам скругляет углы — фон на весь квадрат
    icon(180, rounded=False).convert("RGB").save(PUBLIC / "apple-touch-icon.png", optimize=True)
    icon(192, rounded=False).save(PUBLIC / "icon-192.png", optimize=True)
    icon(512, rounded=False).save(PUBLIC / "icon-512.png", optimize=True)
    for name in ["og-image.jpg", "favicon.ico", "favicon-32.png", "apple-touch-icon.png", "icon-192.png", "icon-512.png"]:
        print(f"  public/{name}  {(PUBLIC / name).stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
