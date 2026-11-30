#!/usr/bin/env python3
"""Marca los textos editables de body.html con data-e="eN" (una sola vez).

    python3 tools/marcar_editables.py body.html

Los textos que conviven con iconos (botones, preguntas, listas con tic,
firma, sello) se envuelven antes en un <span> para poder editarlos sin
tocar el icono. Si un elemento ya tiene data-e, no se vuelve a marcar, y
los números nuevos continúan desde el más alto: las claves existentes no
cambian nunca, porque las ediciones guardadas se refieren a ellas.
"""
import re
import sys
from html.parser import HTMLParser

path = sys.argv[1]
src = open(path, encoding='utf-8').read()


def wrap(pattern, repl, s, expect_min=1):
    out, n = re.subn(pattern, repl, s, flags=re.S)
    assert n >= expect_min, (pattern[:60], n)
    return out, n


# 1) Envolver textos que comparten elemento con un icono
if 'class="bt"' not in src:
    src, n_btn = wrap(r'(<a class="btn[^"]*"[^>]*>)([^<]+?)(\s*)(<span class="arr"|</a>)', r'\1<span class="bt">\2</span>\3\4', src)
    src, n_sum = wrap(r'<summary>([^<]+)(<span class="pm")', r'<summary><span class="sq">\1</span>\2', src)
    src, n_li = wrap(r'(<li><svg viewBox="0 0 16 16" fill="none"><path [^>]*/></svg>)([^<]+)(</li>)', r'\1<span class="lt">\2</span>\3', src)
    src, n_pl = wrap(r'(<span class="pledge-tag"><svg class="tri-mark"[^>]*><path [^>]*/></svg>)([^<]+)(</span>)', r'\1<span class="pt">\2</span>\3', src)
    src, n_sg = wrap(r'<span class="sign">([^<]+)<svg', r'<span class="sign"><span class="sn">\1</span><svg', src)
    print(f'envueltos: botones {n_btn}, preguntas {n_sum}, listas {n_li}, sello {n_pl}, firma {n_sg}')

VOID = {'img', 'br', 'source', 'meta', 'link', 'input', 'hr', 'wbr'}
SPAN_CLASSES = {'bt', 'sq', 'lt', 'sn', 'pt', 'camp', 'cta-note', 'pk-tag', 'tagc', 'stamp'}


class Tagger(HTMLParser):
    def __init__(self, text):
        super().__init__(convert_charrefs=False)
        self.text = text
        self.line_starts = [0]
        for m in re.finditer('\n', text):
            self.line_starts.append(m.end())
        self.stack = []          # (tag, classes, tagged)
        self.inserts = []        # (offset, attr_text)
        self.max_n = max([int(x) for x in re.findall(r'data-e="e(\d+)"', text)] or [0])
        self.found = 0

    def abs_offset(self):
        line, col = self.getpos()
        return self.line_starts[line - 1] + col

    def parent(self, k=1):
        return self.stack[-k] if len(self.stack) >= k else (None, set(), False)

    def eligible(self, tag, cls, attrs):
        if any(t for _, _, t in self.stack):
            return False
        names = [s[0] for s in self.stack]
        if 'noscript' in names or 'svg' in names:
            return False
        if any('tape' in c or 'weeks' in c for _, c, _ in self.stack):
            return False
        ptag, pcls, _ = self.parent(1)
        gtag, gcls, _ = self.parent(2)
        if tag == 'p':
            return 'scroll-cue' not in cls
        if tag in ('h2', 'h3', 'q', 'blockquote', 'figcaption'):
            return True
        if tag == 'small':
            return 'pledge' in pcls
        if tag == 'em':
            return 'ht-w' in pcls
        if tag == 'span':
            if cls & SPAN_CLASSES or 'ax' in cls:
                return True
            if 'mono' in cls and 'lunes-count' in pcls:
                return True
            if cls:
                return False
            if 'ht-w' in pcls:
                return True
            if ptag == 'li' and 'vs' in gcls:
                return True
            if 'permit-top' in pcls:
                return True
            if ptag == 'div' and not pcls and 'figs' in gcls:
                return True
            if ptag == 'div' and not pcls and gtag == 'li':
                return True   # pasos de la solicitud
            if ptag == 'a' and 'brand' in pcls:
                return True
            if ptag == 'div' and 'wrap' in pcls and gtag == 'footer':
                return True
            return False
        if tag == 'b':
            return 'form-head' in pcls or (ptag == 'div' and not pcls and gtag == 'li')
        if tag == 'a':
            return not cls and ptag == 'nav'
        return False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        cls = set((a.get('class') or '').split())
        tagged = False
        if 'data-e' in a:
            tagged = True
        elif self.eligible(tag, cls, a):
            self.max_n += 1
            raw = self.get_starttag_text()
            end = self.abs_offset() + len(raw) - (2 if raw.endswith('/>') else 1)
            self.inserts.append((end, f' data-e="e{self.max_n}"'))
            tagged = True
            self.found += 1
        if tag not in VOID:
            self.stack.append((tag, cls, tagged))

    def handle_startendtag(self, tag, attrs):
        pass  # svg <path/> y similares: nunca editables

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                return


t = Tagger(src)
t.feed(src)
for off, attr in sorted(t.inserts, reverse=True):
    src = src[:off] + attr + src[off:]
open(path, 'w', encoding='utf-8').write(src)
print(f'nuevos editables: {t.found} · total: {len(re.findall(chr(100) + "ata-e=", src))}')
