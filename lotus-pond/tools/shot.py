#!/usr/bin/env python3
"""Headless-Chromium frame grabber for the pond.

usage: shot.py OUTDIR SCRIPT.json [--w 960 --h 540 --bed 1024 --dx 0.011]
SCRIPT is a list of steps:
  {"advance": seconds, "dt": 0.0166}
  {"weather": 0..1}  / {"mode": "auto|sunny|rain"}
  {"pointer": [u,v]} {"click": [u,v]}
  {"shot": "name"}         -> OUTDIR/name.png
  {"eval": "js"}           -> prints result
"""
import sys, json, base64, time, os, argparse
from playwright.sync_api import sync_playwright

ap = argparse.ArgumentParser()
ap.add_argument('out'); ap.add_argument('script')
ap.add_argument('--w', type=int, default=960); ap.add_argument('--h', type=int, default=540)
ap.add_argument('--bed', type=int, default=1024); ap.add_argument('--dx', type=float, default=0.011)
from pathlib import Path
ap.add_argument('--url', default=(Path(__file__).resolve().parents[1] / 'release/LotusPond/index.html').as_uri())
ap.add_argument('--extra', default='')
a = ap.parse_args()
os.makedirs(a.out, exist_ok=True)
steps = json.load(open(a.script))
args = ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist",
        "--allow-file-access-from-files", "--disable-gpu-vsync"]
with sync_playwright() as p:
    b = p.chromium.launch(args=args)
    pg = b.new_page(viewport={'width': a.w, 'height': a.h})
    logs = []
    pg.on('console', lambda m: logs.append(f'[{m.type}] {m.text}'))
    pg.on('pageerror', lambda e: logs.append(f'[pageerror] {e}'))
    url = f"{a.url}?test=1&w={a.w}&h={a.h}&bed={a.bed}&dx={a.dx}{a.extra}"
    t0 = time.time()
    pg.goto(url)
    try:
        pg.wait_for_function('window.__pond && window.__pond.ready', timeout=240000)
    except Exception as e:
        print('NOT READY', e)
        print('\n'.join(logs[:40]))
        b.close(); sys.exit(1)
    print(f'ready in {time.time()-t0:.1f}s')
    for s in steps:
        t1 = time.time()
        if 'advance' in s:
            pg.evaluate("([s,dt])=>window.__pond.advanceSim(s,dt)", [s['advance'], s.get('dt', 1/60)])
        elif 'weather' in s:
            pg.evaluate("(w)=>{window.__pond.weather.fixed=w}", s['weather'])
        elif 'mode' in s:
            pg.evaluate("(m)=>{window.__pond.settings.weather=m}", s['mode'])
        elif 'pointer' in s:
            pg.evaluate("([u,v])=>window.__pond.pointerAt(u,v)", s['pointer'])
        elif 'click' in s:
            pg.evaluate("([u,v])=>window.__pond.clickAt(u,v)", s['click'])
        elif 'eval' in s:
            print('eval ->', pg.evaluate(s['eval']))
        elif 'shot' in s:
            d = pg.evaluate("()=>{window.__pond.render(); return window.__pond.canvas.toDataURL('image/png')}")
            open(os.path.join(a.out, s['shot'] + '.png'), 'wb').write(base64.b64decode(d.split(',')[1]))
            print(f"shot {s['shot']} ({time.time()-t1:.1f}s)")
    if logs:
        print('--- console ---'); print('\n'.join(logs[:60]))
    b.close()
