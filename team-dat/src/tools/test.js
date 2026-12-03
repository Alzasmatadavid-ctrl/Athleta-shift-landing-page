// Pruebas funcionales de la landing (no visuales).
const { chromium } = require('playwright');
const out = process.argv[2];
const GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const URL = 'http://localhost:8765/';
const results = [];
function ok(name, cond, extra) { results.push((cond ? 'PASS ' : 'FAIL ') + name + (extra !== undefined ? '  → ' + JSON.stringify(extra) : '')); }
const wait = (p, ms) => p.waitForTimeout(ms);
const scrollTo = (p, expr) => p.evaluate(e => { const y = (new Function('return ' + e))(); window.scrollTo(0, y); return y; }, expr);

(async () => {
  let b = await chromium.launch({ args: GL });

  // ---------- Escritorio ----------
  let ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  let p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(URL + '?utm_source=instagram', { waitUntil: 'domcontentloaded' });
  await wait(p, 150); await p.screenshot({ path: out + '/intro-150.png' });
  await wait(p, 450); await p.screenshot({ path: out + '/intro-600.png' });
  await wait(p, 1200); await p.screenshot({ path: out + '/intro-1800.png' });
  await wait(p, 2500);
  ok('sin errores de consola (escritorio)', errs.length === 0, errs.slice(0, 4));
  ok('clase js-motion activa', await p.evaluate(() => document.documentElement.classList.contains('js-motion')));
  ok('titular legible para buscadores («Llevas años intentando perder grasa, pero tu barriga sigue ahí.»)', await p.evaluate(() => document.querySelector('h1').textContent.replace(/\s+/g, ' ').trim() === document.querySelector('h1').getAttribute('aria-label')));
  ok('enlace «Saltar al contenido» para teclado', await p.evaluate(() => { const a = document.querySelector('a.skip'); return !!a && a.getAttribute('href') === '#inicio' && a.getBoundingClientRect().bottom <= 0; }));
  ok('fondo de la portada cargado (versión de escritorio)', await p.evaluate(() => { const pl = document.querySelector('.hero-plate'); return pl.classList.contains('is-ready') && /hero-d\.webp$/.test(pl.querySelector('img').currentSrc); }));
  ok('con las fotos listas, el cielo por código ni se crea', await p.evaluate(() => document.getElementById('sky').width === 300 && !document.documentElement.classList.contains('no-gl')));
  // Orden general de la página: el de la web actual (davidalzascoach.com)
  const orden = await p.evaluate(() => [...document.querySelectorAll('main > section')].map(s => s.id || s.classList[1]).join(','));
  ok('orden de secciones como la web actual', orden === 'hero,historia,problema,pains,metodo,filosofia,ascenso,diferencia,resultados,incluye,para-quien,compromiso,aplicar,dudas', orden);
  ok('el compromiso es una sección propia justo antes de la reserva', await p.evaluate(() => { const c = document.getElementById('compromiso'); return !!c && c.nextElementSibling.id === 'aplicar' && !!c.querySelector('h2[data-e="e188"]') && !document.querySelector('#aplicar .pledge'); }));
  ok('la comparativa tiene su propia sección y el método conserva sus tarjetas', await p.evaluate(() => !!document.querySelector('#diferencia .vs2 .vs-new') && !document.querySelector('#metodo .vs2') && document.querySelectorAll('#metodo .build .bd').length === 4));
  // Orden: primero Calendly, el formulario solo aparece tras reservar
  const f0 = await p.evaluate(() => ({ cal: (document.querySelector('#cal-slot iframe') || {}).src || '', form: !!document.querySelector('#form-slot iframe'), panel: document.getElementById('step-form').hidden }));
  ok('paso 1: calendario de Calendly incrustado', /calendly\.com\/withdavidalzas\/30min\?/.test(f0.cal) && f0.cal.includes('hide_event_type_details=1') && f0.cal.includes('embed_type=Inline'), f0.cal);
  ok('utm_source llega a Calendly', f0.cal.includes('utm_source=instagram'));
  ok('el formulario NO aparece antes de reservar', !f0.form && f0.panel, f0);
  await p.evaluate(() => window.dispatchEvent(new MessageEvent('message', { origin: 'https://otra-web.com', data: { event: 'calendly.event_scheduled' } }))); await wait(p, 300);
  ok('un aviso falso de otra web no abre el formulario', await p.evaluate(() => document.getElementById('step-form').hidden && !document.querySelector('#form-slot iframe')));
  await p.evaluate(() => window.dispatchEvent(new MessageEvent('message', { origin: 'https://calendly.com', data: { event: 'calendly.event_scheduled', payload: {} } }))); await wait(p, 600);
  const f1 = await p.evaluate(() => ({ form: (document.querySelector('#form-slot iframe') || {}).src || '', cal: document.getElementById('step-cal').hidden, step: document.getElementById('reserva').dataset.step, cur: document.getElementById('st-2').getAttribute('aria-current'), done: document.getElementById('st-1').classList.contains('is-done') }));
  ok('paso 2: tras reservar aparece el formulario Jotform', f1.form.includes('260646326019052') && f1.cal && f1.step === '2' && f1.cur === 'step' && f1.done, f1);
  ok('utm_source llega al formulario', f1.form.includes('utm_source=instagram'));
  await wait(p, 3500);
  ok('el círculo «Cargando formulario…» desaparece al cargar', await p.evaluate(() => !document.querySelector('#form-slot .embed-load')));
  await p.reload({ waitUntil: 'domcontentloaded' }); await wait(p, 1500);
  ok('al volver a la página recuerda la reserva (paso 2)', await p.evaluate(() => !document.getElementById('step-form').hidden && !!document.querySelector('#form-slot iframe') && !document.querySelector('#cal-slot iframe')));
  await p.evaluate(() => localStorage.clear()); await p.goto(URL + '?utm_source=instagram', { waitUntil: 'domcontentloaded' }); await wait(p, 2500);
  ok('sin scroll horizontal', await p.evaluate(() => document.documentElement.scrollWidth === document.documentElement.clientWidth));
  // lunes
  await scrollTo(p, "document.querySelector('#problema').getBoundingClientRect().top + scrollY + 5"); await wait(p, 900);
  const n0 = await p.evaluate(() => document.getElementById('lunes-num').textContent);
  await scrollTo(p, "document.querySelector('#problema').getBoundingClientRect().top + scrollY + (document.querySelector('#problema').offsetHeight - innerHeight) * 0.9"); await wait(p, 1200);
  const n1 = await p.evaluate(() => [document.getElementById('lunes-num').textContent, document.querySelectorAll('.wk.x').length, +getComputedStyle(document.getElementById('lunes-b')).opacity]);
  ok('contador de lunes empieza bajo', +n0 <= 3, n0);
  ok('contador de lunes llega a 52 y tacha las 52 semanas', n1[0] === '52' && n1[1] === 52 && n1[2] > 0.95, n1);
  // manifiesto
  await scrollTo(p, "document.querySelector('#creed').getBoundingClientRect().bottom + scrollY - innerHeight * 0.45"); await wait(p, 1200);
  const cw = await p.evaluate(() => [...document.querySelectorAll('#creed .cw')].map(e => +getComputedStyle(e).opacity));
  ok('manifiesto: todas las palabras encendidas al final', cw.length > 10 && cw.every(v => v > 0.95), [cw.length, Math.min(...cw)]);
  // ascenso
  const asc = async f => {
    await scrollTo(p, `document.querySelector('#ascenso').getBoundingClientRect().top + scrollY + (document.querySelector('#ascenso').offsetHeight - innerHeight) * ${f}`); await wait(p, 1300);
    return p.evaluate(() => ({ vis: [...document.querySelectorAll('#ascenso .frame')].map(e => +(+e.style.opacity).toFixed(2)), num: document.getElementById('as-num').textContent, read: document.getElementById('as-read').textContent,
      film: document.getElementById('ascenso').classList.contains('has-film'), fotos: [...document.querySelectorAll('.as-plate')].map(e => e.style.visibility === 'visible' ? +(+e.style.opacity).toFixed(2) : 0) }));
  };
  const a0 = await asc(0.02), a2 = await asc(0.42), a5 = await asc(0.97);
  ok('ascenso: empieza en la intro', a0.vis[0] === 1 && a0.num === '', a0);
  ok('ascenso: a mitad muestra una sola etapa', a2.vis.filter(v => v > 0.5).length === 1 && /^0[1-5]$/.test(a2.num), a2);
  ok('ascenso: termina en la cumbre (05, 100%)', a5.vis[5] === 1 && a5.num === '05' && a5.read === '100%', a5);
  ok('película: empieza con la foto de la noche', a0.film && a0.fotos[0] === 1 && a0.fotos[3] === 0, a0.fotos);
  ok('película: a mitad se ve la hora azul', a2.fotos[1] === 1 && a2.fotos[0] === 0, a2.fotos);
  ok('película: termina con el amanecer en la cumbre', a5.fotos[3] === 1 && a5.fotos[0] === 0 && a5.fotos[1] === 0, a5.fotos);
  // cifras
  await scrollTo(p, "document.querySelector('.figs').getBoundingClientRect().top + scrollY - 300"); await wait(p, 2200);
  const counts = await p.evaluate(() => [...document.querySelectorAll('.count')].map(e => e.textContent));
  ok('cifras animadas terminan en +50 y −50', counts[0] === '+50' && counts[1] === '−50', counts);
  // FAQ
  await scrollTo(p, "document.querySelector('#dudas').getBoundingClientRect().top + scrollY - 80"); await wait(p, 700);
  await p.click('.faq-list details:nth-child(1) summary'); await wait(p, 300);
  ok('las dudas se abren al pulsar', await p.evaluate(() => document.querySelector('.faq-list details').open));
  // ancla
  await p.evaluate(() => window.scrollTo(0, 0)); await wait(p, 800);
  // El botón flota sin parar: se pulsa sin esperar a que esté quieto
  await p.click('.top .btn', { force: true }); await wait(p, 2600);
  const anch = await p.evaluate(() => Math.round(document.querySelector('#aplicar').getBoundingClientRect().top));
  ok('el botón "Empezar" lleva al formulario', Math.abs(anch) < 90, anch);
  await scrollTo(p, "document.querySelector('#reserva').getBoundingClientRect().top + scrollY - 90"); await wait(p, 7000);
  const calOk = await p.evaluate(() => ({ load: !!document.querySelector('#cal-slot .embed-load'), h: Math.round(document.querySelector('#cal-slot iframe').getBoundingClientRect().height), filtro: getComputedStyle(document.querySelector('#cal-slot iframe')).filter }));
  ok('calendario: se quita «Cargando calendario…», se ajusta su altura y va en oscuro', !calOk.load && calOk.h > 400 && /invert/.test(calOk.filtro), calOk);
  ok('botones de acción flotantes (vaivén + sombra en el suelo)', await p.evaluate(() => [...document.querySelectorAll('a.btn')].filter(a => a.offsetParent).every(a => getComputedStyle(a).animationName === 'btnfloat')));
  ok('testimonio junto a la reserva idéntico al de Resultados (Ivan)', await p.evaluate(() => { const v = document.querySelector('.voice blockquote'); const c = document.querySelector('[data-e="e107"]'); return !!v && !!c && v.textContent.trim() === c.textContent.trim(); }));
  ok('botones de acción de las secciones con efecto magnético', await p.evaluate(() => document.querySelectorAll('main a.btn[data-magnetic]').length >= 6));
  await scrollTo(p, "document.getElementById('resultados').getBoundingClientRect().top + scrollY + 150"); await wait(p, 900);
  ok('el menú marca la sección en la que estás', await p.evaluate(() => [...document.querySelectorAll('.nav a[aria-current]')].map(a => a.getAttribute('href')).join() === '#resultados'));
  await scrollTo(p, "document.querySelector('.pain-list').getBoundingClientRect().top + scrollY - 160"); await wait(p, 1500);
  { const cb = await p.locator('.pain-list li').nth(1).boundingBox(); await p.mouse.move(cb.x + cb.width * 0.3, cb.y + cb.height * 0.4, { steps: 4 }); await wait(p, 600);
    ok('foco de luz que sigue al ratón en las tarjetas', await p.locator('.pain-list li').nth(1).evaluate(el => /px$/.test(el.style.getPropertyValue('--mx')) && getComputedStyle(el, '::after').opacity === '1'));
    await p.mouse.move(5, 5); }
  ok('fondo de la cumbre cargado', await p.evaluate(() => document.querySelector('.summit-plate').classList.contains('is-ready')));
  await ctx.close();

  // ---------- Móvil ----------
  ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  p = await ctx.newPage(); const merrs = [];
  p.on('pageerror', e => merrs.push(e.message));
  await p.goto(URL, { waitUntil: 'domcontentloaded' }); await wait(p, 4000);
  ok('sin errores (móvil)', merrs.length === 0, merrs);
  ok('fondo de la portada cargado (versión de móvil)', await p.evaluate(() => { const pl = document.querySelector('.hero-plate'); return pl.classList.contains('is-ready') && /hero-m\.webp$/.test(pl.querySelector('img').currentSrc); }));
  const bar = () => p.evaluate(() => document.getElementById('sticky-cta').classList.contains('show'));
  ok('botón fijo oculto en la portada', !(await bar()));
  await scrollTo(p, '2600'); await wait(p, 900);
  ok('botón fijo visible al bajar', await bar());
  await scrollTo(p, "document.querySelector('.form-card').getBoundingClientRect().top + scrollY - 120"); await wait(p, 1200);
  ok('botón fijo oculto junto al formulario', !(await bar()));
  await scrollTo(p, "document.querySelector('.figs').getBoundingClientRect().top + scrollY - 200"); await wait(p, 2600);
  ok('cifras (+50 / −50 kg) dentro de su tarjeta en móvil', await p.evaluate(() => [...document.querySelectorAll('.figs b')].every(b => b.scrollWidth <= b.clientWidth + 1)));
  ok('logo y enlaces del pie con zona táctil ≥ 44 px', await p.evaluate(() => ['.top .brand', '.foot .brand', '.foot a:not(.brand)'].every(s => document.querySelector(s).getBoundingClientRect().height >= 44)));
  // Barra fija «Quiero mi estrategia» desde «La diferencia» (sin otros botones a la vista) → llega a la reserva
  await scrollTo(p, "document.getElementById('metodo').getBoundingClientRect().top + scrollY + 300"); await wait(p, 1200);
  ok('móvil: la barra fija está visible a mitad de página', await bar());
  await p.locator('#sticky-cta a.btn').tap({ force: true }); await wait(p, 3500);
  const sTop = await p.evaluate(() => Math.round(document.getElementById('aplicar').getBoundingClientRect().top));
  ok('móvil: la barra fija lleva exactamente a la reserva', Math.abs(sTop - 76) <= 6, sTop);
  // Botón «Reservar mi llamada» de las dudas (al final) → sube hasta la tarjeta del calendario
  await scrollTo(p, "document.getElementById('dudas').getBoundingClientRect().top + scrollY - 300"); await wait(p, 1200);
  await p.locator('#dudas a.btn[href="#reserva"]').tap({ force: true }); await wait(p, 3500);
  const rTop = await p.evaluate(() => Math.round(document.getElementById('reserva').getBoundingClientRect().top));
  ok('móvil: «Reservar mi llamada» (dudas) lleva exactamente al calendario', Math.abs(rTop - 76) <= 6, rTop);
  ok('las dudas son la última sección, antes del pie', await p.evaluate(() => { const secs = [...document.querySelectorAll('main > section')]; return secs[secs.length - 1].id === 'dudas'; }));
  ok('en móvil no hay scroll suave por JS (nativo)', await p.evaluate(() => !document.documentElement.classList.contains('lenis')));
  const tap = await p.evaluate(() => [...document.querySelectorAll('a.btn')].map(a => Math.round(a.getBoundingClientRect().height)).filter(h => h > 0));
  ok('botones con altura táctil ≥ 42 px', tap.every(h => h >= 42), [Math.min(...tap), Math.max(...tap)]);
  ok('sin scroll horizontal (móvil)', await p.evaluate(() => document.documentElement.scrollWidth === document.documentElement.clientWidth));
  await ctx.close();

  // ---------- Movimiento reducido ----------
  ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  p = await ctx.newPage(); await p.goto(URL, { waitUntil: 'domcontentloaded' }); await wait(p, 3500);
  const rm = await p.evaluate(() => ({ motion: document.documentElement.classList.contains('js-motion'), num: document.getElementById('lunes-num').textContent, frames: [...document.querySelectorAll('#ascenso .frame')].map(e => getComputedStyle(e).opacity), sticky: getComputedStyle(document.querySelector('.ascent-stage')).position, title: getComputedStyle(document.querySelector('.ht-w > *')).animationName }));
  ok('movimiento reducido: los botones no flotan', await p.evaluate(() => [...document.querySelectorAll('a.btn')].every(a => getComputedStyle(a).animationName === 'none')));
  ok('movimiento reducido: sin animaciones y todo visible', !rm.motion && rm.num === '52' && rm.frames.every(o => o === '1') && rm.sticky !== 'sticky' && rm.title === 'none', rm);
  await scrollTo(p, "document.querySelector('#ascenso').getBoundingClientRect().top + scrollY - 60"); await wait(p, 600); await p.screenshot({ path: out + '/reduced-ascent.png' });
  await scrollTo(p, "document.querySelector('#problema').getBoundingClientRect().top + scrollY - 60"); await wait(p, 600); await p.screenshot({ path: out + '/reduced-lunes.png' });
  await scrollTo(p, '0'); await wait(p, 400); await p.screenshot({ path: out + '/reduced-hero.png' });
  await ctx.close();

  // ---------- Dentro de un marco (como la vista previa) ----------
  ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  p = await ctx.newPage();
  await p.setContent('<iframe src="' + URL + '" style="width:100%;height:780px;border:0"></iframe>'); await wait(p, 4000);
  const fr = p.frames().find(f => f.url().startsWith(URL));
  const framed = await fr.evaluate(() => ({ link: document.getElementById('cal-slot').classList.contains('is-link'), iframe: !!document.querySelector('#cal-slot iframe'), href: (document.querySelector('#cal-slot a') || {}).href, form: document.getElementById('step-form').hidden }));
  ok('en vista previa enmarcada: botón de reservar en vez de calendario', framed.link && !framed.iframe && /calendly\.com\/withdavidalzas\/30min/.test(framed.href) && framed.form, framed);
  await fr.evaluate(() => { document.getElementById('cal-btn').addEventListener('click', e => e.preventDefault()); document.getElementById('cal-btn').click(); }); await wait(p, 1600);
  ok('enmarcada: tras abrir el calendario aparece "continúa con tu solicitud"', await fr.evaluate(() => !document.getElementById('cal-done-wrap').hidden));
  await fr.evaluate(() => document.getElementById('cal-done').click()); await wait(p, 500);
  const framed2 = await fr.evaluate(() => ({ link: document.getElementById('form-slot').classList.contains('is-link'), href: (document.querySelector('#form-slot a') || {}).href }));
  ok('enmarcada: después, botón de la solicitud', framed2.link && /260646326019052/.test(framed2.href), framed2);
  await ctx.close(); await b.close();

  // ---------- El titular cabe y no se pisa (portátiles bajos, escritorio y móviles) ----------
  b = await chromium.launch({ args: GL });
  for (const [w, h, mob] of [[1366, 657, 0], [1200, 610, 0], [1440, 760, 0], [1920, 950, 0], [390, 844, 1], [375, 667, 1], [360, 740, 1], [768, 1024, 1]]) {
    ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: !!mob, hasTouch: !!mob });
    p = await ctx.newPage();
    await p.goto(URL, { waitUntil: 'domcontentloaded' }); await wait(p, 2600);
    const g = await p.evaluate(() => {
      const r = s => document.querySelector(s).getBoundingClientRect();
      const m = r('.hero-mark path'), s = r('.ht1 .ht-w > *'), k = r('.ht2'), st = r('.hero-stage');
      return { marcaTexto: Math.round(s.top - m.bottom), textoGolpe: Math.round(k.top - s.bottom), marcaAlto: Math.round(m.height),
        dentro: k.bottom <= st.bottom + 2 && m.top >= st.top - 2, ancho: k.left >= 0 && k.right <= innerWidth };
    });
    ok(`titular entero y sin pisarse en ${w}×${h}`, g.marcaTexto >= 4 && g.textoGolpe >= 4 && g.marcaAlto >= 40 && g.dentro && g.ancho, g);
    await ctx.close();
  }
  await b.close();

  // ---------- Estabilidad al cargar y tipografías propias ----------
  b = await chromium.launch({ args: GL });
  for (const [nm, vp, mob] of [['escritorio', { width: 1440, height: 900 }, false], ['móvil', { width: 390, height: 844 }, true]]) {
    ctx = await b.newContext({ viewport: vp, isMobile: mob, hasTouch: mob });
    p = await ctx.newPage(); const gf = [];
    p.on('request', r => { if (/fonts\.(googleapis|gstatic)/.test(r.url())) gf.push(r.url()); });
    await p.addInitScript(() => { window.__cls = 0; new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
    await p.goto(URL, { waitUntil: 'load' }); await wait(p, 3000);
    const st = await p.evaluate(async () => { await document.fonts.ready; return { cls: +window.__cls.toFixed(3), anton: document.fonts.check('400 40px Anton'), sans: document.fonts.check('600 16px "Instrument Sans"') }; });
    ok('sin saltos al cargar (' + nm + ', CLS < 0,05)', st.cls < 0.05, st.cls);
    ok('tipografías propias cargadas y ninguna petición a Google Fonts (' + nm + ')', st.anton && st.sans && gf.length === 0, [st, gf.length]);
    await ctx.close();
  }
  await b.close();

  // ---------- Respaldo: si las fotos no llegan, arranca el cielo por código ----------
  b = await chromium.launch({ args: GL });
  ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.route('**/assets/fondos/**', r => r.abort());
  p = await ctx.newPage(); const ferrs = []; p.on('pageerror', e => ferrs.push(e.message));
  await p.goto(URL, { waitUntil: 'domcontentloaded' }); await wait(p, 3500);
  const fb = await p.evaluate(() => ({ foto: document.querySelector('.hero-plate').classList.contains('is-ready'), lienzo: document.getElementById('sky').width }));
  ok('sin fotos: el cielo por código hace de respaldo', !fb.foto && fb.lienzo !== 300 && ferrs.length === 0, [fb, ferrs]);
  await p.screenshot({ path: out + '/respaldo-hero.png' });
  await scrollTo(p, "document.querySelector('#ascenso').getBoundingClientRect().top + scrollY + (document.querySelector('#ascenso').offsetHeight - innerHeight) * 0.4"); await wait(p, 1500);
  await p.screenshot({ path: out + '/respaldo-ascenso.png' });
  await ctx.close(); await b.close();

  // ---------- Sin WebGL ----------
  b = await chromium.launch({ args: ['--disable-3d-apis'] });
  ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  p = await ctx.newPage(); const gerrs = []; p.on('pageerror', e => gerrs.push(e.message));
  await p.goto(URL, { waitUntil: 'domcontentloaded' }); await wait(p, 3500);
  ok('sin WebGL: las fotos bastan', (await p.evaluate(() => document.querySelector('.hero-plate').classList.contains('is-ready'))) && gerrs.length === 0, gerrs);
  await ctx.close();
  ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.route('**/assets/fondos/**', r => r.abort());
  p = await ctx.newPage(); const g2 = []; p.on('pageerror', e => g2.push(e.message));
  await p.goto(URL, { waitUntil: 'domcontentloaded' }); await wait(p, 3500);
  ok('sin WebGL y sin fotos: queda el degradado', (await p.evaluate(() => document.documentElement.classList.contains('no-gl'))) && g2.length === 0, g2);
  await p.screenshot({ path: out + '/nogl-hero.png' });
  await ctx.close(); await b.close();

  console.log(results.join('\n'));
  console.log(results.filter(r => r.startsWith('FAIL')).length ? 'HAY FALLOS' : 'TODO OK');
})().catch(e => { console.log(results.join('\n')); console.log('ERROR DE PRUEBA', e.message); process.exit(1); });
