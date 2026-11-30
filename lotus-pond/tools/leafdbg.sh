#!/bin/bash
# usage: leafdbg.sh name
node build.mjs >/dev/null && python3 tools/shot.py shots tools/t6.json --w 1280 --h 720 --bed 1024 >/dev/null 2>&1 && python3 -c "
from PIL import Image
a=Image.open('shots/e_a.png'); a.crop((1040,200,1280,400)).resize((720,600),Image.LANCZOS).save('shots/dbg_$1.png')"
