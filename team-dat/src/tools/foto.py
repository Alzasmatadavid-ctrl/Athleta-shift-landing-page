#!/usr/bin/env python3
"""Prepara una foto real para la web: recorte, tamaño y WebP sin metadatos.

    python3 team-dat/src/tools/foto.py FOTO SALIDA.webp X0,Y0,X1,Y1 ANCHO [CALIDAD]

X0,Y0,X1,Y1 es la caja de recorte en píxeles de la foto original (se gira
antes según su EXIF, como la ve el móvil). ANCHO es el ancho final en
píxeles; el alto sale de la proporción de la caja. CALIDAD (por defecto 80)
es la calidad WebP.

La WebP sale sin metadatos (ni EXIF, ni GPS, ni perfil de color). Si la foto
trae un perfil que no es sRGB, primero se convierte a sRGB.

Solo recorta y reduce: no retoca la cara ni el cuerpo, ni con IA ni a mano
(ver NOTAS.md).
"""
import io
import sys
from pathlib import Path

from PIL import Image, ImageCms, ImageOps

src, dst, caja, ancho = sys.argv[1], Path(sys.argv[2]), sys.argv[3], int(sys.argv[4])
calidad = int(sys.argv[5]) if len(sys.argv) > 5 else 80

im = ImageOps.exif_transpose(Image.open(src))
icc = im.info.get('icc_profile')
if icc:
    perfil = ImageCms.ImageCmsProfile(io.BytesIO(icc))
    if 'srgb' not in ImageCms.getProfileDescription(perfil).lower():
        im = ImageCms.profileToProfile(im.convert('RGB'), perfil, ImageCms.createProfile('sRGB'), outputMode='RGB')
im = im.convert('RGB')

x0, y0, x1, y1 = (int(v) for v in caja.split(','))
recorte = im.crop((x0, y0, x1, y1))
alto = round(ancho * (y1 - y0) / (x1 - x0))
recorte.resize((ancho, alto), Image.LANCZOS).save(dst, 'WEBP', quality=calidad, method=6)
print(f'{Path(src).name} {im.width}x{im.height} → caja {x1 - x0}x{y1 - y0} → {dst.name} {ancho}x{alto}, {dst.stat().st_size // 1024} KB')
