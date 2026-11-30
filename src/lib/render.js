import { snippet, localSnippets, regionalNames } from './seo.js';
import { editorialMetadata } from './seo-editorial.js';
import { clp, num, nf, applianceCalculation, btuCalculation, solarCalculation } from './calc.js';
import { regionalData } from './local-data.js';
import { PAGES } from './editorial.js';
import { EDITORIAL_PAGES } from './editorial-pages.js';
import { appliancePrices, heatingComparison, solarKits, CONSULTED_AT } from './market.js';
import ASSETS from '../data/assets.json';

export const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const json = value => JSON.stringify(value).replace(/</g, '\\u003c');
const titleCase = name => name[0].toUpperCase() + name.slice(1);
const formatChileDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value || '') ? value.split('-').reverse().join('-') : (value || '');
const linkRows = html => html.replace(/<p>((?:<a\b[^>]*>[^<]+<\/a>){2,})<\/p>/g, '<p class="link-row">$1</p>');
const articleName = a => `${a.article} ${a.name}`;
const modes = [['consumo', 'Consumo', '/consumo-electrico/'], ['btu', 'Aire/Calefacción', '/btu/'], ['solar', 'Solar', '/paneles-solares/']];
const monthNames = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
const slot = '<aside class="ad-space" aria-label="Espacio publicitario reservado"><span>Publicidad</span></aside>';

function schema(type, values) { return { '@context': 'https://schema.org', '@type': type, ...values }; }
function faqSchema(faqs) {
  return schema('FAQPage', { mainEntity: faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) });
}
function faqSection(faqs) {
  return `<section class="section"><h2>Preguntas rápidas</h2><div class="faq">${faqs.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></section>`;
}
function localSchemas(c, path, title, faqs) {
  return [
    schema('WebApplication', { name: title, url: path, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'CLP' } }),
    schema('Place', { name: c.name, address: { '@type': 'PostalAddress', addressRegion: c.region, addressCountry: 'CL' }, geo: { '@type': 'GeoCoordinates', latitude: c.lat, longitude: c.lon } }),
    faqSchema(faqs)
  ];
}

export function layout({ origin, path, title, description, children, jsonLd = [], image }) {
  [title, description] = editorialMetadata[path] || [title, description];
  image ||= path.startsWith('/paneles-solares/') ? '/brand/og/og-solar-base.png' : path.startsWith('/btu/') ? '/brand/og/og-btu-base.png' : path.startsWith('/consumo-electrico/') ? '/brand/og/og-consumo-base.png' : path.startsWith('/guias/') ? '/brand/og/og-guias-base.png' : path === '/tarifas/' ? '/brand/og/og-tarifas.webp' : '/brand/og/og-home.webp';
  const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: origin + '/' }];
  if (path !== '/') crumbs.push({ '@type': 'ListItem', position: 2, name: title, item: origin + path });
  const schemas = [schema('BreadcrumbList', { itemListElement: crumbs }), ...jsonLd];
  const links = [['Consumo','/consumo-electrico/'],['Aire y calefacción','/btu/'],['Paneles solares','/paneles-solares/'],['Precios','/precios/'],['Tarifas','/tarifas/'],['Subsidio','/subsidio-electrico/'],['Guías','/guias/']];
  return `<!doctype html><html lang="es-CL"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${esc(origin + path)}"><meta name="robots" content="${path === '/404/' ? 'noindex,follow' : 'index,follow,max-image-preview:large'}"><meta property="og:type" content="website"><meta property="og:locale" content="es_CL"><meta property="og:site_name" content="Energía Chile"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${esc(origin + path)}"><meta property="og:image" content="${esc(origin + image)}"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#1B36B8"><link rel="icon" href="/favicon.ico" sizes="any"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/manifest.webmanifest"><link rel="stylesheet" href="${ASSETS.styles}">${schemas.map(s=>`<script type="application/ld+json">${json(s)}</script>`).join('')}<script src="https://cake.utiluna.com/energia-chile/cake/cake.js" data-site="ck_8fea8214c466706449a184e9" defer></script></head><body><a class="skip" href="#contenido">Saltar al contenido</a><header class="masthead"><a href="/" aria-label="Energía Chile, inicio"><img class="wordmark" src="${ASSETS.logo}" width="204" height="60" alt="Energía Chile"></a><nav class="desktop-nav" aria-label="Principal">${links.map(([label,href])=>`<a href="${href}"${path.startsWith(href)?' aria-current="page"':''}>${label}</a>`).join('')}</nav><details class="mobile-nav"><summary>Menú</summary><nav aria-label="Principal móvil">${links.map(([label,href])=>`<a href="${href}"${path.startsWith(href)?' aria-current="page"':''}>${label}</a>`).join('')}<a href="/comunas/">Comunas</a></nav></details></header><main id="contenido">${children}</main><footer class="site-footer"><div><strong>Energía Chile</strong><p>Valores orientativos, no cotizaciones.</p></div><div><p>Fuentes: CNE/SEC y pliegos BT1, <time datetime="2026-11-01">01-11-2026</time>.<br>Clima: NASA POWER, climatología 2001–2025.</p><nav aria-label="Información del sitio">${[['Comunas','/comunas/'],['Metodología','/metodologia/'],['Política editorial','/politica-editorial/'],['Fuentes','/fuentes/'],['Sobre nosotros','/sobre-nosotros/'],['Contacto','/contacto/'],['Privacidad','/privacidad/'],['Términos','/terminos/'],['Preguntas frecuentes','/preguntas-frecuentes/']].map(([n,p])=>`<a href="${p}">${n}</a>`).join('')}</nav></div></footer><script src="${ASSETS.app}" defer></script></body></html>`;
}
function editorialHero({ kicker, title, answer, updated, updatedLabel }) {
  const meta=updated?`Actualizado <time datetime="${esc(updated)}">${esc(updatedLabel)}</time>`:esc(kicker);
  return `<header class="editorial-heading"><p class="intro"><span>${esc(kicker)}</span><span class="intro-meta">${meta}</span></p><h1>${esc(title)}</h1><div class="answer-panel"><p class="direct-answer"><strong>Respuesta directa:</strong> ${esc(answer)}</p></div></header>`;
}
function editorialAction(path) {
  if(path.includes('netbilling')||path.includes('solar')) return ['/paneles-solares/','Calcular paneles solares'];
  if(path.includes('aire-acondicionado')||path.includes('btu')||path.includes('ventilador')||path.includes('calor')) return ['/btu/','Calcular BTU en mi comuna'];
  if(path.includes('tarifa')||path.includes('cuentas')||path.includes('subsidio')||path.includes('horario')) return ['/tarifas/','Revisar mi tarifa comunal'];
  if(path.includes('calefaccion')||path.includes('pda')||path.includes('lena')) return ['/calefaccion/','Comparar calefacción'];
  return ['/consumo-electrico/','Calcular consumo eléctrico'];
}
function editorialOutro(path) {
  const [href,label]=editorialAction(path);
  return `<section class="article-action" id="que-hacer"><h2>Qué hacer ahora</h2><p>Usa tu comuna y tus horas reales antes de cambiar un hábito o comprar un equipo. La recomendación general cambia cuando cambian tarifa, clima y uso.</p><p class="article-actions"><a class="action-link" href="${href}">${label}</a><a class="action-link secondary" href="/guias/">Ver todas las guías</a></p></section>`;
}
export function breadcrumbs(items) {
  return `<nav class="breadcrumbs" aria-label="Ruta de navegación"><ol>${items.map((c,i)=>`<li>${i < items.length-1 ? `<a href="${esc(c.href)}">${esc(c.name)}</a>` : `<span aria-current="page">${esc(c.name)}</span>`}</li>`).join('')}</ol></nav>`;
}
function search(c = null, mode = 'consumo', appliance = 'refrigerador') {
  return `<div class="commune-search" data-search data-mode="${mode}" data-appliance="${appliance}"${c ? ` data-selected="${esc(c.slug)}"` : ''}><label for="comuna-search">Tu comuna</label><input id="comuna-search" name="comuna-search" type="search" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="comuna-results" autocomplete="off" placeholder="Escribe una comuna o región" value="${c ? esc(c.name) : ''}"><ul id="comuna-results" role="listbox" aria-label="Comunas" hidden></ul><p class="search-status" role="status">Busca entre 328 comunas</p><noscript><p>El buscador con autocompletado necesita JavaScript. El botón de abajo lleva al índice completo de comunas, que funciona sin JavaScript.</p></noscript><a class="search-action primary" href="${c ? localPath(mode, c.slug, appliance) : '/comunas/'}">${c ? `Ver ${mode === 'btu' ? 'BTU' : mode === 'solar' ? 'paneles' : 'consumo'} en ${esc(c.name)}` : 'Explorar comunas'}</a></div>`;
}
function localPath(mode, slug, appliance = 'refrigerador') { return mode === 'consumo' ? `/consumo-electrico/${appliance}/${slug}/` : mode === 'btu' ? `/btu/${slug}/` : `/paneles-solares/${slug}/`; }
function modePill(c, active, a = 'refrigerador', home = false) {
  return `<nav class="mode-pill" aria-label="Modo de cálculo">${modes.map(([mode,label,href])=>home ? `<button type="button" data-mode-button="${mode}" aria-pressed="${mode === active}">${label}</button>` : `<a href="${c ? localPath(mode,c.slug,a) : href}"${mode === active ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>`;
}
function meridian(data, c = null) {
  const regions = regionalData(data);
  const index = Math.max(0, regions.findIndex(r=>r.slug === c?.regionSlug));
  const lat = c?.lat ?? -33.4;
  return `<aside class="meridian${c ? ' meridian-compact' : ''}" aria-label="Meridiano de Chile"><div class="meridian-scale" role="slider" tabindex="0" aria-label="Región en el meridiano de Chile" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="15" aria-valuenow="${index}" aria-valuetext="${esc(regions[index].name)}" data-regions="${esc(json(regions.map(r=>({name:r.name,slug:r.slug,lat:r.lat,price:r.price,commune:r.communes[0].slug}))))}"><div class="meridian-line" aria-hidden="true"></div>${regions.map((r,i)=>`<span class="region-tick${i % 2 ? ' tick-odd' : ''}" data-style-latitude="${(Math.abs(r.lat)-18)/37*100}" aria-hidden="true"><span>${esc(r.name.replace('del General Carlos Ibáñez del Campo','').replace('y de la Antártica Chilena',''))}</span></span>`).join('')}<span class="latitude-cursor" data-style-latitude="${(Math.abs(lat)-18)/37*100}" aria-hidden="true"></span></div><div class="latitude" data-latitude>${num(Math.abs(lat),1)}°S</div><p class="meridian-summary" aria-live="polite">${c ? esc(c.region) : 'Chile, de norte a sur'}</p></aside>`;
}
function guideList(guides) {
  return `<div class="editorial-links">${guides.map(g=>`<article><a href="${g.path}"><h3>${esc(g.title)}</h3></a><p>${esc(g.excerpt)}</p><small>${Math.max(1,Math.ceil(g.body.replace(/<[^>]+>/g,' ').split(/\s+/).length/180))} min de lectura</small></article>`).join('')}</div>`;
}
function regionBars(data) {
  const regions=regionalData(data), max=Math.max(...regions.map(r=>r.price));
  return `<section class="section regional-prices"><h2>De Arica a Punta Arenas</h2><p>Tarifa BT1 media por región, con IVA. Promedio simple de la primera tarifa de cada comuna.</p>${regions.map(r=>`<a class="horizontal-bar" href="/region/${r.slug}/"><span>${esc(r.name)}</span><span class="bar-track"><span data-style-width="${r.price/max*100}"></span></span><strong>${clp(r.price,2)}<small>/kWh, media</small></strong></a>`).join('')}<p>Eje desde $0/kWh: el largo es proporcional a la media regional. La Araucanía: media ${clp(regions.find(r=>r.slug==='la-araucania').price,2)}/kWh. El máximo comunal es $303,35/kWh, no la media.</p></section>`;
}

const meanTariff=data=>data.communes.reduce((n,c)=>n+c.tariffs[0].marginalKwh,0)/data.communes.length;
const meanGhi=data=>data.communes.reduce((n,c)=>n+c.calc.climate.ghi,0)/data.communes.length;
export function preciosPage(data,origin) {
  const mean=meanTariff(data);
  const applianceRows=appliancePrices.map(p=>{
    const cost=p.kwhMonth*mean;
    const calculator=p.slug==='estufa-electrica'?'/precios/':`/consumo-electrico/${p.slug}/`;
    return `<tr><td data-label="Aparato">${esc(p.name)}</td><td data-label="Precio de compra">${esc(p.range)}</td><td data-label="Tienda">${esc(p.retailer)}</td><td data-label="Consumo típico">${esc(p.consumption)}</td><td data-label="Costo mensual">${clp(cost)}</td><td data-label="Detalle"><a href="${calculator}">${p.slug==='estufa-electrica'?'Ver supuestos':'Calcular en tu comuna'}</a></td></tr>`;
  }).join('');
  const heatRows=heatingComparison.map(h=>`<tr><td data-label="Sistema">${esc(h.name)}</td><td data-label="Unidad">${esc(h.unit)}</td><td data-label="Precio usado">${esc(h.price)}</td><td data-label="Calor útil">${esc(h.energy)}</td><td data-label="$/kWh útil">${costRange(h.useful,h.usefulHigh||h.useful)}</td></tr>`).join('');
  const solarRows=solarKits.map(k=>`<tr><td data-label="Potencia">${num(k.kwp,0)} kW</td><td data-label="Tecnosolar">${clp(k.tecnosolar)}</td><td data-label="Feedsolar">${clp(k.feedsolar)}</td><td data-label="Rango observado">${clp(Math.min(k.tecnosolar,k.feedsolar))}–${clp(Math.max(k.tecnosolar,k.feedsolar))}</td></tr>`).join('');
  const santiago=data.communes.find(c=>c.slug==='santiago');
  const generation=3*(santiago?.calc.climate.ghi||5.42)*365*.78,self=generation*.72,injected=generation-self;
  const savings=self*(santiago?.tariffs[0].marginalKwh||243.57)+injected*(santiago?.tariffs[0].energyKwh||162.04);
  const payback=2170000/savings;
  const faq=[
    ['¿El precio del split incluye instalación?','No necesariamente. Sodimac mostraba instalación desde $99.990–$129.990 en varios modelos; confirma metros de cañería, soporte y trabajo eléctrico.'],
    ['¿Por qué el calor útil y no el precio del saco o litro?','Porque cada combustible entrega distinta energía y cada estufa aprovecha un porcentaje distinto. El costo comparable es $/kWh de calor que queda en la casa.'],
    ['¿Un kit solar de 3 kW siempre conviene?','No. Conviene cuando tienes consumo diurno, techo útil y tarifa alta; los excedentes se valoran al cargo por energía, no a toda la tarifa variable.']
  ];
  const children=`${breadcrumbs([{name:'Inicio',href:'/'},{name:'Precios'}])}<section class="hub-heading"><p class="intro"><span>Investigación de mercado</span><span class="intro-meta">${CONSULTED_AT}</span></p><h1>Precios reales antes de comprar</h1><p>Valores observados en retailers chilenos y costo mensual con la tarifa media nacional ${clp(mean,2)}/kWh. No son ofertas ni cotizaciones; stock y precios cambian.</p></section><section class="section"><h2>Aparatos: compra y costo de uso</h2><table class="stackable"><caption>Precios consultados el ${CONSULTED_AT}; consumo con supuestos editables del sitio</caption><thead><tr><th>Aparato</th><th>Precio de compra</th><th>Tienda</th><th>Consumo típico</th><th>Costo mensual</th><th>Detalle</th></tr></thead><tbody>${applianceRows}</tbody></table><p>El costo mensual usa solo la tarifa variable media. La estufa de resistencia usa 2.000 W tres horas diarias: por eso puede costar más de $48.000 al mes sin contar otras cargas.</p></section><section class="section"><h2>Calefacción por costo de calor útil</h2><p>La unidad comparable es el kWh de calor que efectivamente queda en la vivienda. Menor $/kWh útil es mejor.</p><table class="stackable"><caption>Comparación con precios de noviembre de 2026</caption><thead><tr><th>Sistema</th><th>Unidad</th><th>Precio usado</th><th>Calor útil</th><th>$/kWh útil</th></tr></thead><tbody>${heatRows}</tbody></table><p>La bomba de calor depende de un COP real; a 0 °C puede bajar. La leña cambia mucho por especie, humedad, formato y despacho. Fuentes y fechas en <a href="/fuentes/">Fuentes</a>.</p></section><section class="section"><h2>Kits solares on-grid y netbilling</h2><table class="stackable"><caption>Kits de 1 a 5 kW consultados el ${CONSULTED_AT}</caption><thead><tr><th>Potencia</th><th>Tecnosolar</th><th>Feedsolar</th><th>Rango observado</th></tr></thead><tbody>${solarRows}</tbody></table><p>Los kits más baratos suelen ser equipos para autoarmado; los más caros agregan inversor, estructura, instalación o gestión. Antes de comparar, verifica si incluyen montaje, protecciones, trámite TE-4/SEC y medidor bidireccional.</p><p>Netbilling en corto: el autoconsumo evita pagar tu tarifa variable completa; la inyección se descuenta al precio de energía que la distribuidora traspasa, con menores pérdidas. En Santiago usamos ${clp(santiago?.tariffs[0].marginalKwh||243.57,2)}/kWh para autoconsumo y ${clp(santiago?.tariffs[0].energyKwh||162.04,2)}/kWh para inyección. Un kit de 3 kW, con radiación comunal de ${num(santiago?.calc.climate.ghi||5.42,2)} kWh/m²/día, generaría cerca de ${nf.format(Math.round(generation))} kWh/año; con 72% de autoconsumo el ahorro estimado sería ${clp(savings)} al año y el retorno simple de un kit de ${clp(2170000)} sería ${num(payback,1)} años, sin financiamiento ni degradación.</p><p class="link-row"><a href="/paneles-solares/">Calcular paneles en mi comuna</a><a href="/guias/paneles-solares-netbilling/">Cómo se valoran las inyecciones</a></p></section><section class="section"><h2>Preguntas rápidas</h2><div class="faq">${faq.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></section>`;
  return layout({origin,path:'/precios/',title:'Precios de aparatos, calefacción y kits solares en Chile',description:'Precios reales de refrigeradores, lavadoras, splits, estufas y kits solares en retailers chilenos, con costo mensual y fuentes fechadas.',children,jsonLd:[schema('FAQPage',{mainEntity:faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))})]});
}

export function homePage(data, origin) {
  const mean=data.communes.reduce((n,c)=>n+c.tariffs[0].marginalKwh,0)/data.communes.length;
  const children=`<div class="home-instrument" data-home><div class="home-question"><p class="intro">La energía cambia con tu latitud.</p><h1>¿Cuánto te cuesta la energía en tu comuna?</h1>${search()}${modePill(null,'consumo','refrigerador',true)}<div class="appliance-picker" aria-label="Aparato para calcular">${data.appliances.map((a,i)=>`<button type="button" data-appliance-button="${a.slug}" aria-pressed="${i===0}">${`<img src="${ASSETS[a.slug]||ASSETS.refrigerador}" width="56" height="56" alt="">`}<span>${esc(titleCase(a.name))}</span></button>`).join('')}</div></div>${meridian(data)}<section class="commune-facts" aria-labelledby="three-data"><h2 id="three-data">Tres datos de tu comuna</h2><p data-facts-name>Antes de elegir, la media nacional.</p><div class="fact-row"><a data-fact-link="consumo" href="/consumo-electrico/"><strong data-fact="price">${clp(mean,2)}</strong><span>/kWh, tarifa variable</span></a><a data-fact-link="solar" href="/paneles-solares/"><strong data-fact="ghi">${num(data.communes.reduce((n,c)=>n+c.calc.climate.ghi,0)/328,2)}</strong><span>kWh/m²/día, radiación media</span></a><a data-fact-link="btu" href="/btu/"><strong data-fact="temp">${num(data.communes.reduce((n,c)=>n+c.calc.climate.summerTempC,0)/data.communes.length,1)}° / ${num(data.communes.reduce((n,c)=>n+c.calc.climate.winterTempC,0)/data.communes.length,1)}°</strong><span data-fact="season">Verano/invierno, °C medio</span></a></div><p>Rango nacional: $137–$303/kWh. Consulta tu boleta para confirmar distribuidora y tarifa.</p></section></div>${regionBars(data)}<section class="section"><h2>Enero 2027: tu cuenta baja o sube</h2><p>En 2027 la cuenta promedio nacional bajaría 4,4%, pero no en todas las regiones. Antofagasta bajaría 11%; Los Ríos subiría 6%.</p><p class="link-row"><a href="/2027/cuentas-luz/">Variación de cuentas de 2027 por región</a><a href="/subsidio-electrico/">Subsidio Eléctrico desde el 07-12</a><a href="/verano/">Consumo y climatización en verano</a></p><p class="link-row"><a href="/2027/como-leer-cambio-tarifa/">Cómo verificar el ajuste en tu boleta</a><a href="/calefaccion/">Comparar el costo de calefacción por comuna</a></p></section><section class="section"><h2>Para leer antes de decidir</h2><p><a href="/precios/">Revisa precios reales de aparatos, calefacción y kits solares</a> antes de comprar.</p><p>También: <a href="/tarifas/limite-invierno-consumo-verano/">límite de invierno y consumo de verano</a>, <a href="/electrodependientes-corte-luz/">protección para personas electrodependientes</a> y <a href="/verano/secadora-ropa-o-tender/">secadora o tender en verano</a>.</p>${guideList(data.guides.slice(0,3))}<a href="/guias/">Todas las guías</a></section>`;
  return layout({origin,path:'/',title:'Energía Chile: energía y tarifas en tu comuna',description:'¿Cuánto te cuesta la energía en tu comuna? Calcula consumo, aire y calefacción o paneles solares con tarifas BT1 y clima local.',children,jsonLd:[schema('Organization',{name:'Energía Chile','@id':`${origin}/#organization`,url:origin,logo:origin+ASSETS.logo}),schema('WebSite',{name:'Energía Chile','@id':`${origin}/#website`,url:origin,publisher:{'@id':`${origin}/#organization`}})]});
}
const field=(name,label,value,min,max,step=1)=>`<label>${label}<input name="${name}" type="number" inputmode="decimal" value="${value}" min="${min}" max="${max}" step="${step}"></label>`;
const hidden=(name,value)=>`<input type="hidden" name="${name}" value="${value}">`;
const output=(key,value,cls='')=>`<strong class="${cls}" data-out="${key}">${value}</strong>`;
function ring(percent, key, label) {
  return `<figure class="bill-ring"><div class="ring" data-style-share="${Math.min(100,percent)}" aria-hidden="true"></div><figcaption>${output(key,num(percent,1)+'%')}<p>${label}</p></figcaption></figure>`;
}
function calculatorFrame(type,answer,fields,note,attrs='') {
  return `<section class="calculation" data-calculator="${type}" ${attrs}><div class="answer" aria-live="polite" aria-atomic="true">${answer}</div><form class="assumptions"><h2>Ajusta tus supuestos</h2><noscript><p>Sin JavaScript ves el cálculo con los valores iniciales de esta página. Para recalcular con tus propios supuestos necesitas JavaScript.</p></noscript><div class="fields">${fields}</div><p>${note}</p><button type="submit">Actualizar cálculo</button></form></section>`;
}
function applianceCalculator(a,c,t) {
  const x=applianceCalculation({watts:a.watts,hoursPerDay:a.hoursPerDay,priceKwh:t.marginalKwh});
  const answer=`<p>Costo mensual estimado</p>${output('costMonth',clp(x.costMonth),'hero-number copper')}<p>${output('kwhMonth',num(x.kwhMonth,1)+' kWh')} al mes, ${output('costYear',clp(x.costYear))} al año</p>${ring(x.costMonth/t.bill250*100,'billShare',`Costo del aparato ÷ boleta tipo de 250 kWh (${clp(t.bill250)}, incluido cargo fijo). El anillo se limita a 100%; la cifra no.`)}<p>No agrega cargo fijo: ya se paga aunque el aparato esté apagado.</p>`;
  return calculatorFrame('appliance',answer,field('watts','Potencia del equipo (W)',a.watts,1,10000)+field('hours','Horas de uso al día',a.hoursPerDay,0,24,.1)+field('days','Días al mes',30,1,31)+field('price','Tarifa variable (CLP/kWh)',t.marginalKwh,1,500,.01),`${esc(a.defaultUse)}. ${esc(a.inputLabel)}.`,`data-bill="${t.bill250}"`);
}
function btuCalculator(c,t) {
  const params={areaM2:15,climate:c.calc,priceKwh:t.marginalKwh};
  const cold=btuCalculation(params),heat=btuCalculation({...params,mode:'calefaccion'});
  const answer=`<div class="thermal-readings"><div><p>Para enfriar</p>${output('btu',nf.format(Math.round(cold.raw))+' BTU/h','thermal-number')}<p>Equipo sugerido: ${output('recommended',nf.format(cold.recommended)+' BTU')}</p>${output('costMonth',clp(cold.monthlyCost30h))} por 30 h al mes</div><div><p>Para calefaccionar</p>${output('heatBtu',nf.format(Math.round(heat.raw))+' BTU/h','thermal-number copper')}<p>Equipo sugerido: ${output('heatRecommended',nf.format(heat.recommended)+' BTU')}</p>${output('heatCost',clp(heat.monthlyCost30h))} por 30 h al mes</div></div><p>Capacidad térmica, no consumo eléctrico. Referencia: un split de 12.000 BTU usa 1,09 kW de entrada.</p>`;
  const fields=field('area','Superficie (m²)',15,4,200,.5)+field('height','Altura (m)',2.5,2.2,5,.1)+field('occupants','Personas habituales',2,1,15)+field('windows','Ventanas (m²)',2,0,30,.5)+`<label>Orientación<select name="orientation"><option value="norte">Norte</option><option value="oriente">Oriente</option><option value="poniente">Poniente</option><option value="sur">Sur</option></select></label><label>Aislación<select name="insulation"><option value="normal">Normal</option><option value="buena">Buena</option><option value="deficiente">Deficiente</option></select></label>`+hidden('baseCooling',c.calc.coolingBaseBtuhM2)+hidden('baseHeating',c.calc.heatingBaseBtuhM2)+hidden('price',t.marginalKwh);
  return calculatorFrame('btu',answer,fields,`Invierno local ${num(c.calc.climate.winterTempC)}°C; verano ${num(c.calc.climate.summerTempC)}°C. Orientativo: pide un cálculo térmico a un instalador.`);
}
function solarCalculator(c,t) {
  const x=solarCalculation({monthlyKwh:250,ghiDay:c.calc.climate.ghi,priceKwh:t.marginalKwh,injectionKwh:t.energyKwh});
  const answer=`<p>Sistema solar sugerido</p>${output('kwp',num(x.installedKwp,2)+' kWp','hero-number')}<p>${output('panels',nf.format(x.panels)+' paneles')}, ${output('roof',num(x.roofM2,1)+' m²')} de techo útil</p><div class="solar-readings"><div>${output('payback',num(x.paybackYears,1)+' años')}<span>Retorno simple estimado</span></div><div>${output('annualSavings',clp(x.savingsYear))}<span>Ahorro anual estimado</span></div><div>${output('generation',nf.format(Math.round(x.generationYear))+' kWh/año')}<span>Generación esperada</span></div></div>${ring(72,'selfShare',`Autoconsumo instantáneo. La energía restante se inyecta a ${clp(t.energyKwh,2)}/kWh, no al precio de compra (${clp(t.marginalKwh,2)}/kWh). Ley 20.571.`)}<p>Inversión: ${output('cost',clp(x.totalCost))}. Ahorro mensual: ${output('savings',clp(x.savingsMonth))}.</p>`;
  const fields=field('monthlyKwh','Consumo mensual (kWh)',250,50,3000,10)+field('coverage','Cobertura objetivo (%)',80,20,100,5)+field('ghi','Radiación (kWh/m²/día)',c.calc.climate.ghi,1,10,.01)+field('panelW','Potencia por panel (W)',550,300,700,10)+field('selfConsumption','Autoconsumo (%)',72,0,100)+field('price','Tarifa variable (CLP/kWh)',t.marginalKwh,50,500,.01)+field('roofAvailable','Superficie útil disponible (m²)',Math.ceil(x.roofM2),1,500)+field('costKwp','Costo instalado (CLP/kWp)',0,0,10000000,10000)+hidden('injection',t.energyKwh);
  return calculatorFrame('solar',answer,fields,'Costo 0: usa referencia automática $1.700–$1.080 por Wp. Conexión estimada $115.877 (SEC 2025). Sin batería, financiamiento ni sombras. La superficie limita los paneles instalables. Rendimiento 0,78.');
}
function monthlyChart(c,temperature=false) {
  const values=Object.values(c.climate.monthly).map(m=>temperature?m.tempC:m.radiationKwhM2Day);
  const min=temperature?Math.min(0,...values):0,max=Math.ceil(Math.max(...values)),span=max-min || 1;
  const mean=temperature?c.climate.annualTempC:c.calc.climate.ghi;
  return `<figure class="monthly-chart ${temperature?'temperature-chart':'radiation-chart'}"><figcaption><h2>${temperature?'Temperatura mensual':'Radiación mensual'}</h2><p>NASA POWER (${temperature?'°C':'kWh/m²/día'}). Media anual: ${num(mean,2)}.</p></figcaption><div class="chart-axis"><span>${max}</span><span>${num((max+min)/2,1)}</span><span>${min}</span></div><div class="monthly-bars" data-style-mean="${(mean-min)/span*200}">${values.map((v,i)=>`<div class="month-column"><strong>${num(v,1)}</strong><div class="month-track"><span data-style-height="${(v-min)/span*100}" data-style-delay="${i*20}"></span></div><span>${monthNames[i]}</span></div>`).join('')}<span class="mean-line" aria-hidden="true"></span></div><p class="small">Línea: media anual. ${temperature?'Altura desde '+min+'°C; los valores mensuales incluyen temperaturas bajo cero.':'Radiación en el centroide comunal, sin sombras del techo.'}</p></figure>`;
}
function tariffTable(c) {
  return `<table class="stackable"><caption>Tarifas de ${esc(c.name)}, con IVA (vigencia 01-11-2026)</caption><thead><tr><th>Distribuidora</th><th>Variable /kWh</th><th>Cargo fijo</th><th>Boleta 250 kWh</th><th>Fuente</th></tr></thead><tbody>${c.tariffs.map(t=>`<tr><td data-label="Distribuidora">${esc(t.distributorName)} (${esc(t.tariff)})</td><td data-label="Variable /kWh">${clp(t.marginalKwh,2)}</td><td data-label="Cargo fijo">${clp(t.fixedMonthly)}</td><td data-label="Boleta 250 kWh">${clp(t.bill250)}</td><td data-label="Fuente"><a href="${esc(t.pliegoUrl)}" rel="noopener" target="_blank">Pliego oficial</a></td></tr>`).join('')}</tbody></table>`;
}
function tariffRule(data,c) {
  const prices=data.communes.map(c=>c.tariffs[0].marginalKwh),min=Math.min(...prices),max=Math.max(...prices),p=c.tariffs[0].marginalKwh;
  return `<figure class="tariff-rule"><figcaption>${esc(c.name)}: ${clp(p,2)}/kWh variable</figcaption><div class="rule-line"><span data-style-left="${(p-min)/(max-min)*100}"></span></div><div class="rule-labels"><span>${clp(min,2)} mín.</span><span>${clp(max,2)} máx.</span></div></figure>`;
}
function localIntro(data,c,mode,title,a) {
  return `${breadcrumbs([{name:'Inicio',href:'/'},{name:mode==='consumo'?'Consumo':mode==='btu'?'Aire y calefacción':'Paneles solares',href:modes.find(m=>m[0]===mode)[2]},{name:c.name}])}<div class="local-heading"><div><p class="intro"><span>${esc(c.region)}</span><span class="intro-meta">${esc(c.tariffs[0].distributorName)}</span></p><h1>${esc(title)}</h1>${modePill(c,mode,a?.slug)}${search(c,mode,a?.slug)}</div>${meridian(data,c)}</div>`;
}

function decisionGuideLinks(mode,a) {
  const link=(href,label)=>`<a href="${href}">${label}</a>`;
  if(mode==='btu') return [link('/verano/instalacion-aire-acondicionado/','Instalación segura del split'),link('/verano/sombra-ventanas-ventilacion/','Sombra y ventilación'),link('/guias/btu-frigorias/','BTU y frigorías')];
  if(mode==='solar') return [link('/verano/paneles-solares-netbilling/','Autoconsumo e inyección'),link('/2027/medidor-bidireccional-netbilling/','Medición bidireccional'),link('/guias/conviene-paneles-solares-comuna/','Retorno solar por comuna')];
  if(a?.slug==='refrigerador') return [link('/verano/refrigerador/','Refrigerador en verano'),link('/verano/consumo-vampiro-vacaciones/','Consumo vampiro'),link('/guias/ahorro-refrigerador/','Ahorro del refrigerador')];
  if(a?.slug==='aire-acondicionado') return [link('/verano/instalacion-aire-acondicionado/','Instalación segura'),link('/verano/seguridad-electrica-calor/','Seguridad eléctrica'),link('/guias/cuanto-gasta-aire-acondicionado-chile/','Costo del split')];
  if(a?.slug==='ventilador') return [link('/verano/ventilador-o-aire-acondicionado/','Ventilador o split'),link('/verano/seguridad-electrica-calor/','Seguridad eléctrica'),link('/verano/sombra-ventanas-ventilacion/','Medidas pasivas')];
  return [link('/guias/consumo-electrico-hogar/','Fórmula de consumo'),link('/verano/consumo-vampiro-vacaciones/','Consumo en espera'),link('/guias/como-leer-tu-boleta-de-luz/','Leer la boleta')];
}
function localTail(data,c,mode,a) {
  const peers=data.communes.filter(x=>x.regionSlug===c.regionSlug && x.slug!==c.slug).slice(0,6);
  const delta=Math.round((c.calc.climate.ghi/meanGhi(data)-1)*100);
  const ghiRel=delta===0?'en la media nacional':`${Math.abs(delta)}% ${delta>0?'sobre':'bajo'} la media nacional`;
  return `${slot}<section class="section local-source"><h2>La tarifa que usamos</h2>${tariffRule(data,c)}${tariffTable(c)}<p>Primera distribuidora como referencia. Tu dirección puede tener otra; revisa tu boleta. Clima: centroide ${num(Math.abs(c.lat),3)}°S, ${num(Math.abs(c.lon),3)}°O.</p><p><strong>Dato local:</strong> radiación ${num(c.calc.climate.ghi,2)} kWh/m²/día, ${ghiRel}; calefacción estimada ${nf.format(Math.round(Object.values(c.climate.monthly).reduce((n,m)=>n+Math.max(0,15-m.tempC)*30.4,0)))} grados-día base 15 °C. Distribuidora de referencia: ${esc(c.tariffs[0].distributorName)}, ${esc(c.tariffs[0].tariff)} vigente desde ${esc(formatChileDate(c.tariffs[0].validFrom))}.</p><p class="link-row"><a href="/precios/">Precios de equipos y calefacción</a><a href="/subsidio-electrico/">Subsidio Eléctrico</a><a href="/pda/">Restricciones PDA</a><a href="/metodologia/">Fórmulas y límites</a><a href="/fuentes/">Fuentes y fechas</a></p><h2>Guías para esta decisión</h2><div class="dense-links">${decisionGuideLinks(mode,a).join('')}</div><h2>En la misma región</h2><div class="dense-links">${peers.map(x=>`<a href="${localPath(mode,x.slug,a?.slug)}">${esc(x.name)}</a>`).join('')}</div></section>`;
}
export function applianceCommunePage(data,a,c,origin) {
  const t=c.tariffs[0],title=`¿Cuánto consume ${articleName(a)} en ${c.name}?`;
  const x=applianceCalculation({watts:a.watts,hoursPerDay:a.hoursPerDay,priceKwh:t.marginalKwh});
  const answer=`Con ${a.watts} W y ${num(a.hoursPerDay)} horas diarias, ${articleName(a)} consume ${num(x.kwhMonth)} kWh al mes y cuesta ${clp(x.costMonth)} en ${c.name}.`;
  const description=snippet(`En ${c.name}, ${articleName(a)} consume ${num(x.kwhMonth)} kWh/mes y cuesta ${clp(x.costMonth)} al mes.`, localSnippets.consumo);
  const faqs=[
    [`¿Cuánto cuesta usar ${articleName(a)} al mes en ${c.name}?`,answer],
    ['¿El cálculo incluye el cargo fijo?',`No. El resultado usa la tarifa variable de ${clp(t.marginalKwh,2)}/kWh. El cargo fijo de ${clp(t.fixedMonthly)} se paga aunque el aparato esté apagado.`],
    ['¿Qué conviene ajustar primero?','Cambia la potencia si tu equipo tiene otra etiqueta y ajusta horas y días según tu uso. La tarifa puede variar si tu dirección usa otra distribuidora.']
  ];
  const comparisons=data.appliances.map(ap=>({ap,cost:ap.watts/1000*ap.hoursPerDay*30*t.marginalKwh}));
  const max=Math.max(...comparisons.map(x=>x.cost));
  const children=localIntro(data,c,'consumo',title,a)+applianceCalculator(a,c,t)+`<section class="section"><h2>Otros aparatos en ${esc(c.name)}</h2><p>Potencias y hábitos de referencia. No representan una misma duración de uso.</p>${comparisons.map(x=>`<a class="horizontal-bar" href="/consumo-electrico/${x.ap.slug}/${c.slug}/"><span>${esc(titleCase(x.ap.name))}</span><span class="bar-track"><span data-style-width="${x.cost/max*100}"></span></span><strong>${clp(x.cost)}<small>/mes</small></strong></a>`).join('')}<p>${esc(a.tip)}</p><h2>¿Cómo se calcula?</h2><p>Potencia ÷ 1.000 × horas diarias × días. El costo usa ${clp(t.marginalKwh,2)}/kWh; el cargo fijo es ${clp(t.fixedMonthly)}.</p></section>`+faqSection(faqs)+localTail(data,c,'consumo',a);
  return layout({origin,path:localPath('consumo',c.slug,a.slug),title:`Consumo de ${articleName(a)} en ${c.name}`,description,children,jsonLd:localSchemas(c,origin+localPath('consumo',c.slug,a.slug),title,faqs)});
}

export function btuCommunePage(data,c,origin) {
  const price=c.tariffs[0].marginalKwh;
  const x=btuCalculation({areaM2:15,climate:c.calc,priceKwh:price});
  const heat=btuCalculation({areaM2:15,climate:c.calc,priceKwh:price,mode:'calefaccion'});
  const title=`Calculadora BTU en ${c.name}: aire y calefacción`;
  const description=snippet(`En ${c.name}, enfriar 15 m² requiere unos ${nf.format(Math.round(x.raw))} BTU/h.`, localSnippets.btu);
  const faqs=[
    [`¿Cuántos BTU necesito para 15 m² en ${c.name}?`,`Para enfriar, la carga de referencia es ${nf.format(Math.round(x.raw))} BTU/h y el equipo sugerido es ${nf.format(x.recommended)} BTU. Para calefaccionar, la referencia es ${nf.format(Math.round(heat.raw))} BTU/h y el equipo sugerido es ${nf.format(heat.recommended)} BTU.`],
    ['¿BTU/h es lo mismo que consumo eléctrico?',`No. BTU/h mide capacidad térmica. La calculadora estima consumo con una entrada referencial de 1,09 kW por cada 12.000 BTU y la tarifa local de ${clp(price,2)}/kWh.`],
    ['¿Qué factores cambian el resultado?','La calculadora permite ajustar superficie, altura, aislación, ventanas, orientación y personas habituales. Esos factores cambian la carga térmica y el equipo sugerido.']
  ];
  const children=localIntro(data,c,'btu',title)+btuCalculator(c,c.tariffs[0])+`<section class="section">${monthlyChart(c,true)}<p>En verano: ${num(c.calc.climate.summerTempC)}°C; en invierno: ${num(c.calc.climate.winterTempC)}°C. Buena aislación reduce la carga de referencia un 18%. Ventanas al poniente aumentan su componente de enfriamiento un 25%.</p></section>`+faqSection(faqs)+localTail(data,c,'btu');
  return layout({origin,path:localPath('btu',c.slug),title,description,children,jsonLd:localSchemas(c,origin+localPath('btu',c.slug),title,faqs)});
}

export function solarCommunePage(data,c,origin) {
  const t=c.tariffs[0];
  const x=solarCalculation({monthlyKwh:250,ghiDay:c.calc.climate.ghi,priceKwh:t.marginalKwh,injectionKwh:t.energyKwh});
  const title=`Paneles solares en ${c.name}`,description=snippet(`Radiación en ${c.name}: ${num(c.calc.climate.ghi,2)} kWh/m² al día.`, localSnippets.solar);
  const faqs=[
    [`¿Qué sistema estima la calculadora para ${c.name}?`,`Para 250 kWh/mes y 80% de cobertura, la referencia es ${num(x.installedKwp,2)} kWp con ${nf.format(x.panels)} paneles de 550 W. La generación esperada es ${nf.format(Math.round(x.generationYear))} kWh/año.`],
    ['¿La energía inyectada se paga al mismo precio que la que consumo?',`No. El autoconsumo evita pagar ${clp(t.marginalKwh,2)}/kWh; la inyección se valora con el cargo por energía de ${clp(t.energyKwh,2)}/kWh en la referencia local.`],
    ['¿El retorno incluye baterías, financiamiento o sombras?','No. El retorno simple usa costo instalado, conexión estimada, generación y ahorro. No incluye batería, financiamiento, sombras ni mantenimiento.']
  ];
  const children=localIntro(data,c,'solar',title)+solarCalculator(c,t)+`<section class="section">${monthlyChart(c)}<h2>Antes de instalar</h2><p>Revisa sombras, orientación norte, estructura y tablero. Pide a un instalador habilitado la producción mensual y consulta a tu distribuidora por el medidor bidireccional. La radiación comunal no reemplaza el estudio de tu techo.</p><a href="/guias/paneles-solares-netbilling/">Cómo se valoran las inyecciones</a></section>`+faqSection(faqs)+localTail(data,c,'solar');
  return layout({origin,path:localPath('solar',c.slug),title,description,children,jsonLd:localSchemas(c,origin+localPath('solar',c.slug),title,faqs),image:c.slug==='temuco'?'/brand/og/og-solar-temuco.webp':undefined});
}


function heatingSystems(c) {
  const price=c.tariffs[0].marginalKwh;
  return heatingComparison.map(h=>{
    let min=h.useful,max=h.usefulHigh||h.useful;
    if(h.name.startsWith('Bomba'))min=max=price/3;
    if(h.name.startsWith('Estufa'))min=max=price;
    return {...h,min,max};
  });
}
const costRange=(min,max,digits=1)=>min===max?clp(min,digits):`${clp(min,digits)}–${clp(max,digits)}`;
export function heatingCommunePage(data,c,origin) {
  const systems=heatingSystems(c),price=c.tariffs[0].marginalKwh,winter=c.calc.climate.winterTempC;
  const title=`Calefacción en ${c.name}: costo por sistema`;
  const description=snippet(`En ${c.name}, la bomba de calor de referencia cuesta ${clp(price/3,2)} por kWh útil.`, localSnippets.calefaccion);
  const answer=`En ${c.name}, una estufa de resistencia cuesta ${clp(price,2)} por kWh útil con la tarifa local. Una bomba de calor con COP 3 referencial cuesta ${clp(price/3,2)} por kWh útil. Para decidir entre electricidad y otros combustibles, compara el costo del calor entregado y revisa las restricciones locales.`;
  const rows=systems.map(h=>`<tr><td data-label="Sistema">${esc(h.name)}</td><td data-label="$/kWh útil">${costRange(h.min,h.max)}</td><td data-label="1.000 kWh útiles">${costRange(h.min*1000,h.max*1000,0)}</td><td data-label="Supuesto">${h.min!==h.useful||h.name.startsWith('Estufa')?`Tarifa BT1 local ${clp(price,2)}/kWh`:`${esc(h.unit)}: ${esc(h.price)}`}</td></tr>`).join('');
  const faq=[
    [`¿Qué calefacción es más barata en ${c.name}?`,`Con tarifa local ${clp(price,2)}/kWh, la bomba de calor referencial cuesta ${clp(price/3,2)} por kWh útil y la resistencia ${clp(price,2)}. Leña y pellet dependen del precio real del combustible y de las restricciones locales.`],
    ['¿1.000 kWh útiles es lo que gasta una casa?','No. Es una unidad de comparación. La demanda real cambia con superficie, aislación, infiltraciones, horas de uso y temperatura interior.']
  ];
  const children=`${breadcrumbs([{name:'Inicio',href:'/'},{name:'Calefacción',href:'/calefaccion/'},{name:c.name}])}<article><header class="editorial-heading"><p class="intro"><span>${esc(c.region)}</span><span class="intro-meta">Actualizado <time datetime="2026-11-29">29-11-2026</time></span></p><h1>${esc(title)}</h1><p class="direct-answer"><strong>Respuesta directa:</strong> ${esc(answer)}</p></header><section class="section editorial prose"><h2>Comparación local de calor útil</h2><p>El escenario de 1.000 kWh útiles compara tecnologías; no es la demanda de una casa. La tarifa eléctrica es ${clp(price,2)}/kWh en ${esc(c.tariffs[0].distributorName)} y la temperatura media invernal local es ${num(winter)}°C.</p><table class="stackable"><caption>Costo referencial por kWh de calor útil en ${esc(c.name)}</caption><thead><tr><th>Sistema</th><th>$/kWh útil</th><th>1.000 kWh útiles</th><th>Supuesto</th></tr></thead><tbody>${rows}</tbody></table><p class="link-row"><a href="/btu/${c.slug}/">Calcular BTU en ${esc(c.name)}</a><a href="/pda/">Restricciones PDA</a><a href="/recambio-calefactores/">Recambio de calefactores</a><a href="/calefaccion/">Comparador nacional</a></p></section><section class="section editorial prose"><h2>Preguntas rápidas</h2><div class="faq">${faq.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></section><section class="section editorial prose"><h2>Fuentes y verificación</h2><ul class="source-list"><li><a href="${esc(c.tariffs[0].pliegoUrl)}" rel="noopener" target="_blank">Pliego tarifario local de ${esc(c.tariffs[0].distributorName)}</a></li><li><a href="https://indicesdeprecios.energia.gob.cl/calefaccion.html" rel="noopener" target="_blank">Ministerio de Energía, índices de precios de calefacción</a></li><li><a href="https://registrolena.mma.gob.cl/reporte_mensual" rel="noopener" target="_blank">MMA, Registro Leña y reporte mensual</a></li><li><a href="/fuentes/">Fuentes y metodología del sitio</a></li></ul><p>Fuentes de combustibles revisadas el <time datetime="2026-11-28">28-11-2026</time>. Son observaciones fechadas, no precios garantizados.</p></section></article>`;
  const schemas=[
    schema('Article',{headline:title,description:answer,datePublished:'2026-11-28',dateModified:'2026-11-29',author:{'@id':`${origin}/#organization`},mainEntityOfPage:origin+`/calefaccion/${c.slug}/`}),
    schema('FAQPage',{mainEntity:faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}),
    schema('Place',{name:c.name,address:{'@type':'PostalAddress',addressRegion:c.region,addressCountry:'CL'},geo:{'@type':'GeoCoordinates',latitude:c.lat,longitude:c.lon}})
  ];
  return layout({origin,path:`/calefaccion/${c.slug}/`,title,description,children,jsonLd:schemas,image:'/brand/og/og-btu-base.png'});
}

function hub(data,origin,mode,a=null) {
  const title=a?`Consumo de ${articleName(a)} por comuna`:mode==='consumo'?'Consumo eléctrico por aparato':mode==='btu'?'Aire y calefacción según tu comuna':'Paneles solares según tu comuna';
  const path=a?`/consumo-electrico/${a.slug}/`:modes.find(m=>m[0]===mode)[2];
  const children=`${breadcrumbs([{name:'Inicio',href:'/'},{name:title}])}<section class="hub-heading"><h1>${esc(title)}</h1><p>Elige tu comuna. La tarifa y el clima local ya vienen incorporados; puedes ajustar todos los supuestos.</p>${modePill(null,mode)}${search(null,mode,a?.slug)}</section><section class="section">${mode==='consumo'&&!a?`<h2>¿Qué aparato quieres calcular?</h2><div class="dense-links">${data.appliances.map(ap=>`<a href="/consumo-electrico/${ap.slug}/">${esc(titleCase(ap.name))}</a>`).join('')}</div>`:''}<h2>De norte a sur</h2><div class="commune-directory">${regionalData(data).map(r=>`<section><h3>${esc(r.name)}</h3>${r.communes.map(c=>`<a href="${localPath(mode,c.slug,a?.slug)}"><span>${esc(c.name)}</span><span>${clp(c.tariffs[0].marginalKwh,2)}/kWh</span></a>`).join('')}</section>`).join('')}</div></section>`;
  return layout({origin,path,title,description:a ? snippet(`Calcula el consumo mensual de ${articleName(a)} en tu comuna.`, ['Cambia la potencia, las horas y los días de uso para estimar los kWh y el costo con la tarifa BT1 local.', 'Ajusta potencia y tiempo de uso para estimar los kWh y el costo mensual con la tarifa BT1 local.', 'Ajusta potencia y horas de uso para estimar los kWh y el costo mensual con tu tarifa BT1.']) : '',children});
}
export const consumoHubPage=(d,o)=>hub(d,o,'consumo');
export const applianceHubPage=(d,a,o)=>hub(d,o,'consumo',a);
export const btuHubPage=(d,o)=>hub(d,o,'btu');
export const solarHubPage=(d,o)=>hub(d,o,'solar');
function directory(data,regions) {
  return `<div class="atlas"><nav class="region-rail" aria-label="Regiones de norte a sur">${regions.map(r=>`<a href="#${r.slug}" data-region-link>${esc(r.name)}</a>`).join('')}</nav><div>${regions.map(r=>`<section id="${r.slug}" class="atlas-region"><p class="intro"><span>${num(Math.abs(r.lat),1)}°S</span><span class="intro-meta">media ${clp(r.price,2)}/kWh</span></p><h2><a href="/region/${r.slug}/">${esc(r.name)}</a></h2><div class="commune-directory">${r.communes.map(c=>`<div class="directory-row"><strong>${esc(c.name)}</strong><span>${clp(c.tariffs[0].marginalKwh,2)}/kWh, ${num(c.calc.climate.ghi,2)} kWh/m²/día</span><nav aria-label="Calcular en ${esc(c.name)}"><a href="/consumo-electrico/refrigerador/${c.slug}/">Consumo</a><a href="/btu/${c.slug}/">BTU</a><a href="/paneles-solares/${c.slug}/">Solar</a><a href="/calefaccion/${c.slug}/">Calefacción</a></nav></div>`).join('')}</div></section>`).join('')}</div></div>`;
}
export function comunasPage(data,origin) {
  return layout({origin,path:'/comunas/',title:'Comunas de Chile, de norte a sur',description:'328 comunas con tarifas BT1 y clima local. Recorre las regiones de Chile para calcular consumo, BTU y paneles solares.',children:`<section class="hub-heading"><h1>Chile, comuna a comuna.</h1><p>328 lugares. Una tarifa, un clima y decisiones distintas.</p>${search()}</section>${directory(data,regionalData(data))}`});
}
export function regionPage(data,slug,origin) {
  const r=regionalData(data).find(r=>r.slug===slug);
  if(!r)return null;
  const name=regionalNames[slug] || r.name;
  const description=snippet(`Tarifa BT1 media en ${name}: ${clp(r.price,2)}/kWh.`, localSnippets.region);
  return layout({origin,path:`/region/${slug}/`,title:`Tarifas BT1 y energía en ${name}`,description,children:`${breadcrumbs([{name:'Inicio',href:'/'},{name:'Comunas',href:'/comunas/'},{name:r.name}])}<section class="hub-heading"><h1>${esc(r.name)}</h1><p>Tarifa media regional: ${clp(r.price,2)}/kWh. Promedio simple, no máximo.</p></section>${directory(data,[r])}`});
}
export function tarifasPage(data,origin) {
  const regions=regionalData(data),distributors=data.sources.tariffs;
  const rows=data.communes.flatMap(c=>c.tariffs.map(t=>({c,t}))).sort((a,b)=>a.t.marginalKwh-b.t.marginalKwh);
  const distributorRows=distributors.map(d=>{
    const items=data.communes.flatMap(c=>c.tariffs.filter(t=>t.distributor===d.distributor));
    const values=items.map(t=>t.marginalKwh),sample=items[0]||{};
    return {d,count:items.length,min:Math.min(...values),max:Math.max(...values),sample};
  }).filter(x=>x.count).sort((a,b)=>a.min-b.min);
  const distributorTable=`<table class="stackable"><caption>BT1/BT1A por distribuidora, vigencia declarada en cada pliego</caption><thead><tr><th>Distribuidora</th><th>Tarifa</th><th>Vigente desde</th><th>Comunas</th><th>Variable mín.–máx.</th></tr></thead><tbody>${distributorRows.map(x=>`<tr><td data-label="Distribuidora">${esc(x.d.name)}</td><td data-label="Tarifa">${esc(x.sample.tariff||x.d.tariff||'BT1')}</td><td data-label="Vigente desde">${esc(formatChileDate(x.sample.validFrom||x.d.validFrom||'01-11-2026'))}</td><td data-label="Comunas">${nf.format(x.count)}</td><td data-label="Variable mín.–máx.">${clp(x.min,2)}–${clp(x.max,2)}/kWh</td></tr>`).join('')}</tbody></table>`;
  const children=`${breadcrumbs([{name:'Inicio',href:'/'},{name:'Tarifas'}])}<section class="hub-heading"><h1>Tarifas eléctricas residenciales por comuna</h1><p>BT1/BT1A con IVA, vigente al 01-11-2026. Compara todas las distribuidoras presentes en cada comuna.</p></section><section class="section"><h2>Distribuidoras y vigencia</h2>${distributorTable}<p>El valor exacto depende de la comuna, red y sistema. En la tabla comunal puedes filtrar por territorio y empresa.</p><h2>Impacto esperado en 2027</h2><p>El Informe Técnico Definitivo del Precio Nudo Promedio indica una baja de 4,4% promedio nacional desde enero de 2027, pero no reemplaza automáticamente cada pliego BT1. Antofagasta, Atacama y Arica y Parinacota tendrían las mayores bajas; Los Ríos, Los Lagos y Magallanes registrarían alzas. <a href="/2027/cuentas-luz/">Revisa la tabla regional completa</a>.</p><h2>Por qué subió la luz entre 2024 y 2026</h2><p>Las tarifas estuvieron congeladas desde 2019 y el descongelamiento se concentró en 2024–2025: la Biblioteca del Congreso estimaba un alza acumulada cercana a 62% para clientes regulados pequeños hacia enero de 2025, con cerca de 23% en julio de 2024 y el resto en enero de 2025. A ello se sumaron cargos de transmisión que subieron más de 50% (5–6% de la cuenta final), la actualización de distribución (cerca de 8%) y el Cargo MPC de $22/kWh creado para pagar la deuda tarifaria. Después vinieron ajustes menores: 7,1% promedio en julio de 2025, alrededor de 2% estimado para enero de 2026 y 2,4% informado desde julio de 2026, en parte porque el semestre anterior incluyó descuentos excepcionales.</p></section><section class="section"><div class="tariff-filters"><label>Región<select name="region-filter"><option value="">Todas las regiones</option>${regions.map(r=>`<option value="${r.slug}">${esc(r.name)}</option>`).join('')}</select></label><label>Distribuidora<select name="distributor-filter"><option value="">Todas las distribuidoras</option>${distributors.map(d=>`<option value="${d.distributor}">${esc(d.name)}</option>`).join('')}</select></label></div><p data-filter-status role="status">${rows.length} tarifas disponibles</p><table class="stackable tariff-index"><caption>Precio variable, cargo fijo y boleta tipo con IVA</caption><thead><tr><th>Comuna</th><th>Región</th><th>Distribuidora</th><th>Variable /kWh</th><th>Cargo fijo</th><th>Boleta 250 kWh</th></tr></thead><tbody>${rows.map(({c,t})=>`<tr data-region="${c.regionSlug}" data-distributor="${t.distributor}"><td data-label="Comuna"><a href="/consumo-electrico/refrigerador/${c.slug}/">${esc(c.name)}</a></td><td data-label="Región">${esc(c.region)}</td><td data-label="Distribuidora">${esc(t.distributorName)}</td><td data-label="Variable /kWh">${clp(t.marginalKwh,2)}</td><td data-label="Cargo fijo">${clp(t.fixedMonthly)}</td><td data-label="Boleta 250 kWh">${clp(t.bill250)}</td></tr>`).join('')}</tbody></table><p>Tu dirección determina la distribuidora. <a href="/fuentes/">Consulta los pliegos originales</a>.</p></section>`;
  return layout({origin,path:'/tarifas/',title:'Tarifas eléctricas residenciales por comuna',description:'Filtra tarifas BT1 de 328 comunas por región y 15 distribuidoras. Precio por kWh, cargo fijo y boleta de 250 kWh.',children,jsonLd:[schema('Dataset',{name:'Tarifas residenciales BT1 por comuna de Chile',description:'Pliegos tarifarios vigentes desde 2026-11-01, con IVA.',temporalCoverage:'2026-11-01',spatialCoverage:'Chile',url:origin+'/tarifas/'})]});
}

export function guiasPage(data,origin) {
  const groups=[['Verano y climatización',p=>p.path.startsWith('/verano/')],['Cuentas, tarifa y subsidio 2027',p=>p.path.startsWith('/2027/')||['/subsidio-electrico/','/tarifas/limite-invierno-consumo-verano/','/electrodependientes-corte-luz/'].includes(p.path)],['Calefacción, aire y combustión',p=>['/calefaccion/','/pda/','/recambio-calefactores/','/lena-pellet/'].includes(p.path)],['Eficiencia en el hogar',p=>['/energia-en-arriendo/','/etiqueta-e2-refrigeradores/'].includes(p.path)]];
  const groupHtml=groups.map(([title,test])=>{const items=EDITORIAL_PAGES.filter(test);return items.length?`<section class="section editorial"><h2>${title}</h2><div class="editorial-links">${items.map(p=>`<article><a href="${p.path}"><h3>${esc(p.title)}</h3></a><p>${esc(p.description)}</p><small>Actualizado ${esc(p.updatedLabel)}</small></article>`).join('')}</div></section>`:''}).join('');
  return layout({origin,path:'/guias/',title:'Guías para entender la energía en casa',description:'Consumo eléctrico, BTU, tarifas, subsidio y netbilling explicados para hogares chilenos.',children:`<section class="editorial-heading"><p class="intro">Lecturas para decidir</p><h1>La cifra es el comienzo.</h1><p>Entiende qué hay detrás de tu consumo, tu clima y tu cuenta de luz.</p></section>${groupHtml}<section class="section editorial"><h2>Guías base</h2>${guideList(data.guides)}</section>`});
}
const guideCrossLinks={
  'btu-frigorias':[['/btu/','Dimensionar el equipo con la calculadora BTU']],
  'consumo-electrico-hogar':[['/guias/leer-boleta-luz/','Obtener el precio variable del kWh de la boleta']],
  'paneles-solares-netbilling':[['/verano/paneles-solares-netbilling/','Aprovechar la generación solar en verano'],['/2027/medidor-bidireccional-netbilling/','Conectar el medidor bidireccional']],
  'ahorro-refrigerador':[['/verano/refrigerador/','Estimar el costo mensual de refrigeración en verano'],['/etiqueta-e2-refrigeradores/','Comparar refrigeradores nuevos con la etiqueta E2.0']],
  'etiqueta-eficiencia':[['/guias/verificar-sello-sec/','Verificar SELLO SEC']],
  'aire-acondicionado-inverter':[['/guias/verificar-sello-sec/','Verificar SELLO SEC'],['/verano/etiqueta-sec-aire-acondicionado/','Interpretar la etiqueta del equipo'],['/verano/instalacion-aire-acondicionado/','Comprobar la cotización de instalación']],
  'cuanto-gasta-aire-acondicionado-chile':[['/verano/aire-acondicionado/','Comparar escenarios de enfriamiento en verano'],['/verano/ventilador-o-aire-acondicionado/','Comparar consumo de ventilador y split']],
  'calefaccion-mas-barata-region':[['/guias/verificar-lena-certificada/','Verificar leña certificada']],
  'calefaccion-electrica':[['/guias/verificar-lena-certificada/','Comparar con leña certificada']],
  'tarifas-equidad-2026':[['/guias/corte-luz-reclamo-sec/','Reclamos por cortes de luz']],
  'como-leer-tu-boleta-de-luz':[['/guias/leer-boleta-luz/','Calcular el precio variable por kWh'],['/2027/como-leer-cambio-tarifa/','Verificar el ajuste de enero de 2027']],
  'leer-boleta-luz':[['/guias/como-leer-tu-boleta-de-luz/','Ubicar los datos básicos de la boleta'],['/tarifas/','Consultar los pliegos por comuna y distribuidora']]
};
export function guidePage(g,origin) {
  const cross=(guideCrossLinks[g.slug]||[]).map(([href,label])=>`<a href="${href}">${label}</a>`).join('');
  const crossHtml=cross?`<h2>Guías relacionadas</h2><div class="dense-links">${cross}</div>`:'';
  const faqHtml=g.faqs?`<h2>Preguntas rápidas</h2><div class="faq">${g.faqs.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`:'';
  const schemas=[schema('Article',{headline:g.title,description:g.excerpt,datePublished:'2026-11-28',dateModified:'2026-11-29',author:{'@id':`${origin}/#organization`},mainEntityOfPage:origin+g.path})];
  if(g.faqs)schemas.push(schema('FAQPage',{mainEntity:g.faqs.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}));
  const outro=editorialOutro(g.path);
  const toc=[...g.toc,{id:'que-hacer',label:'Qué hacer'},...(g.faqs?[{id:'preguntas',label:'Preguntas rápidas'}]:[])];
  const faqWithId=g.faqs?faqHtml.replace('<h2>Preguntas rápidas</h2>','<h2 id="preguntas">Preguntas rápidas</h2>'):'';
  return layout({origin,path:g.path,title:g.title,description:g.excerpt,children:`${breadcrumbs([{name:'Inicio',href:'/'},{name:'Guías',href:'/guias/'},{name:g.title}])}<article>${editorialHero({kicker:'Guía práctica',title:g.title,answer:g.excerpt,updated:'2026-11-29',updatedLabel:'29-11-2026'})}<div class="editorial-layout"><div class="prose">${g.body}${crossHtml}${outro}${faqWithId}<p>Fuentes: <a href="/fuentes/">pliegos BT1 01-11-2026, SEC, CNE y NASA POWER</a>.</p></div><aside class="margin-note"><h2>En esta lectura</h2><nav>${toc.map(t=>`<a href="#${t.id}">${esc(t.label)}</a>`).join('')}</nav></aside></div></article>`,jsonLd:schemas});
}


export function editorialContentPage(p, origin) {
  const sections=p.sections.map(([id,title,html])=>`<section class="section editorial prose" id="${esc(id)}"><h2>${esc(title)}</h2>${linkRows(html)}</section>`).join('');
  const faqHtml=p.faqs?.length?`<section class="section editorial prose" id="preguntas"><h2>Preguntas rápidas</h2><div class="faq">${p.faqs.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></section>`:'';
  const sourceHtml=p.sources?.length?`<section class="section editorial prose" id="fuentes"><h2>Fuentes y verificación</h2><ul class="source-list">${p.sources.map(([name,url])=>`<li><a href="${esc(url)}" rel="noopener" target="_blank">${esc(name)}</a></li>`).join('')}</ul><p>Consulta la fecha de cada fuente antes de aplicar un dato a tu boleta o postulación.</p></section>`:'';
  const toc=[...p.sections.map(([id,label])=>({id,label})),{id:'que-hacer',label:'Qué hacer'},...(p.faqs?.length?[{id:'preguntas',label:'Preguntas rápidas'}]:[]),...(p.sources?.length?[{id:'fuentes',label:'Fuentes'}]:[])];
  const article=schema('Article',{headline:p.title,description:p.description,dateModified:p.updated,author:{'@id':`${origin}/#organization`},mainEntityOfPage:origin+p.path,about:p.governmentService?{'@type':'GovernmentService',name:'Subsidio Eléctrico',areaServed:'Chile'}:undefined});
  if(!p.governmentService)delete article.about;
  const schemas=[article];
  if(p.dataset)schemas.push(schema('Dataset',{name:'Variación regional de cuentas de luz 2027',description:p.description,dateModified:p.updated,creator:{'@id':`${origin}/#organization`},license:origin+'/terminos/',distribution:{'@type':'DataDownload',encodingFormat:'application/json',contentUrl:origin+'/api/variacion-2027.json'},spatialCoverage:'Chile'}));
  if(p.faqs?.length)schemas.push(schema('FAQPage',{mainEntity:p.faqs.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}));
  const children=`${breadcrumbs([{name:'Inicio',href:'/'},{name:p.title}])}<article>${editorialHero({kicker:'Lectura editorial',title:p.title,answer:p.answer,updated:p.updated,updatedLabel:p.updatedLabel})}<div class="editorial-layout"><div>${sections}${editorialOutro(p.path)}${faqHtml}${sourceHtml}</div><aside class="margin-note"><h2>En esta página</h2><nav>${toc.map(t=>`<a href="#${esc(t.id)}">${esc(t.label)}</a>`).join('')}</nav></aside></div></article>`;
  return layout({origin,path:p.path,title:p.title,description:p.description,children,jsonLd:schemas});
}

export function simplePage(kind,origin) {
  const p=PAGES[kind],path={metodologia:'/metodologia/',fuentes:'/fuentes/',privacidad:'/privacidad/',editorial:'/politica-editorial/',contacto:'/contacto/',sobre:'/sobre-nosotros/',terminos:'/terminos/',faq:'/preguntas-frecuentes/'}[kind];
  return layout({origin,path,title:p.title,description:p.description,children:`${breadcrumbs([{name:'Inicio',href:'/'},{name:p.title}])}<section class="editorial-heading"><h1>${esc(p.title)}</h1><p>Actualizado <time datetime="2026-11-28">28-11-2026</time></p></section><section class="section editorial prose">${p.body}<p>Datos tarifarios: 01-11-2026. Clima: NASA POWER 2001–2025.</p></section>`});
}
export function notFoundPage(origin,data) {
  return layout({origin,path:'/404/',title:'Esta comuna no está en el mapa',description:'No encontramos esta página. Busca tu comuna para continuar.',children:`<div class="local-heading"><section><p class="intro">Cursor perdido</p><h1>Esta comuna no está en el mapa</h1><p>La ruta no existe o aún no tenemos datos para ese lugar.</p>${search()}<a href="/">Volver al inicio</a></section>${meridian(data)}</div>`});
}
