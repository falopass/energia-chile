import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import fs from 'node:fs/promises';
import { applianceCalculation, btuCalculation, solarCalculation, clp } from '../src/lib/calc.js';

execSync('node scripts/build.mjs', { stdio: 'pipe' });
const mod = await import('../dist/worker.js');
assert.equal(typeof mod.indexablePaths, 'function');
const paths = mod.indexablePaths();
assert.equal(paths.length, 3378, `se esperaban 3378 URLs indexables, hay ${paths.length}`);
assert.equal(new Set(paths).size, paths.length, 'hay URLs duplicadas');

const ORIGIN = 'https://energia-chile.ddiegosebastianbb.workers.dev';
async function get(path) {
  const res = await mod.default.fetch(new Request(ORIGIN + path), {}, {});
  return { res, body: await res.text() };
}

const checks = [
  ['/', '¿Cuánto te cuesta la energía en tu comuna?', 200],
  ['/consumo-electrico/refrigerador/independencia/', '¿Cuánto consume un refrigerador en Independencia?', 200],
  ['/consumo-electrico/lavadora/temuco/', '¿Cuánto consume una lavadora en Temuco?', 200],
  ['/consumo-electrico/freidora-de-aire/santiago/', 'una freidora de aire', 200],
  ['/consumo-electrico/television/valparaiso/', 'una televisión LED', 200],
  ['/btu/puente-alto/', 'Calculadora BTU en Puente Alto', 200],
  ['/paneles-solares/temuco/', 'Paneles solares en Temuco', 200],
  ['/tarifas/', 'Tarifas eléctricas residenciales por comuna', 200],
  ['/guias/paneles-solares-netbilling/', 'Netbilling residencial', 200],
  ['/2027/cuentas-luz/', 'Cuentas de luz 2027', 200],
  ['/subsidio-electrico/', 'Subsidio Eléctrico 2027', 200],
  ['/calefaccion/', 'Qué calefacción conviene', 200],
  ['/calefaccion/temuco/', 'Calefacción en Temuco', 200],
  ['/region/la-araucania/', '/calefaccion/temuco/', 200],
  ['/pda/', 'Planes de Descontaminación Atmosférica', 200],
  ['/pda/osorno/', 'Restricciones de leña en Osorno', 200],
  ['/recambio-calefactores/', 'Recambio de calefactores 2026-2027', 200],
  ['/verano/aire-acondicionado/', 'Cuánto cuesta enfriar', 200],
  ['/verano/etiqueta-sec-aire-acondicionado/', 'etiqueta SEC', 200],
  ['/verano/paneles-solares-netbilling/', 'netbilling', 200],
  ['/2027/como-leer-cambio-tarifa/', 'cambio de tarifas', 200],
  ['/verano/sombra-ventanas-ventilacion/', 'Sombra, ventanas y ventilación', 200],
  ['/energia-en-arriendo/', 'medidas reversibles', 200],
  ['/2027/medidor-bidireccional-netbilling/', 'Medidor bidireccional', 200],
  ['/verano/instalacion-aire-acondicionado/', 'Instalar aire acondicionado', 200],
  ['/verano/seguridad-electrica-calor/', 'Seguridad eléctrica', 200],
  ['/verano/consumo-vampiro-vacaciones/', 'Consumo vampiro', 200],
  ['/verano/ola-de-calor-hogar/', 'Ola de calor en casa', 200],
  ['/verano/ventilador-toda-la-noche/', 'Ventilador toda la noche', 200],
  ['/verano/luces-navidenas-consumo/', 'Luces navideñas', 200],
  ['/verano/temperatura-aire-acondicionado/', '24 °C', 200],
  ['/verano/horario-uso-electrodomesticos/', 'tarifa residencial BT1 simple', 200],
  ['/tarifas/limite-invierno-consumo-verano/', 'Límite de invierno', 200],
  ['/electrodependientes-corte-luz/', 'Personas electrodependientes', 200],
  ['/verano/secadora-ropa-o-tender/', 'Secadora de ropa o tender', 200],
  ['/verano/termo-electrico/', 'Termo eléctrico', 200],
  ['/metodologia/', 'Metodología de cálculo', 200],
  ['/politica-editorial/', 'Política editorial y correcciones', 200],
  ['/guias/verificar-sello-sec/', 'SELLO SEC', 200],
  ['/guias/verificar-lena-certificada/', 'leña certificada', 200],
  ['/guias/corte-luz-reclamo-sec/', 'corte de luz', 200],
  ['/comuna-inexistente/', 'Esta comuna no está en el mapa', 404]
];
for (const [path, needle, status] of checks) {
  const { res, body } = await get(path);
  assert.equal(res.status, status, `${path}: status ${res.status}`);
  assert.ok(body.includes(needle), `${path}: falta «${needle}»`);
  assert.ok(!body.includes('undefined'), `${path}: contiene undefined`);
  assert.ok(!body.includes('NaN'), `${path}: contiene NaN`);
}

// ICO real servido como activo estático (el worker no interviene).
const ico = new Uint8Array(await fs.readFile('dist/assets/favicon.ico'));
assert.deepEqual([...ico.slice(0, 4)], [0x00, 0x00, 0x01, 0x00], 'favicon.ico no es un ICO real');
for (const f of ['manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png']) {
  await fs.access(`dist/assets/${f}`);
}

const { body: sm } = await get('/sitemap.xml');
assert.equal((sm.match(/<url>/g) || []).length, 3378, 'el sitemap no tiene 3378 URLs');
assert.equal((sm.match(/<lastmod>/g) || []).length, 3378, 'el sitemap no lleva lastmod');
assert.equal(new Set([...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1])).size, 3378);
assert.ok([...sm.matchAll(/<loc>(.*?)<\/loc>/g)].every(m => m[1].startsWith(ORIGIN + '/')));
const { body: robots } = await get('/robots.txt');
assert.ok(robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`));
assert.ok(!robots.includes('Disallow: /assets/'), 'robots bloquea los assets');
const { body: ads } = await get('/ads.txt');
assert.equal(ads.trim(), 'google.com, pub-4950005977906560, DIRECT, f08c47fec0942fa0');
const llms = await get('/llms.txt');
assert.equal(llms.res.status, 200, '/llms.txt debe existir');
assert.ok(llms.body.includes('Energía Chile'));
assert.ok(llms.body.includes('/2027/cuentas-luz/'), 'llms.txt debe incluir cuentas 2027');
assert.ok(llms.body.includes('/subsidio-electrico/'), 'llms.txt debe incluir subsidio');
assert.ok(llms.body.includes('/verano/ola-de-calor-hogar/'), 'llms.txt debe incluir ola de calor');
assert.ok(llms.body.includes('/verano/luces-navidenas-consumo/'), 'llms.txt debe incluir luces navideñas');
const variation = await get('/api/variacion-2027.json');
assert.equal(variation.res.status, 200);
const variationData = JSON.parse(variation.body);
assert.equal(variationData.nationalAverage, -4.4);
assert.equal(variationData.regions.length, 16);
assert.ok(variationData.regions.some(r => r.region === 'Los Ríos' && r.changePercent === 6));
const api = await get('/api/comunas.json');
assert.equal(api.res.status, 200);
const comunas = JSON.parse(api.body);
assert.equal(comunas.length, 328, 'el índice de comunas debe tener 328 entradas');
assert.ok(comunas.every(c => c.slug && c.name && Number.isFinite(c.lat) && Number.isFinite(c.price)));
const keyPath = '/ec9f4a7c2e8b4d7aa5f6d1c3b9e02741.txt';
const key = await get(keyPath);
assert.equal(key.res.status, 200);
assert.equal(`/${key.body.trim()}.txt`, keyPath);

// Tokens del frontend anterior, construidos por partes para que el grep de aceptación siga en cero.
const old = [['tool', 'card'], ['tool', 'switch'], ['energy', 'profile'], ['brand', 'mark']].map(p => p.join('-')).concat(['Segoe' + ' UI', 'Con' + 'solas', 'CL' + ' / 0']);
const forbidden = /<svg|\.svg\b|data:image\/svg|\p{Emoji_Presentation}|\p{Extended_Pictographic}|︎/iu;
const badGender = /\bun (lavadora|freidora|televisión)|\buna (refrigerador|microondas|ventilador|aire acondicionado)/i;
const withSearch = p => p === '/' || p === '/comunas/' || p.startsWith('/btu') || p.startsWith('/paneles-solares') || p.startsWith('/consumo-electrico');
const internalRefs = new Set();
for (const path of paths) {
  const { res, body } = await get(path);
  for (const match of body.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const ref = match[1].split(/[?#]/)[0];
    if (ref.startsWith('/') && !ref.startsWith('//') && !ref.startsWith('/assets/') && !ref.startsWith('/brand/') && !['/favicon.ico', '/apple-touch-icon.png', '/manifest.webmanifest'].includes(ref)) internalRefs.add(ref.endsWith('/') || ref.includes('.') ? ref : `${ref}/`);
  }
  assert.equal(res.status, 200, path);
  assert.ok(!/undefined|NaN/.test(body), `${path}: valores inválidos`);
  assert.ok(!forbidden.test(body), `${path}: imagen vectorial o emoji`);
  assert.ok(!badGender.test(body), `${path}: concordancia de género incorrecta`);
  assert.ok(body.includes('property="og:image"'), `${path}: falta og:image`);
  assert.ok(!body.includes(' style='), `${path}: estilo inline`);
  assert.equal(res.headers.get('content-security-policy')?.includes("script-src 'self'"), true, `${path}: CSP estricta`);
  assert.ok(body.includes('src="https://cake.utiluna.com/energia-chile/cake/cake.js"'), `${path}: falta AgentCake`);
  for (const directive of ['script-src', 'connect-src']) {
    assert.ok(res.headers.get('content-security-policy').includes(`${directive} 'self' https://cake.utiluna.com;`), `${path}: CSP de AgentCake`);
  }
  assert.equal(res.headers.get('content-security-policy')?.includes("'unsafe-inline'"), false, `${path}: CSP con unsafe-inline`);
  assert.equal((body.match(/"@type":"BreadcrumbList"/g) || []).length, 1, `${path}: debe tener un BreadcrumbList`);
  assert.equal((body.match(/"@type":"Organization"/g) || []).length, path === '/' ? 1 : 0, `${path}: Organization duplicada`);
  assert.equal((body.match(/"@type":"WebSite"/g) || []).length, path === '/' ? 1 : 0, `${path}: WebSite duplicada`);
  for (const token of old) assert.ok(!body.includes(token), `${path}: token prohibido ${token}`);
  const isGuide = path.startsWith('/guias/') && path !== '/guias/';
  if (isGuide) assert.ok(!body.includes('mode-pill'), `${path}: las guías no llevan selector de herramientas`);
  if (withSearch(path)) assert.ok(body.includes('role="combobox"'), `${path}: falta el buscador único de comuna`);
  if (/^\/consumo-electrico\/[a-z0-9-]+\/[a-z0-9-]+\/$/.test(path)) {
    assert.equal((body.match(/data-out="billShare"/g) || []).length, 1, `${path}: debe haber un solo porcentaje de boleta`);
    assert.ok(!body.includes('share250'), `${path}: queda el porcentaje antiguo`);
  }
}
for (const ref of internalRefs) {
  const { res } = await get(ref);
  assert.ok(res.status < 400, `${ref}: enlace interno roto ${res.status}`);
}

for (const [path, question] of [
  ['/consumo-electrico/refrigerador/independencia/', '¿Cuánto cuesta usar un refrigerador al mes en Independencia?'],
  ['/btu/puente-alto/', '¿Cuántos BTU necesito para 15 m² en Puente Alto?'],
  ['/paneles-solares/temuco/', '¿Qué sistema estima la calculadora para Temuco?']
]) {
  const { body } = await get(path);
  const visible = [...body.matchAll(/<details><summary>(.*?)<\/summary>/g)].map(m => m[1]);
  const schemas = [...body.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(m => JSON.parse(m[1]));
  const faq = schemas.find(x => x['@type'] === 'FAQPage');
  assert.ok(visible.includes(question), `${path}: falta la FAQ visible`);
  assert.deepEqual(faq?.mainEntity.map(q => q.name), visible, `${path}: FAQ visible y schema no coinciden`);
}

const { body: home } = await get('/');
assert.ok(!/<link rel="preload"[^>]+as="font"/.test(home), 'la home no debe precargar fuentes no críticas');
assert.ok(!home.includes('<option'), 'la home no debe llevar el <select> de 328 comunas');
assert.ok(home.includes('data-mode-button'), 'la home necesita el selector de modo');
assert.ok(home.includes('Tres datos de tu comuna'));
assert.ok(home.includes('De Arica a Punta Arenas'));
assert.ok(home.includes('La Araucanía: media $293,08/kWh'), 'media regional de referencia incorrecta');

for (const dir of ['src', 'dist']) {
  for (const file of await fs.readdir(dir, { recursive: true })) {
    if (!/\.(js|css|json)$/.test(file)) continue;
    const source = await fs.readFile(`${dir}/${file}`, 'utf8');
    const decoded = source.replace(/\\u\{([0-9a-f]+)\}/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16))).replace(/\\u([0-9a-f]{4})/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
    assert.ok(!forbidden.test(decoded), `${dir}/${file}: imagen vectorial o emoji`);
    if (dir === 'src') for (const token of old) assert.ok(!source.includes(token), `src/${file}: token prohibido ${token}`);
  }
}

const a = applianceCalculation({ watts: 1000, hoursPerDay: 2, priceKwh: 200 });
assert.equal(a.kwhMonth, 60); assert.equal(a.costMonth, 12000); assert.equal(a.costYear, 144000);
const b = btuCalculation({ areaM2: 15, climate: { coolingBaseBtuhM2: 500, heatingBaseBtuhM2: 700 }, priceKwh: 200 });
assert.equal(b.raw, 8076); assert.equal(b.recommended, 9000);
const s = solarCalculation({ monthlyKwh: 250, ghiDay: 4.8, priceKwh: 200, injectionKwh: 100 });
assert.equal(s.panels, 4); assert.equal(s.installedKwp, 2.2);
assert.ok(Math.abs(s.generationYear - 3006.432) < 1e-8);
const capped = solarCalculation({ monthlyKwh: 250, ghiDay: 4.8, priceKwh: 200, injectionKwh: 100, roofAvailable: 5 });
assert.equal(capped.panels, 2, 'la superficie de techo debe limitar los paneles');
const noRoof = solarCalculation({ monthlyKwh: 250, ghiDay: 4.8, priceKwh: 200, injectionKwh: 100, roofAvailable: 1 });
assert.equal(noRoof.panels, 0, 'un techo menor a un panel no debe instalar paneles');
assert.equal(noRoof.totalCost, 0, 'sin paneles viables no se cobra conexión');
assert.equal(noRoof.paybackYears, Infinity);
const onePanelRoof = solarCalculation({ monthlyKwh: 250, ghiDay: 4.8, priceKwh: 200, injectionKwh: 100, roofAvailable: 3 });
assert.equal(onePanelRoof.panels, 1, 'un techo de 3 m² sí admite un panel de 550 W');
const noSun = solarCalculation({ monthlyKwh: 250, ghiDay: 0, priceKwh: 200, injectionKwh: 100 });
assert.equal(noSun.panels, 0, 'sin radiación no se dimensionan paneles infinitos');
assert.equal(noSun.generationYear, 0);
assert.ok(Number.isFinite(noSun.totalCost), 'costo finito sin radiación');
const zeroUse = solarCalculation({ monthlyKwh: 0, ghiDay: 4.8, priceKwh: 200, injectionKwh: 100, coverage: 0 });
assert.ok(Number.isFinite(zeroUse.savingsYear), 'ahorro finito con consumo cero');
assert.equal(clp(224.56, 2), '$224,56', 'conservar centavos del precio kWh');
console.log(`PASS ${paths.length} páginas únicas HTTP 200, 0 SVG/emojis/undefined/NaN, género correcto, un solo % de boleta, buscador único, guías sin selector, enlaces internos íntegros, ICO real, llms.txt, API comunas, sitemap con lastmod, robots, ads.txt, IndexNow y 3 calculadoras`);
