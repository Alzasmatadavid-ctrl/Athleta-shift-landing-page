// Comprueba la web en directo en davidalzascoach.com como la vería un visitante.
// Uso: node src/tools/vivo.js CARPETA_SALIDA (desde team-dat). Ver NOTAS.md, «Publicar en davidalzascoach.com».
const { chromium, devices } = require('playwright');
const OUT = process.argv[2];
const BASE = 'https://www.davidalzascoach.com/';
const GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];

(async () => {
  const b = await chromium.launch({ args: GL });
  const res = [];
  // 1) Respuestas básicas (sin seguir redirecciones para ver la del dominio sin www)
  const api = await b.newContext();
  const req = api.request;
  const raiz = await req.get('https://davidalzascoach.com/', { maxRedirects: 0 });
  res.push(['sin www redirige a www', raiz.status() >= 300 && raiz.status() < 400 && /www\.davidalzascoach\.com/.test(raiz.headers()['location'] || ''), `${raiz.status()} → ${raiz.headers()['location']}`]);
  const home = await req.get(BASE);
  const html = await home.text();
  const t = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  res.push(['portada responde 200', home.status() === 200, home.status()]);
  res.push(['es TEAM DAT', /TEAM DAT/.test(t || ''), t]);
  res.push(['sin bloqueo de buscadores (x-robots-tag)', !home.headers()['x-robots-tag'], home.headers()['x-robots-tag'] || 'sin cabecera']);
  res.push(['sin pantalla de acceso de Vercel', !/vercel\.com\/login|Vercel Authentication/i.test(html), '']);
  const og = await req.get(BASE + 'assets/og.jpg');
  res.push(['imagen para compartir (og.jpg)', og.status() === 200 && /image\//.test(og.headers()['content-type'] || ''), `${og.status()} ${og.headers()['content-type']}`]);
  for (const p of ['NOTAS.md', 'src/build.py', 'vercel.json']) {
    const r = await req.get(BASE + p);
    res.push([`no se ve ${p}`, r.status() === 404, r.status()]);
  }
  await api.close();

  // 2) Navegador real: escritorio y móvil
  for (const [tag, opts] of [['escritorio', { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }], ['movil', { ...devices['iPhone 13'] }]]) {
    const ctx = await b.newContext(opts);
    const p = await ctx.newPage();
    const errores = [];
    p.on('pageerror', e => errores.push(e.message));
    await p.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await p.waitForTimeout(3500);
    await p.screenshot({ path: `${OUT}/vivo-${tag}-portada.png` });
    // Recorrido para disparar las apariciones y llegar a la reserva
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 600) { await p.evaluate(v => window.scrollTo(0, v), y); await p.waitForTimeout(120); }
    await p.evaluate(() => document.getElementById('compromiso').scrollIntoView({ block: 'center' }));
    await p.waitForTimeout(1500);
    await p.screenshot({ path: `${OUT}/vivo-${tag}-compromiso.png` });
    await p.evaluate(() => document.getElementById('reserva').scrollIntoView({ block: 'start' }));
    await p.waitForTimeout(6000);
    const cal = await p.evaluate(() => { const f = document.querySelector('#reserva iframe[src*="calendly.com"]'); return f ? f.getBoundingClientRect().height : 0; });
    res.push([`${tag}: calendario de Calendly incrustado en la página`, cal > 300, `alto ${Math.round(cal)} px`]);
    await p.screenshot({ path: `${OUT}/vivo-${tag}-reserva.png` });
    const orden = await p.evaluate(() => [...document.querySelectorAll('main > section')].map(s => s.id || s.classList[1]).join(','));
    res.push([`${tag}: orden de secciones nuevo`, orden.startsWith('hero,historia,problema') && orden.includes('compromiso,aplicar,dudas'), '']);
    res.push([`${tag}: sin errores de la página`, errores.length === 0, errores.slice(0, 3).join(' | ')]);
    await ctx.close();
  }
  await b.close();
  let ok = 0;
  for (const [n, pass, d] of res) { console.log(`${pass ? 'PASS' : 'FALLO'} ${n}${d !== '' ? '  → ' + d : ''}`); if (pass) ok++; }
  console.log(`${ok}/${res.length} correctas`);
})().catch(e => { console.error('FALLO', e.message); process.exit(1); });
