"""Click-test the new controls on a local server."""
import sys
from playwright.sync_api import sync_playwright

base = sys.argv[1]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
    pg = b.new_page(viewport={"width": 390, "height": 760}, has_touch=True, is_mobile=True)
    errors = []
    pg.on("pageerror", lambda e: errors.append(str(e)))

    pg.goto(base + "/rounds", wait_until="networkidle")
    print("age field hidden at start:", not pg.locator("#age").is_visible())
    pg.get_by_role("button", name="ฉันสมัครได้ไหม").click()
    pg.locator("#age").fill("60")
    pg.wait_for_timeout(400)
    print("after age 60:", pg.locator("[aria-live=polite]").first.inner_text())

    pg.goto(base + "/countries/israel", wait_until="networkidle")
    cards = lambda: pg.locator("#routes article:visible").count()
    print("israel cards before:", cards())
    pg.locator("#routes summary").click()
    print("israel cards after:", cards())

    pg.goto(base + "/rounds/183-2569", wait_until="networkidle")
    pg.get_by_role("link", name="ติดต่อบริษัทที่ได้รับอนุญาต").click()
    pg.wait_for_timeout(1500)
    print("agency block top (px):", round(pg.locator("#agency").bounding_box()["y"]))
    print("footnote:", pg.get_by_text("ที่มา: หนังสืออนุญาต").inner_text())
    print("page errors:", errors)
    b.close()
