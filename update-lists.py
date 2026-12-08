#!/usr/bin/env python3
"""Run this after adding/removing images:  python3 update-lists.py
Rewrites the image list inside every gallery page (Anime/, Cars/, ...)."""
import os, re, glob

for page in sorted(glob.glob('*/index.html')):
    folder = os.path.dirname(page)
    nums = sorted(int(f[:-5]) for f in os.listdir(folder)
                  if f.endswith('.webp') and f[:-5].isdigit())
    s = open(page, encoding='utf-8').read()
    new = '/*IMAGES*/' + repr(nums).replace(' ', '') + '/*END*/'
    s2, n = re.subn(r'/\*IMAGES\*/.*?/\*END\*/', lambda m: new, s, flags=re.S)
    if n:
        open(page, 'w', encoding='utf-8').write(s2)
        print(f'{folder}: {len(nums)} images')
