#!/usr/bin/env python3
"""Prepara el retrato de David para la web (sección Historia).

    python3 team-dat/src/tools/retrato.py FOTO_ORIGINAL [CENTRO_X]

Recorta la foto a 4:5 y la guarda en WebP en cuatro anchos (480, 640, 800 y
1000 px) como team-dat/assets/david-retrato-ANCHO.webp. CENTRO_X es el centro
horizontal del cuerpo en píxeles de la foto original (por defecto, el centro
de la imagen). Si la foto es más alta que 4:5, se recorta el alto, centrado.

Las WebP salen sin metadatos (ni EXIF ni perfil de color). Si la foto no está
en sRGB, primero se convierte a sRGB, que es lo que el navegador supone.

Solo recorta y reduce: no retoca la cara ni el cuerpo, ni con IA ni a mano
(ver NOTAS.md).
"""
import io
import sys
from pathlib import Path

from PIL import Image, ImageCms

ANCHOS = {480: 80, 640: 80, 800: 80, 1000: 78}   # ancho: calidad WebP

src = Path(sys.argv[1])
assets = Path(__file__).resolve().parents[2] / 'assets'
im = Image.open(src)

icc = im.info.get('icc_profile')
if icc:
    perfil = ImageCms.ImageCmsProfile(io.BytesIO(icc))
    nombre = ImageCms.getProfileDescription(perfil).strip()
    if 'srgb' not in nombre.lower():
        print(f'perfil de color «{nombre}»: se convierte a sRGB')
        im = ImageCms.profileToProfile(im.convert('RGB'), perfil, ImageCms.createProfile('sRGB'), outputMode='RGB')
im = im.convert('RGB')

W, H = im.size
if W / H > 4 / 5:                      # más ancha que 4:5: se recorta el ancho
    cw, ch = round(H * 4 / 5), H
    cx = int(sys.argv[2]) if len(sys.argv) > 2 else W // 2
    left, top = max(0, min(W - cw, cx - cw // 2)), 0
else:                                   # más alta: se recorta el alto, centrado
    cw, ch = W, round(W * 5 / 4)
    left, top = 0, (H - ch) // 2
recorte = im.crop((left, top, left + cw, top + ch))
print(f'original {W}x{H} · recorte 4:5 desde x={left}, y={top}: {cw}x{ch}')

for ancho, calidad in ANCHOS.items():
    if ancho > cw:
        print(f'  {ancho} px: la foto no da para tanto, se omite')
        continue
    alto = round(ancho * 5 / 4)
    dst = assets / f'david-retrato-{ancho}.webp'
    recorte.resize((ancho, alto), Image.LANCZOS).save(dst, 'WEBP', quality=calidad, method=6)
    print(f'  {dst.name}: {ancho}x{alto}, {dst.stat().st_size // 1024} KB')
