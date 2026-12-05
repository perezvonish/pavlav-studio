"""Картинки для SEO в public/: превью для соцсетей и иконки сайта.

Запуск (нужен Pillow):  python scripts/generate-seo-images.py
Результат коммитится — при сборке сайта скрипт не нужен.

  og-image.jpg          1200×630 — превью ссылки в Telegram, Instagram, Facebook (og:image)
  favicon.ico           16/32/48 — вкладка браузера
  favicon-32.png        32×32
  apple-touch-icon.png  180×180 — иконка на экране iPhone
  icon-192.png, icon-512.png — для site.webmanifest (Android) и logo в JSON-LD
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "src" / "assets" / "img"
PUBLIC = ROOT / "public"

CREAM = (243, 227, 206)
CHERRY = (153, 44, 37)


def fit(logo: Image.Image, width: int) -> Image.Image:
    height = round(logo.height * width / logo.width)
    return logo.resize((width, height), Image.LANCZOS)


def og_image() -> None:
    w, h = 1200, 630
    texture = Image.open(IMG / "textures" / "waves.jpg").convert("RGB")
    side = max(w, h)
    bg = texture.resize((side, side), Image.LANCZOS).crop((0, (side - h) // 2, w, (side - h) // 2 + h))

    # Кремовая карточка с мягкой тенью, как на заглушке «Скоро открытие»
    cw, ch, r = 640, 430, 36
    x0, y0 = (w - cw) // 2, (h - ch) // 2
    shadow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle((x0, y0 + 14, x0 + cw, y0 + ch + 14), r, fill=(61, 43, 34, 90))
    shadow = shadow.filter(ImageFilter.GaussianBlur(22))
    canvas = Image.alpha_composite(bg.convert("RGBA"), shadow)
    ImageDraw.Draw(canvas).rounded_rectangle((x0, y0, x0 + cw, y0 + ch), r, fill=CREAM + (255,))

    logo = fit(Image.open(IMG / "logo-red.png").convert("RGBA"), 440)
    canvas.alpha_composite(logo, ((w - logo.width) // 2, (h - logo.height) // 2))
    canvas.convert("RGB").save(PUBLIC / "og-image.jpg", quality=88, optimize=True, progressive=True)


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
