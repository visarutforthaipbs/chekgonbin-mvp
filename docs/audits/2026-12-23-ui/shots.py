"""Phone/desktop viewport slices -> one sheet per route. usage: shots.py <base> <outdir>"""
import io
import sys
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

ROUTES = {
    "home": "/", "rounds": "/rounds", "permit": "/rounds/183-2569", "israel": "/countries/israel",
    "emergency": "/emergency", "women": "/women", "agencies": "/agencies", "about": "/about",
    "report": "/report-scam",
}
base, out = sys.argv[1].rstrip("/"), Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME)
    for name, path in ROUTES.items():
        for tag, w, h, n in (("m", 390, 760, 4), ("d", 1280, 800, 2)):
            ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1,
                                is_mobile=w < 600, has_touch=w < 600, reduced_motion="reduce")
            pg = ctx.new_page()
            pg.goto(base + path, wait_until="load", timeout=60000)
            pg.wait_for_timeout(2500)
            total = pg.evaluate("document.documentElement.scrollHeight")
            shots = []
            for i in range(n):
                y = i * (h - 80)
                if i and y >= total - 100:
                    break
                pg.evaluate(f"window.scrollTo(0,{y})")
                pg.wait_for_timeout(500)
                shots.append(Image.open(io.BytesIO(pg.screenshot())).convert("RGB"))
            gap = 16
            sheet = Image.new("RGB", (len(shots) * w + (len(shots) - 1) * gap, h), (255, 0, 255))
            for i, s in enumerate(shots):
                sheet.paste(s, (i * (w + gap), 0))
            sheet.save(out / f"{name}-{tag}.png")
            print(name, tag, "page height", total)
            ctx.close()
    b.close()
