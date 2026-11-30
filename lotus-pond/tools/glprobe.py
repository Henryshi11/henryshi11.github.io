import sys, json
from playwright.sync_api import sync_playwright
html = """<canvas id=c width=64 height=64></canvas><script>
const gl=document.getElementById('c').getContext('webgl2');
const o={webgl2:!!gl};
if(gl){o.renderer=gl.getParameter(gl.RENDERER);o.maxTex=gl.getParameter(gl.MAX_TEXTURE_SIZE);
o.extCBF=!!gl.getExtension('EXT_color_buffer_float');o.extCBHF=!!gl.getExtension('EXT_color_buffer_half_float');
o.floatLinear=!!gl.getExtension('OES_texture_float_linear');o.floatBlend=!!gl.getExtension('EXT_float_blend');
o.maxSamples=gl.getParameter(gl.MAX_SAMPLES);o.maxDrawBuf=gl.getParameter(gl.MAX_DRAW_BUFFERS);}
document.title=JSON.stringify(o);</script>"""
with sync_playwright() as p:
    for args in (["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"],["--use-gl=angle","--use-angle=swiftshader-webgl","--enable-unsafe-swiftshader"]):
        try:
            b = p.chromium.launch(args=args)
            pg = b.new_page()
            pg.set_content(html)
            print(args[0], pg.title())
            b.close()
            break
        except Exception as e:
            print("fail", args, str(e)[:300])
