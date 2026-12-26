#!/usr/bin/env python3
"""Monta team-dat/index.html a partir de las fuentes de esta carpeta.

    python3 team-dat/src/build.py
        Genera team-dat/index.html (la página que sirve Vercel).

    python3 team-dat/src/build.py --artifact RUTA.html
        Además genera el fragmento sin <html>/<head>/<body> que pide la
        vista previa de claude.ai (herramienta Artifact), con el editor de
        textos incluido (editor.js / editor.css). La web publicada no lo lleva.

Fuentes: styles.css, body.html, app.js y shader.frag.
index.html es un archivo generado: no se edita a mano.
"""
import json
import re
import sys
from pathlib import Path

SRC = Path(__file__).resolve().parent
OUT = SRC.parent / 'index.html'


def read(name):
    return (SRC / name).read_text(encoding='utf-8')


css = read('styles.css').strip()
body = read('body.html').strip()
js = read('app.js').strip()

# El shader se incrusta en el JavaScript sin comentarios ni sangrías.
lines = []
for ln in read('shader.frag').split('\n'):
    ln = re.sub(r'//.*$', '', ln).strip()
    if ln:
        lines.append(ln)
frag_min = '\n'.join(lines)
assert js.count("/*__FRAG__*/''") == 1, 'falta el marcador del shader en app.js'
js = js.replace("/*__FRAG__*/''", json.dumps(frag_min))

# Alto de pantalla fijo (--pantalla), medido antes de pintar nada. Ver el comentario del script.
pantalla_js = '''<script>
/* Alto de pantalla fijo para el diseño (--pantalla). En el navegador de Instagram la ventana cambia de
   alto cada vez que su barra aparece o se esconde (al bajar o subir); si las secciones siguieran ese alto,
   toda la página saltaría. Se mide al cargar y, en móviles y tabletas, solo se vuelve a medir si cambia
   el ancho (al girar la pantalla). En ordenadores sigue siempre el tamaño de la ventana. */
(function () {
  var raiz = document.documentElement, ancho = 0,
      tactil = window.matchMedia && matchMedia('(hover: none), (pointer: coarse)').matches;
  function medir() {
    var w = raiz.clientWidth, h = raiz.clientHeight || window.innerHeight;
    if (h < 240 || (tactil && w === ancho)) return;
    ancho = w;
    raiz.style.setProperty('--pantalla', h + 'px');
  }
  medir();
  window.addEventListener('resize', medir);
  document.addEventListener('DOMContentLoaded', medir);
})();
</script>'''

page = f'''<title>TEAM DAT · David Alzas Team</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preload" as="image" href="assets/fondos/hero-d.webp" media="(orientation: landscape)">
<link rel="preload" as="image" href="assets/fondos/hero-m.webp" media="(orientation: portrait)">
<link rel="preload" as="font" type="font/woff2" href="assets/fonts/anton-latin.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="assets/fonts/instrument-sans-latin.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="assets/fonts/jetbrains-mono-500-latin.woff2" crossorigin>
{pantalla_js}
<style>
{css}
</style>
</head>
<body>

{body}

<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/dist/lenis.min.js"></script>
<script>
{js}
</script>
'''
full = f'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="TEAM DAT – David Alzas Team: transformación física online para hombres de 25 a 45 años. Pierde grasa, gana músculo o recompón tu físico con una estrategia diseñada para ti y seguimiento 1 a 1.">
<meta property="og:title" content="TEAM DAT · David Alzas Team">
<meta property="og:description" content="Un equipo. Una estrategia para cada persona. Pierde grasa, gana músculo y mejora tu composición corporal con seguimiento 1 a 1.">
<link rel="canonical" href="https://www.davidalzascoach.com/">
<meta property="og:url" content="https://www.davidalzascoach.com/">
<meta property="og:image" content="https://www.davidalzascoach.com/assets/og.jpg">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_ES">
<meta property="og:site_name" content="TEAM DAT">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="TEAM DAT: Llevas años intentando perder grasa, pero tu barriga sigue ahí.">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#05070D">
<link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
<link rel="icon" type="image/png" href="assets/favicon.png">
<link rel="apple-touch-icon" href="assets/favicon.png">
<!-- PAGE:START -->
{page}<!-- PAGE:END -->
</body>
</html>
'''
OUT.write_text(full, encoding='utf-8')
print(f'index.html: {len(full)} caracteres (shader: {len(frag_min)})')

if '--artifact' in sys.argv:
    dst = Path(sys.argv[sys.argv.index('--artifact') + 1])
    dst.parent.mkdir(parents=True, exist_ok=True)
    # La vista previa lleva además el editor de textos (editor.js / editor.css):
    # aplica los textos guardados en edits.json antes de arrancar app.js.
    ed_css = read('editor.css').strip()
    ed_js = read('editor.js').strip()
    style_block = f'<style>\n{css}\n</style>'
    app_block = f'<script>\n{js}\n</script>'
    assert page.count(style_block) == 1 and page.count(app_block) == 1
    preview = page.replace(style_block, f'<style>\n{css}\n{ed_css}\n</style>')
    preview = preview.replace(app_block, '<script>\n' + ed_js + '\nwindow.__tdApp = function () {\n' + js + '\n};\nTDE.boot();\n</script>')
    # Descripción que claude.ai usa para encontrar la vista previa (no va en la web publicada)
    preview = preview.replace('</title>\n', '</title>\n<meta name="claude:search" content="Página de captación de TEAM DAT, un servicio de entrenamiento online para perder grasa. Cuenta la historia del entrenador con fotos reales, el método, resultados de clientes y preguntas frecuentes, y termina con la reserva de una llamada y un formulario de solicitud. Diseño oscuro azul noche, titulares grandes en mayúsculas y animaciones al hacer scroll. También: landing page, web de entrenador personal, página de ventas.">\n', 1)
    dst.write_text(preview.replace('</head>\n<body>\n', '').strip() + '\n', encoding='utf-8')
    print(f'fragmento para la vista previa (con editor de textos): {dst}')
