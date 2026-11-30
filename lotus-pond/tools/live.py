import sys, time
from playwright.sync_api import sync_playwright
args = ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--allow-file-access-from-files"]
with sync_playwright() as p:
    b = p.chromium.launch(args=args)
    pg = b.new_page(viewport={'width': 960, 'height': 540})
    logs = []
    pg.on('console', lambda m: logs.append(f'[{m.type}] {m.text}'))
    pg.on('pageerror', lambda e: logs.append(f'[pageerror] {e}'))
    t0 = time.time()
    pg.goto('file:///home/claude/lotus-pond/dist/index.html')
    pg.wait_for_function('window.__pond && window.__pond.ready', timeout=300000)
    print('ready after %.1fs' % (time.time()-t0))
    pg.wait_for_timeout(3000)
    # real mouse path + click
    pg.mouse.move(100, 400)
    for i in range(12):
        pg.mouse.move(100 + i*40, 400 - i*18); pg.wait_for_timeout(30)
    pg.mouse.click(520, 200)
    pg.wait_for_timeout(1500)
    print(pg.evaluate("JSON.stringify({time:__pond.time.toFixed(1), scale:__pond.settings.renderScale, w:__pond.W, h:__pond.H, fishPanic:__pond.fish.fish.filter(f=>f.panic>0).length})"))
    pg.screenshot(path='shots/live.png')
    # host property hooks
    pg.evaluate("window.livelyPropertyListener('weather',2); window.livelyPropertyListener('fishCount',12); window.wallpaperPropertyListener.applyUserProperties({quality:{value:1}})")
    pg.wait_for_timeout(2000)
    print(pg.evaluate("JSON.stringify({weather:__pond.settings.weather, fish:__pond.fish.fish.length, scale:__pond.settings.renderScale})"))
    print('\n'.join(l for l in logs if 'Driver' not in l)[:1500])
    b.close()
