#!/usr/bin/env python3
"""Builds js/icon-sigs.js: a 12x12 colour signature per texture, used by the screenshot import
to recognise items in the browser (canvas pixels of local files cannot be read on file://).
Run from the site folder after adding textures:  python3 tools/make_icon_sigs.py"""
import os, base64, json
from PIL import Image
N = 12; BG = (139, 139, 139)  # Minecraft slot colour
out = {}
for folder in sorted(os.listdir('textures')):
    d = os.path.join('textures', folder)
    if not os.path.isdir(d) or folder == 'mobs': continue  # mobs never appear in inventory slots
    for f in sorted(os.listdir(d)):
        if not f.endswith('.png'): continue
        im = Image.open(os.path.join(d, f)).convert('RGBA')
        bg = Image.new('RGBA', im.size, BG + (255,)); bg.alpha_composite(im)
        sm = bg.convert('RGB').resize((N, N), Image.BOX)
        out[f'textures/{folder}/{f}'] = base64.b64encode(sm.tobytes()).decode()
with open('js/icon-sigs.js', 'w') as fh:
    fh.write('window.BB_SIGS={n:%d,s:%s};' % (N, json.dumps(out, separators=(',', ':'))))
print(len(out), 'signatures')
