// Comprueba que la página no salta cuando la barra del navegador del móvil aparece o se esconde.
// En el navegador de Instagram (y en otros dentro de apps) la ventana cambia de alto al bajar o subir.
// Si alguna sección mide su altura en unidades de pantalla (vh, svh), todo lo que hay debajo se mueve.
// Safari y el navegador de Instagram en iPhone no compensan ese movimiento: aquí se simula
// desactivando la compensación de Chrome (overflow-anchor: none).
// Para cada punto: coloca la página, cambia el alto de la ventana como lo haría la barra y mide
// si el elemento se ha movido o ha cambiado de alto. Más de 2 px cuenta como salto.
// Uso: node src/tools/saltos.js [URL]   (por defecto, el servidor local http://localhost:8765/)
const { chromium, devices } = require('playwright');
const URL = process.argv[2] || 'http://localhost:8765/';
const GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const ALTO = 664, BARRA = 110;            // alto con la barra visible y lo que mide la barra
// ir: sección a la que se va; mas: cuánto se baja dentro de ella (en pantallas); medir: elemento que se vigila
const PUNTOS = [
  { nombre: 'Historia', ir: '#historia', mas: -0.18, medir: '#historia' },
  { nombre: '52 lunes (fijo en pantalla)', ir: '#problema', mas: 0.5, medir: '.lunes-stage' },
  { nombre: 'Subida (fija en pantalla)', ir: '#ascenso', mas: 2, medir: '.ascent-stage' },
  { nombre: 'Etapa visible de la subida', ir: '#ascenso', mas: 2, medir: '#ascenso .frame[style*="visible"]' },
  { nombre: 'La diferencia', ir: '#diferencia', mas: -0.18, medir: '#diferencia' },
  { nombre: 'Formulario (aplicar)', ir: '#aplicar', mas: -0.18, medir: '#aplicar' },
  { nombre: 'Reserva', ir: '#reserva', mas: -0.18, medir: '#reserva' },
  { nombre: 'Dudas', ir: '#dudas', mas: -0.18, medir: '#dudas' },
];

(async () => {
  const b = await chromium.launch({ args: GL });
  const ctx = await b.newContext({ ...devices['iPhone 13'], viewport: { width: 390, height: ALTO } });
  const p = await ctx.newPage();
  await p.goto(URL, { waitUntil: 'load', timeout: 60000 });
  await p.addStyleTag({ content: '*{overflow-anchor:none!important}html{scroll-behavior:auto!important}' });
  await p.waitForTimeout(2500);
  const info = await p.evaluate(() => ({
    motion: document.documentElement.classList.contains('js-motion'),
    tactil: matchMedia('(pointer: coarse)').matches,
    pantalla: getComputedStyle(document.documentElement).getPropertyValue('--pantalla').trim(),
  }));
  console.log(`animaciones activas: ${info.motion} · pantalla táctil: ${info.tactil} · --pantalla: ${info.pantalla || '(sin medir)'}`);
  // Recorre la página para que todo se cargue y se coloque
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 500) { await p.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), y); await p.waitForTimeout(40); }
  await p.waitForTimeout(800);

  let fallos = 0;
  for (const pt of PUNTOS) {
    const y = await p.evaluate(({ ir, mas }) => {
      const el = document.querySelector(ir);
      const y = el.getBoundingClientRect().top + window.pageYOffset + mas * window.innerHeight;
      window.scrollTo({ top: y, behavior: 'instant' });
      return Math.round(y);
    }, pt);
    await p.waitForTimeout(500);
    const caja = () => p.evaluate(s => {
      const el = document.querySelector(s);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { top: Math.round(r.top), alto: Math.round(r.height) };
    }, pt.medir);
    const antes = await caja();
    if (!antes) { console.log(`FALLO ${pt.nombre}: no se encuentra ${pt.medir}`); fallos++; continue; }
    await p.setViewportSize({ width: 390, height: ALTO + BARRA });   // la barra se esconde
    await p.waitForTimeout(500);
    const sinBarra = await caja();
    await p.setViewportSize({ width: 390, height: ALTO });           // la barra vuelve
    await p.waitForTimeout(500);
    const conBarra = await caja();
    const d = (a, c) => (a && c) ? Math.max(Math.abs(a.top - c.top), Math.abs(a.alto - c.alto)) : 9999;
    const salto = Math.max(d(antes, sinBarra), d(antes, conBarra));
    const ok = salto <= 2;
    if (!ok) fallos++;
    console.log(`${ok ? 'PASS ' : 'FALLO'} ${pt.nombre} (scroll ${y}): arriba ${antes.top} px, alto ${antes.alto} px · sin barra ${sinBarra.top}/${sinBarra.alto} · con barra ${conBarra.top}/${conBarra.alto} → salto ${salto} px`);
  }
  await b.close();
  console.log(fallos ? `${fallos} con salto` : 'sin saltos');
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error('FALLO', e.message); process.exit(2); });
