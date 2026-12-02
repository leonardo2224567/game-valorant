"""Teste de fluxo: percorre menu → partida → fim para cada modo.
Uso: npx vite --port 5199 &  python3 tests/flow.py  (requer playwright + chrome)."""
import asyncio, json, sys
from playwright.async_api import async_playwright

URL = "http://127.0.0.1:5199/?debug"
CHROME = "/usr/bin/google-chrome"

async def run_mode(browser, mode_id, expect):
    page = await (await browser.new_context(viewport={"width": 1100, "height": 650})).new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    await page.goto(URL)
    await page.wait_for_timeout(2000)
    await page.fill("#profile-input", "Teste_01")
    await page.click("#profile-form button[type=submit]")
    await page.wait_for_timeout(800)
    await page.evaluate("localStorage.setItem('x','1')")
    await page.evaluate(f"document.querySelector('[data-mode-id=\"{mode_id}\"]').click()")
    await page.wait_for_timeout(500)
    await page.click("#deploy-button")
    await page.wait_for_timeout(3500)
    snap = await page.evaluate("__strike.snapshot()")
    ok = snap["matchActive"]
    await page.evaluate("__strike.skipBuy()")
    await page.wait_for_timeout(1500)
    result = await expect(page)
    print(("OK  " if ok and result and not errors else "FAIL"), mode_id, json.dumps(await page.evaluate("__strike.snapshot()")), errors[:2])
    await page.context.close()
    return ok and result and not errors

async def tactical(page):
    await page.evaluate("__strike.killEnemies()")
    await page.wait_for_timeout(800)
    s = await page.evaluate("__strike.snapshot()")
    return s["phase"] == "post" and s["teamWins"]["ally"] == 1

async def deathmatch(page):
    await page.evaluate("__strike.killEnemies()")
    await page.wait_for_timeout(500)
    s = await page.evaluate("__strike.snapshot()")
    return s["phase"] == "live" and s["teamKills"]["ally"] == 5

async def armsrace(page):
    await page.evaluate("__strike.killEnemies(2)")
    await page.wait_for_timeout(300)
    s = await page.evaluate("__strike.snapshot()")
    return s["armsLevel"] == 2

async def training(page):
    for _ in range(3):
        await page.evaluate("__strike.killEnemies()")
        await page.evaluate("__strike.respawnAll()")
        await page.wait_for_timeout(400)
    s = await page.evaluate("__strike.snapshot()")
    return not s["matchActive"]

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"])
        checks = [("quick", tactical), ("deathmatch", deathmatch), ("arms-race", armsrace), ("training", training)]
        results = [await run_mode(b, m, e) for m, e in checks]
        await b.close()
        sys.exit(0 if all(results) else 1)

asyncio.run(main())
