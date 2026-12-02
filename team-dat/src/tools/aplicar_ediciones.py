#!/usr/bin/env python3
"""Pasa a body.html los textos que David guardó con el editor de la vista previa.

    python3 tools/aplicar_ediciones.py edits.json [body.html]

edits.json es el archivo que guarda el editor en la vista previa de claude.ai
({"edits": {"e12": "texto", ...}}). Cada clave es el data-e de un elemento de
body.html. Del texto solo se conservan <em> (destacado en azul), <strong>, <b>,
<small> y <br>; todo lo demás se queda en texto plano. Después: build.py.
"""
import html
import json
import re
import sys
from html.parser import HTMLParser

KEEP = {'em': 'em', 'i': 'em', 'strong': 'strong', 'b': 'b', 'small': 'small', 'br': 'br'}


class Clean(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out = []
        self.open = []

    def handle_starttag(self, tag, attrs):
        name = KEEP.get(tag)
        if name == 'br':
            self.out.append('<br>')
        elif name:
            self.out.append(f'<{name}>')
            self.open.append(name)
        else:
            self.open.append(None)

    def handle_startendtag(self, tag, attrs):
        if KEEP.get(tag) == 'br':
            self.out.append('<br>')

    def handle_endtag(self, tag):
        if tag == 'br' or not self.open:
            return
        name = self.open.pop()
        if name:
            self.out.append(f'</{name}>')

    def handle_data(self, data):
        self.out.append(html.escape(data, quote=False))

    def result(self):
        while self.open:
            name = self.open.pop()
            if name:
                self.out.append(f'</{name}>')
        text = ''.join(self.out).replace(' ', '&nbsp;')
        text = re.sub(r'(<br>\s*)+$', '', text)
        text = re.sub(r'\s+', ' ', text).strip()
        return re.sub(r'^(?:&nbsp;|\s)+|(?:&nbsp;|\s)+$', '', text)


def clean(value):
    p = Clean()
    p.feed(str(value))
    p.close()
    return p.result()


def main():
    edits_path = sys.argv[1]
    body_path = sys.argv[2] if len(sys.argv) > 2 else 'body.html'
    data = json.load(open(edits_path, encoding='utf-8'))
    edits = data.get('edits', data)
    src = open(body_path, encoding='utf-8').read()
    done, missing = [], []
    for key, value in edits.items():
        if not re.fullmatch(r'e\d+', key) or not isinstance(value, str):
            missing.append(key)
            continue
        pat = re.compile(r'(<(\w+)\b[^>]*\sdata-e="' + key + r'"[^>]*>)(.*?)(</\2>)', re.S)
        m = pat.search(src)
        if not m:
            missing.append(key)
            continue
        new = clean(value)
        if m.group(3) != new:
            src = src[:m.start(3)] + new + src[m.end(3):]
            done.append(key)
    # El aria-label del titular de la portada sigue al texto visible
    h1 = re.search(r'(<h1 class="hero-title" aria-label=")([^"]*)(">)(.*?)(</h1>)', src, re.S)
    if h1:
        visible = re.sub(r'<svg.*?</svg>', '', h1.group(4), flags=re.S)
        visible = html.unescape(re.sub(r'<[^>]+>', ' ', visible))
        visible = re.sub(r'\s+', ' ', visible).replace(' ,', ',').replace(' .', '.').strip()
        if visible:
            src = src[:h1.start(2)] + html.escape(visible, quote=True) + src[h1.end(2):]
    open(body_path, 'w', encoding='utf-8').write(src)
    print(f'textos cambiados: {len(done)} {done}')
    if missing:
        print(f'claves sin elemento (ignoradas): {missing}')


if __name__ == '__main__':
    main()
