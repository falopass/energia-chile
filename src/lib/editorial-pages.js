import { heatingComparison } from './market.js';

export const CONTENT_UPDATED = '2026-11-28';
export const CONTENT_UPDATED_LABEL = '28-11-2026';

export const REGIONAL_VARIATIONS_2027 = [
  { region: 'Arica y Parinacota', slug: 'arica-y-parinacota', change: -9.9 },
  { region: 'Tarapacá', slug: 'tarapaca', change: -7.3 },
  { region: 'Antofagasta', slug: 'antofagasta', change: -11 },
  { region: 'Atacama', slug: 'atacama', change: -10.2 },
  { region: 'Coquimbo', slug: 'coquimbo', change: -8.4 },
  { region: 'Valparaíso', slug: 'valparaiso', change: -8.5 },
  { region: 'Metropolitana de Santiago', slug: 'metropolitana-de-santiago', change: -4 },
  { region: "Libertador General Bernardo O'Higgins", slug: 'libertador-general-bernardo-o-higgins', change: -2.7 },
  { region: 'Maule', slug: 'maule', change: -3.5 },
  { region: 'Ñuble', slug: 'nuble', change: -4.6 },
  { region: 'Biobío', slug: 'biobio', change: -4 },
  { region: 'La Araucanía', slug: 'la-araucania', change: -4.4 },
  { region: 'Los Ríos', slug: 'los-rios', change: 6 },
  { region: 'Los Lagos', slug: 'los-lagos', change: 4.7 },
  { region: 'Aysén del General Carlos Ibáñez del Campo', slug: 'aysen-del-general-carlos-ibanez-del-campo', change: -3.1 },
  { region: 'Magallanes y de la Antártica Chilena', slug: 'magallanes-y-de-la-antartica-chilena', change: 2.4 }
];

const SOURCE = {
  itd: ['CNE, Informe Técnico Definitivo PNP enero 2027', 'https://www.cne.cl/wp-content/uploads/2026/11/150_ITD-Precio-Nudo-Promedio-enero-2027-1.pdf'],
  resolucion650: ['CNE, Resolución Exenta 650/2026', 'https://www.cne.cl/wp-content/uploads/2026/11/Resolucion-Exenta-650-2026.pdf'],
  baja2027: ['Ministerio de Energía, baja de cuentas para 13 regiones, 17-11-2026', 'https://energia.gob.cl/noticias/nacional/ministra-rincon-confirma-baja-en-las-cuentas-de-electricidad-para-13-regiones-del-pais'],
  subsidioConvocatoria: ['Ministerio de Energía, sexta convocatoria del Subsidio Eléctrico, 23-11-2026', 'https://energia.gob.cl/noticias/la-araucania/prepara-tus-datos-el-subsidio-electrico-abre-el-7-de-diciembre'],
  subsidioQuinto: ['Ministerio de Energía, resultados del quinto proceso, 11-08-2026', 'https://energia.gob.cl/noticias/nacional/quinto-proceso-de-entrega-del-subsidio-electrico-llega-cifra-mas-alta-de-beneficiarios-desde-su-creacion'],
  ley21833: ['Ley 21.833, protección tarifaria y subsidio durante 2027', 'https://www.leychile.cl/leychile/navegar?idNorma=1226550'],
  portalSubsidio: ['Portal oficial Subsidio Eléctrico', 'https://www.subsidioelectrico.cl/'],
  recambioNoticia: ['MMA, recambio de calefactores en seis regiones, 19-11-2026', 'https://mma.gob.cl/ministra-toledo-sobre-las-postulaciones-que-el-programa-recambio-de-calefactores-mantiene-abiertas-en-seis-regiones-del-pais-esta-es-una-gran-oportunidad-para-las-familias/'],
  recambioPortal: ['Portal oficial Recambio de Calefactores', 'https://calefactores.mma.gob.cl/'],
  aireChile: ['MMA, Aire Chile y episodios críticos', 'https://airechile.mma.gob.cl/'],
  leyLena: ['Ley 21.499 sobre biocombustibles sólidos', 'https://www.bcn.cl/leychile/navegar?idNorma=1183783'],
  estadoLena: ['Cámara de Diputadas y Diputados, estado del reglamento de la Ley de Leña, 12-06-2026', 'https://www.camara.cl/verDoc.aspx?prmID=174759&prmNUMERO=900&prmRTE=0&prmTIPO=OFICIOFISCALIZACIONRESPUESTA'],
  registroLena: ['MMA, Registro Leña y reporte mensual', 'https://registrolena.mma.gob.cl/reporte_mensual'],
  indicesCalefaccion: ['Ministerio de Energía, índices de precios de calefacción', 'https://indicesdeprecios.energia.gob.cl/calefaccion.html'],
  etiquetaAire: ['SEC, Protocolo PE 1/26/2:2020 de acondicionadores de aire', 'https://www.sec.cl/sitio-web/wp-content/uploads/2020/04/PE-1-26-2-EE-Acondicionadores-de-Aire_Eficiencia_2020.pdf'],
  etiquetaRefrigerador: ['SEC, Protocolo PE 1/17/2:2022 de refrigeradores', 'https://wlhttp.sec.cl/PublicacionProductos/adjunto?ac=verDocProt&id=429'],
  secCertificacion: ['SEC, sistema de certificación de productos', 'https://www.sec.cl/sistema-de-certificacion-de-productos-sec/'],
  ley20571: ['Ley 20.571, generadoras residenciales e inyecciones', 'https://www.bcn.cl/leychile/navegar?idNorma=1038211'],
  ds71: ['Ministerio de Energía, Decreto Supremo 71 de generación distribuida', 'https://generaciondistribuida.minenergia.cl/documentos/decreto-supremo-ndeg71'],
  buenUsoAc: ['Ministerio de Energía, Buen uso del aire acondicionado', 'https://energia.gob.cl/sites/default/files/buen_uso_de_ac_1.pdf'],
  fiscalizacionClima: ['Ministerio de Energía/SEC, fiscalización de climatización y SELLO SEC, 21-01-2026', 'https://energia.gob.cl/noticias/los-rios/sec-y-seremi-de-energia-de-los-rios-refuerzan-fiscalizacion-de-equipos-de-climatizacion-con-foco-en-seguridad-y-prevencion'],
  consejosVerano: ['Ministerio de Energía, consejos para ahorrar energía en verano', 'https://energia.gob.cl/noticias/los-rios/entregan-consejos-para-ahorrar-energia-este-verano'],
  consejos23: ['Ministerio de Energía, 23 consejos para usar bien la energía', 'https://energia.gob.cl/noticias/nacional/23-simples-consejos-para-usar-bien-la-energia'],
  minsalCalor: ['Minsal, qué hacer en caso de calor extremo', 'https://degreyd.minsal.cl/que-hacer-en-caso-de-calor-extremo/'],
  saludRespondeCalor: ['Salud Responde/Minsal, altas temperaturas', 'https://saludresponde.minsal.cl/altas-temperaturas/'],
  cneOpcionesTarifas: ['CNE, opciones tarifarias a usuarios finales', 'https://www.cne.cl/tarificacion/electrica/valor-agregado-de-distribucion/opciones-tarifarias-a-usuarios-finales/'],
  normasBT1: ['CNE, Normas Generales de tarifas BT1 residenciales', 'https://www.cne.cl/wp-content/uploads/2025/08/Decreto-5T-2024-Toma-de-razon.pdf'],
  termoSec: ['SEC, Resolución 15.657 sobre certificación de termos eléctricos', 'https://www.sec.cl/transparencia/docs2016/Resolucion_15657_2016.pdf'],
  bcnLimiteInvierno: ['BCN, recargo por horario punta y límite de invierno', 'https://obtienearchivo.bcn.cl/obtienearchivo?id=repositorio%2F10221%2F28832%2F1%2FBCN___Recargo_por_horario_punta_y_li__mite_de_invierno.pdf'],
  secElectrodependientes: ['SEC, pacientes electrodependientes', 'https://www.sec.cl/pacientes-electrodependientes/'],
  secElectrodependientes2026: ['SEC y Ministerio de Energía, llamado a inscribir y actualizar el registro, 13-07-2026', 'https://www.sec.cl/ministerio-de-energia-y-sec-realizan-llamado-a-inscribirse-y-actualizar-el-registro-de-pacientes-electrodependientes/'],
  estudioHogares: ['Ministerio de Energía, estudio de consumos energéticos en hogares', 'https://energia.gob.cl/noticias/nacional/estudio-revela-que-el-73-del-consumo-energetico-de-los-hogares-se-destina-calefaccionclimatizacion-y-agua-caliente'],
  miCasaEficiente: ['Ministerio de Energía, guía Mi Casa Eficiente', 'https://energia.gob.cl/sites/default/files/guia-energia-15julio2022_baja.pdf']
};

const pct = value => `${value > 0 ? '+' : ''}${String(value).replace('.', ',')}%`;
const table = (caption, head, rows) => `<table class="stackable"><caption>${caption}</caption><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map((cell, i) => `<td data-label="${head[i]}">${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const page = config => ({ updated: CONTENT_UPDATED, updatedLabel: CONTENT_UPDATED_LABEL, ...config });

const regionalTable = table('Variación promedio de cuentas residenciales por región, primer semestre 2027', ['Región', 'Variación', 'Lectura'], REGIONAL_VARIATIONS_2027.map(r => [
  `<a href="/region/${r.slug}/">${r.region}</a>`, pct(r.change), r.change < 0 ? 'Baja promedio informada' : 'Alza promedio informada'
]));

export const cuentasLuz2027Page = page({
  updated: '2026-11-29', updatedLabel: '29-11-2026',
  path: '/2027/cuentas-luz/',
  title: 'Cuentas de luz 2027: cuánto bajan o suben en tu región',
  description: 'Variación regional confirmada para las cuentas residenciales a partir de enero de 2027, con tabla por región, causas y límites del cálculo.',
  answer: 'Según el Informe Técnico Definitivo del Precio Nudo Promedio publicado en noviembre de 2026, la cuenta residencial promedio bajaría 4,4% a nivel nacional desde enero de 2027. La rebaja llega a 13 regiones; Los Ríos, Los Lagos y Magallanes registrarían alzas. El efecto final depende de tu distribuidora y consumo.',
  sections: [
    ['tabla', 'La tabla regional completa', `<p>El promedio nacional es una referencia, no una rebaja automática e idéntica en cada boleta. El porcentaje regional proviene del Precio Nudo Promedio y la aplicación final depende de los pliegos de cada distribuidora.</p>${regionalTable}<p>Las alzas de Los Ríos y Los Lagos se explican por congestión de transmisión asociada al retraso de obras, en particular Cautín-Ciruelos. Magallanes usa sistemas medianos y variables distintas al Sistema Eléctrico Nacional.</p>`],
    ['por-que-baja', 'Por qué baja el promedio nacional', '<p>El Ministerio de Energía atribuye la baja al término de contratos de suministro suscritos en 2008 y 2010, con precios cercanos a US$100/MWh, y su reemplazo por contratos adjudicados en 2022, 2023 y 2025 con promedio cercano a US$67/MWh. También incide un saldo a favor por tipo de cambio.</p><p>La cifra definitiva de -4,4% corrige levemente el -4,3% del informe preliminar. Revisa la tabla anterior antes de generalizar: en tres regiones la cuenta sube.</p>'],
    ['boleta', 'Qué hacer con esta cifra', '<p>No multipliques tu boleta total por el porcentaje regional como si fuera un descuento final. Primero identifica consumo en kWh, distribuidora y tarifa. Después compara el pliego vigente cuando se publique para enero de 2027.</p><p>Si tu hogar puede postular al Subsidio Eléctrico, prepara Registro Social de Hogares, ClaveÚnica y número de cliente antes del 7 de diciembre.</p><p><a href="/tarifas/">Ver tarifas BT1 vigentes</a><a href="/subsidio-electrico/">Revisar Subsidio Eléctrico</a><a href="/guias/como-leer-tu-boleta-de-luz/">Aprender a leer la boleta</a><a href="/2027/como-leer-cambio-tarifa/">Cómo leer el cambio de enero</a></p>']
  ],
  faqs: [
    ['¿Cuánto bajará la cuenta de la luz en 2027?', 'El promedio nacional bajaría 4,4% desde enero de 2027. La rebaja alcanza 13 regiones y las mayores bajas informadas son Antofagasta 11%, Atacama 10,2% y Arica y Parinacota 9,9%.'],
    ['¿En qué regiones subirá la cuenta?', 'Los Ríos subiría 6%, Los Lagos 4,7% y Magallanes 2,4% en promedio, de acuerdo con la información difundida junto al informe definitivo.'],
    ['¿La rebaja se aplica igual a todas las distribuidoras?', 'No. El Precio Nudo Promedio es un insumo de la tarifa, pero el cargo final depende del pliego de cada distribuidora, del consumo y de otros cargos de la boleta.']
  ],
  sources: [SOURCE.itd, SOURCE.resolucion650, SOURCE.baja2027],
  dataset: true
});

export const subsidioElectricoPage = page({
  updated: '2026-11-29', updatedLabel: '29-11-2026',
  path: '/subsidio-electrico/',
  title: 'Subsidio Eléctrico 2027: requisitos, montos y cómo postular',
  description: 'Sexta convocatoria del Subsidio Eléctrico desde el 07-12-2026: requisitos, canales, montos de referencia y pasos para postular.',
  answer: 'La sexta convocatoria fue programada para abrir el 7 de diciembre de 2026 y financia descuentos en la boleta durante el primer semestre de 2027. Antes de postular, confirma el estado vigente en subsidioelectrico.cl, ChileAtiende o la Ventanilla Única Social. No es dinero en efectivo: se refleja como rebaja en seis cuotas.',
  steps: [
    'Revisa que tu hogar esté en el tramo 0-40% del Registro Social de Hogares o que una persona electrodependiente esté inscrita en el registro oficial.',
    'Ten a mano ClaveÚnica, número de cliente y la cuenta de electricidad al día o con convenio de pago vigente.',
    'Postula desde el 7 de diciembre de 2026 en subsidioelectrico.cl, ChileAtiende o la Ventanilla Única Social.',
    'Revisa la boleta del primer semestre de 2027: el beneficio aparece como descuento y no como transferencia de dinero.'
  ],
  sections: [
    ['convocatoria', 'Sexta convocatoria', '<p>La apertura confirmada es el <strong>7 de diciembre de 2026</strong>. Cubre descuentos durante el primer semestre de 2027. La Ley 21.833 extendió el subsidio durante todo 2027 y fortaleció la protección de clientes electrodependientes.</p><p>La postulación anterior alcanzó 1.926.830 hogares beneficiados, con 232.993 nuevos hogares. Esa cifra corresponde al quinto proceso y no garantiza cupo ni adjudicación automática en la nueva convocatoria.</p>'],
    ['requisitos', 'Requisitos principales', '<ul><li>Ser mayor de 18 años y cliente residencial, propietario o arrendatario.</li><li>Estar al día con la cuenta o tener un convenio de pago.</li><li>Integrar un hogar dentro del 40% más vulnerable del Registro Social de Hogares o contar con una persona electrodependiente inscrita en el registro oficial.</li><li>Usar el mismo número de cliente de la cuenta donde se aplicará el descuento.</li></ul><p>En convocatorias anteriores se priorizó hogares con personas sujetas de cuidado, niños, niñas y adolescentes, cuidadores y personas mayores.</p>'],
    ['montos', 'Montos conocidos y límite de la cifra', table('Montos del quinto proceso, segundo semestre 2026; sirven como referencia hasta que se publiquen montos 2027', ['Integrantes', 'Semestral', 'Mensual'], [['1', '$17.346', '$2.891'], ['2 a 3', '$22.548', '$3.758'], ['4 o más', '$31.224', '$5.204']]) + '<p><strong>Los montos 2027 aún no están confirmados en la fuente oficial consultada.</strong> No uses los valores de 2026 como promesa para 2027; esta página se actualizará cuando el Ministerio publique la nueva tabla.</p>'],
    ['cuanto-vale', 'Cuánto representa en kWh', '<p>El descuento mensual compra distinta energía según tu comuna. Por ejemplo, $3.758 equivalen a unos 14 kWh al mes con la tarifa media nacional de $268,22/kWh, pero a 27 kWh si tu precio variable es $137/kWh y solo 12 kWh si es $303/kWh. Por eso conviene revisar la tarifa local antes de estimar el beneficio.</p><p><a href="/tarifas/">Comparar tarifas por comuna</a><a href="/guias/como-leer-tu-boleta-de-luz/">Encontrar el número de cliente y la tarifa en la boleta</a></p>']
  ],
  faqs: [
    ['¿Cuándo se postula al Subsidio Eléctrico 2027?', 'La sexta convocatoria fue programada para abrir el 7 de diciembre de 2026. Los descuentos se aplican durante el primer semestre de 2027 en seis cuotas; confirma en el portal oficial si la postulación sigue abierta.'],
    ['¿Quién puede recibir el Subsidio Eléctrico?', 'Personas mayores de 18 años, clientes residenciales al día o con convenio, cuyo hogar esté en el 40% más vulnerable del Registro Social de Hogares o incluya una persona electrodependiente inscrita.'],
    ['¿El subsidio es un pago en efectivo?', 'No. Es un descuento aplicado directamente a la cuenta de electricidad. No se deposita dinero ni se puede transferir a otra cuenta.']
  ],
  sources: [SOURCE.subsidioConvocatoria, SOURCE.subsidioQuinto, SOURCE.ley21833, SOURCE.portalSubsidio],
  governmentService: true
});

export const calefaccionPage = page({
  path: '/calefaccion/',
  title: 'Qué calefacción conviene en tu comuna',
  description: 'Comparación de leña, pellet, parafina, gas licuado, resistencia eléctrica y bomba de calor por costo de calor útil y restricciones locales.',
  answer: 'Depende de la comuna, la vivienda y el combustible. Como referencia Ministerio de Energía 2025, leña y pellet suelen ser más baratos por kWh útil en zonas centro-sur, mientras una bomba de calor inverter puede costar varias veces menos que una estufa eléctrica de resistencia para el mismo calor.',
  sections: [
    ['comparacion', 'Costo de calor útil', `<p>La unidad comparable no es el saco, el litro ni el cilindro: es el costo por kWh de calor que efectivamente queda en la vivienda.</p>${table('Comparación con precios y supuestos de noviembre de 2026; febrero de 2025 en el índice ministerial cuando se indica', ['Sistema', 'Unidad', 'Precio usado', 'Calor útil', '$/kWh útil'], heatingComparison.map(h => [h.name, h.unit, h.price, h.energy, h.usefulHigh?`$${String(h.useful).replace('.', ',')}–$${String(h.usefulHigh).replace('.', ',')}`:`$${String(h.useful).replace('.', ',')}`]))}<p>El índice del Ministerio de Energía de febrero de 2025 informó rangos de 31-46 $/kWh para leña, 50-52 para pellet, 112-122 para parafina, 120-151 para gas y 190-235 para electricidad. Son valores de referencia temporal, no precios vigentes universales.</p>`],
    ['restricciones', 'Antes de elegir leña', '<p>En ciudades con Plan de Descontaminación Atmosférica la decisión no es solo económica. Durante alertas, preemergencias y emergencias puede prohibirse el uso de calefactores, la emisión de humos visibles o el funcionamiento de artefactos según zona y tipo de equipo.</p><p><a href="/pda/">Revisar restricciones PDA por ciudad</a><a href="/recambio-calefactores/">Ver recambio de calefactores</a><a href="/lena-pellet/">Qué exige la Ley de Leña</a></p>'],
    ['electrica', 'Bomba de calor o resistencia', '<p>Una estufa de resistencia convierte 1 kWh eléctrico en cerca de 1 kWh térmico. Una bomba de calor puede entregar 2,5 a 4 kWh térmicos por kWh consumido en condiciones favorables, aunque el rendimiento baja con frío extremo, mala instalación o sobredimensionamiento.</p><p><a href="/btu/">Calcular BTU en mi comuna</a><a href="/guias/calefaccion-mas-barata-region/">Leer la guía completa por región</a></p>']
  ],
  faqs: [
    ['¿Qué calefacción es más barata en Chile?', 'En zonas centro-sur con leña certificada barata suele ganar la leña por kWh útil. Donde hay restricciones o no hay espacio, pellet y bomba de calor compiten según tarifa eléctrica y rendimiento real.'],
    ['¿Es mejor bomba de calor o estufa eléctrica?', 'Para uso prolongado, la bomba de calor suele costar menos porque mueve calor en vez de generarlo por resistencia. La estufa eléctrica es simple, pero cada kWh eléctrico entrega solo cerca de 1 kWh térmico.']
  ],
  sources: [SOURCE.indicesCalefaccion, SOURCE.registroLena, SOURCE.aireChile]
});

const pdaCities = [
  {
    slug: 'temuco-padre-las-casas', name: 'Temuco y Padre Las Casas', region: 'La Araucanía', decree: 'DS 08/2023', period: '1 de abril al 15 de septiembre', population: '358.541 personas',
    url: 'https://ppda.mma.gob.cl/araucania/pda-para-las-comunas-de-temuco-y-padre-las-casas/',
    zone: 'Temuco y Padre Las Casas mantienen zonas territoriales ampliadas desde 2025; el informe final 2026 registra 20 alertas y 13 preemergencias declaradas.',
    restrictions: 'Las medidas se activan por Alerta, Preemergencia o Emergencia y pueden restringir humos visibles, artefactos a leña y fuentes industriales según la zona declarada.',
    recambio: 'La línea de aire acondicionado inverter de 18.000 BTU sin copago para Temuco y Padre Las Casas cerró el 19-11-2026. No queda abierta al 27-11-2026; revisa nuevos llamados.',
    links: [['BTU en Temuco', '/btu/temuco/'], ['BTU en Padre Las Casas', '/btu/padre-las-casas/']]
  },
  {
    slug: 'osorno', name: 'Osorno', region: 'Los Lagos', decree: 'DS 47/2015, publicado en 2016', period: 'temporada GEC 2026 según plan operacional', population: '161.460 personas',
    url: 'https://ppda.mma.gob.cl/los-lagos/pda-para-la-comuna-de-osorno/',
    zone: 'La resolución 01684/2026 define polígonos territoriales de gestión; las medidas se aplican según polígono y nivel de episodio.',
    restrictions: 'El plan operacional contempla prohibición de quemas, control de humos visibles y restricciones de artefactos a leña en viviendas según alerta, preemergencia y emergencia.',
    recambio: 'La convocatoria 2026 ofreció 402 equipos a pellet con copago de $130.000 y cierre publicado el 09-12-2026; después de esa fecha confirma un nuevo ciclo.',
    links: [['BTU en Osorno', '/btu/osorno/'], ['Recambio en Osorno', '/recambio-calefactores/osorno/']]
  },
  {
    slug: 'valdivia', name: 'Valdivia', region: 'Los Ríos', decree: 'DS 25/2016', period: '1 de abril al 30 de septiembre', population: 'zona saturada comunal',
    url: 'https://ppda.mma.gob.cl/los-rios/pda-para-la-comuna-valdivia/',
    zone: 'La zona saturada se subdivide en zonas territoriales; la resolución anual define qué medidas aplican en cada una.',
    restrictions: 'Durante episodios críticos se aplican medidas de prevención y mitigación sobre combustión residencial, humos visibles y fuentes reguladas, según la zona territorial.',
    recambio: 'No hay un llamado de Valdivia abierto en la revisión del 27-11-2026. El portal nacional mantiene el histórico y futuros llamados.',
    links: [['BTU en Valdivia', '/btu/valdivia/']]
  },
  {
    slug: 'los-angeles', name: 'Los Ángeles', region: 'Biobío', decree: 'DS 04/2017', period: '1 de abril al 30 de septiembre', population: 'zona urbana de Los Ángeles',
    url: 'https://ppda.mma.gob.cl/biobio/plan-para-la-comuna-de-los-angeles/',
    zone: 'La resolución 1172/2026 determina la zona territorial de gestión dentro del área urbana de la comuna.',
    restrictions: 'Las medidas de episodio incluyen control de humos visibles y restricciones a calefacción y fuentes según alerta, preemergencia o emergencia.',
    recambio: 'No hay un llamado abierto específico de Los Ángeles al 27-11-2026. En Biobío el llamado de aire acondicionado cubrió otras comunas y cerró el 23-11-2026.',
    links: [['BTU en Los Ángeles', '/btu/los-angeles/']]
  },
  {
    slug: 'talca-maule', name: 'Talca y Maule', region: 'Maule', decree: 'DS 49/2016', period: '1 de abril al 30 de septiembre', population: 'radio urbano de Talca y radio urbano norte de Maule',
    url: 'https://ppda.mma.gob.cl/maule/pda-para-las-comunas-de-talca-y-maule/',
    zone: 'El polígono de gestión cubre el radio urbano de Talca y el radio urbano norte de Maule, incluido Culenar Chacarillas.',
    restrictions: 'Los episodios contemplan restricciones a humos visibles desde viviendas y al funcionamiento de calderas y hornos a leña o carbón en el polígono.',
    recambio: 'El llamado regional de aire acondicionado 2026 para Curicó, Teno, Rauco, Romeral, Sagrada Familia y Molina tenía copago de $110.000 y cierre el 23-11-2026. No aplica como abierto para Talca al 27-11-2026.',
    links: [['BTU en Talca', '/btu/talca/'], ['BTU en Maule', '/btu/maule/']]
  },
  {
    slug: 'chillan', name: 'Chillán y Chillán Viejo', region: 'Ñuble', decree: 'DS 48/2015', period: '1 de abril al 30 de septiembre', population: 'intercomuna Chillán y Chillán Viejo',
    url: 'https://ppda.mma.gob.cl/nuble/ppda-para-las-comunas-chillan-y-chillan-viejo/',
    zone: 'El plan operacional 2026 fue aprobado por Resolución Exenta 1120/2026 para ambas comunas.',
    restrictions: 'El período GEC activa medidas de prevención y mitigación por MP10 y MP2,5 según el episodio declarado, dentro de la zona saturada.',
    recambio: 'La convocatoria 2026 ofreció 290 equipos a pellet con copago de $120.000 y cierre publicado el 15-12-2026; después de esa fecha confirma un nuevo ciclo.',
    links: [['BTU en Chillán', '/btu/chillan/'], ['BTU en Chillán Viejo', '/btu/chillan-viejo/'], ['Recambio en Ñuble', '/recambio-calefactores/nuble/']]
  },
  {
    slug: 'valle-central-ohiggins', name: 'Valle Central de O’Higgins', region: 'O’Higgins', decree: 'DS 01/2021', period: '1 de mayo al 31 de agosto en 2026', population: '705.576 personas',
    url: 'https://ppda.mma.gob.cl/ohiggins/pda-para-el-valle-central-de-la-region-de-ohiggins/',
    zone: 'La zona saturada se divide en Zona A y Zona B; la operación 2026 cubre el valle central conforme al DS 1/2021.',
    restrictions: 'Desde el 29-03-2025 rigen prohibiciones permanentes: en Zona A no se pueden usar calefactores o cocinas a leña, carbón o derivados; en áreas urbanas de Zona B quedaron prohibidas salamandras, hechizos y cocinas a leña. En episodios se suman restricciones transitorias.',
    recambio: 'No hay un llamado abierto del valle central de O’Higgins en la revisión del 27-11-2026. El programa regional se canaliza por el portal nacional cuando abre.',
    links: [['BTU en Rancagua', '/btu/rancagua/'], ['BTU en San Fernando', '/btu/san-fernando/']]
  }
];

const pdaPage = p => page({
  path: `/pda/${p.slug}/`,
  title: `Calefacción y restricciones en ${p.name}: qué dice el PDA`,
  description: `Plan de Descontaminación Atmosférica de ${p.name}: período de episodios críticos, restricciones de leña, recambio de calefactores y fuentes oficiales.`,
  answer: `En ${p.name} las restricciones dependen del Plan de Descontaminación Atmosférica y del episodio declarado por la autoridad. Antes de usar leña en invierno revisa el pronóstico diario, tu zona territorial y el nivel de Alerta, Preemergencia o Emergencia.`,
  sections: [
    ['plan', 'Plan vigente y territorio', `<p>El plan aplicable es el <strong>${p.decree}</strong> del Ministerio del Medio Ambiente. Beneficia o cubre a ${p.population}. El período de gestión informado es <strong>${p.period}</strong>.</p><p>${p.zone}</p>`],
    ['episodios', 'Qué se restringe durante un episodio', `<p>${p.restrictions}</p><p>La declaración la emite la autoridad con base en el pronóstico. No depende solo de cómo se vea el aire: revisa Aire Chile o los canales regionales del MMA antes de encender un artefacto regulado.</p>`],
    ['recambio', 'Recambio de calefactores', `<p>${p.recambio}</p><p>El recambio exige entregar el artefacto antiguo para destrucción, cumplir las bases del llamado y aceptar evaluación técnica de la vivienda.</p>`],
    ['decision', 'Qué conviene hacer ahora', `<ul><li>Verifica tu zona y el episodio del día antes de usar leña.</li><li>Prefiere combustible certificado y artefactos eficientes cuando estén permitidos.</li><li>Compara el costo de bomba de calor, pellet y electricidad antes del próximo invierno.</li></ul><p>${p.links.map(([label, href]) => `<a href="${href}">${label}</a>`).join('')}<a href="/calefaccion/">Comparar calefacción</a></p>`]
  ],
  faqs: [
    [`¿Puedo usar leña en ${p.name}?`, `Depende de tu zona territorial y del episodio declarado. En Alerta, Preemergencia o Emergencia pueden aplicar prohibiciones o restricciones específicas; revisa el pronóstico oficial antes de encender el calefactor.`],
    [`¿Hay recambio de calefactores en ${p.name}?`, `El estado del llamado en ${p.name} se detalla en la sección de recambio de esta página. En general, el programa exige entregar el artefacto antiguo para destrucción, cumplir las bases y aceptar evaluación técnica de la vivienda.`]
  ],
  sources: [[`PPDA oficial de ${p.name}`, p.url], SOURCE.aireChile, SOURCE.recambioPortal]
});

export const pdaPages = pdaCities.map(pdaPage);

export const pdaHubPage = page({
  updated: '2026-11-29', updatedLabel: '29-11-2026',
  path: '/pda/',
  title: 'Planes de Descontaminación Atmosférica por ciudad',
  description: 'Restricciones de leña, episodios críticos, recambio de calefactores y enlaces oficiales para ciudades con PDA en centro y sur de Chile.',
  answer: 'Las restricciones para usar calefactores a leña dependen del Plan de Descontaminación Atmosférica, la zona territorial y el episodio declarado cada día. En varias ciudades del centro-sur pueden prohibirse humos visibles, más de un artefacto o todo uso de leña durante alerta, preemergencia o emergencia.',
  sections: [
    ['ciudades', 'Ciudades y planes revisados', table('PDA priorizados y estado de recambio al 27-11-2026', ['Ciudad', 'Plan', 'Período GEC', 'Recambio'], pdaCities.map(p => [`<a href="/pda/${p.slug}/">${p.name}</a>`, p.decree, p.period, p.recambio.includes('cierre publicado') ? 'Cierre en diciembre 2026' : 'Sin llamado abierto']))],
    ['como-leer', 'Cómo leer una alerta', '<p>La autoridad publica el pronóstico y declara Alerta, Preemergencia o Emergencia. Cada nivel activa medidas distintas para viviendas, calderas, industrias y quemas. La misma comuna puede tener zonas con obligaciones diferentes.</p><p>Si tu ciudad no aparece aquí, revisa igualmente la plataforma oficial de planes y episodios del MMA. Esta página prioriza los planes señalados en la investigación, no reemplaza la normativa.</p>'],
    ['invierno', 'Prepararse antes del invierno', '<p>Comprar leña seca certificada, mantener el ducto, mejorar sellos y evaluar una bomba de calor puede reducir consumo y exposición a multas. En comunas con prohibiciones permanentes, como parte del Valle Central de O’Higgins, cambiar de tecnología no es solo una mejora de eficiencia.</p><p><a href="/calefaccion/">Comparar calefacción</a><a href="/recambio-calefactores/">Ver recambios</a><a href="/lena-pellet/">Ley de leña y pellet</a></p>']
  ],
  faqs: [
    ['¿Dónde hay restricciones para usar calefactores a leña?', 'Depende del PDA y del episodio. Temuco, Padre Las Casas, Osorno, Valdivia, Los Ángeles, Talca, Maule, Chillán, Chillán Viejo y el Valle Central de O’Higgins tienen planes o zonas con medidas relevantes.'],
    ['¿La restricción dura todo el año?', 'No siempre. Algunas medidas son permanentes y otras se activan solo en el período de gestión de episodios críticos o cuando se declara alerta, preemergencia o emergencia.']
  ],
  sources: [SOURCE.aireChile, SOURCE.recambioPortal]
});

export const lenaPelletPage = page({
  path: '/lena-pellet/',
  title: 'Ley de leña 21.499: qué cambia al comprar leña o pellet',
  description: 'Qué exige la Ley 21.499 de biocombustibles sólidos, qué estaba pendiente del reglamento en 2026 y cómo comprar leña o pellet con mejor información.',
  answer: 'La Ley 21.499 exige que leña, pellet, briquetas y otros biocombustibles comercializados cumplan especificaciones mínimas de calidad y procedan de centros certificados o comercializadores inscritos. El reglamento seguía en revisión durante 2026, así que su implementación efectiva debe verificarse antes de afirmar exigencias vigentes.',
  sections: [
    ['ley', 'Qué regula la ley', '<p>La norma ordena al Ministerio de Energía mantener especificaciones de calidad para biocombustibles sólidos y a la SEC fiscalizar productos regulados. Comprende leña, astillas, pellet, briquetas y otros combustibles derivados de biomasa.</p><p>Para leña, la humedad de referencia usada por la norma chilena NCh2907 es 25% base seca. Un saco húmedo rinde menos, contamina más y puede dañar el ducto.</p>'],
    ['estado', 'Estado del reglamento al 27-11-2026', '<p>El reglamento fue reingresado a la Contraloría el 07-04-2026 y retirado el 19-05-2026 para adecuaciones, según respuesta oficial del 12-06-2026. Por eso no corresponde afirmar que todos los componentes sancionatorios ya operan como si el reglamento estuviera finalizado.</p>'],
    ['compra', 'Qué exigir al comprar', '<ul><li>Precio por unidad clara: metro cúbico, saco, kilo o bolsa.</li><li>Especie, humedad declarada, fecha de secado y procedencia.</li><li>Comprobante y datos del comercializador.</li><li>En pellet, composición, poder calórico declarado y bolsa cerrada sin exceso de aserrín.</li></ul><p><a href="/calefaccion/">Comparar costo de calor útil</a><a href="/pda/">Revisar restricciones PDA</a></p>']
  ],
  faqs: [
    ['¿Qué dice la Ley de la Leña?', 'Exige calidad mínima y trazabilidad para biocombustibles sólidos comercializados en Chile. Su implementación reglamentaria seguía en adecuación durante 2026, por lo que conviene verificar el estado vigente antes de exigir una obligación específica.'],
    ['¿Qué humedad debe tener la leña?', 'La referencia técnica chilena es 25% base seca. Menos humedad suele mejorar rendimiento, pero debe verificarse con medidor o información del proveedor.']
  ],
  sources: [SOURCE.leyLena, SOURCE.estadoLena, SOURCE.registroLena, SOURCE.secCertificacion]
});

const recambioBase = [
  ['Ser mayor de 18 años y residir en la comuna o polígono del llamado.', 'Requisito general'],
  ['Ser propietario de un artefacto a leña instalado en la vivienda, aunque no esté funcionando.', 'Requisito general'],
  ['Mantener el equipo antiguo instalado durante el proceso y entregarlo con ductos para destrucción.', 'Requisito general'],
  ['No haber recibido antes el beneficio ni tener un beneficiario dentro del grupo familiar.', 'Requisito general'],
  ['Aceptar evaluación técnica de la vivienda; en departamentos solo aplica la línea de aire acondicionado cuando esté disponible.', 'Requisito general']
];

export const recambioHubPage = page({
  updated: '2026-11-29', updatedLabel: '29-11-2026',
  path: '/recambio-calefactores/',
  title: 'Recambio de calefactores 2026-2027: comunas, copagos y fechas',
  description: 'Convocatorias 2026-2027 del programa Recambio de Calefactores: pellet en Ñuble y Osorno, requisitos, copagos, equipos y fechas de cierre.',
  answer: 'La verificación del 28-11-2026 registró 1.590 equipos en seis regiones. Los llamados a pellet de Chillán y Chillán Viejo y Osorno tenían cierres publicados el 15 y el 9 de diciembre de 2026, con copagos de $120.000 y $130.000; después de esas fechas no deben tratarse como abiertos sin confirmar un nuevo ciclo. Los llamados de aire acondicionado de noviembre ya cerraron.',
  sections: [
    ['abiertos', 'Cierres publicados en diciembre de 2026', table('Convocatorias verificadas en el portal del MMA; el cierre publicado manda sobre este resumen', ['Zona', 'Equipo', 'Cupos', 'Copago', 'Cierre'], [['<a href="/recambio-calefactores/nuble/">Chillán y Chillán Viejo</a>', 'Pellet Bosca Mila 6,1 kW, eficiencia sobre 85%', '290', '$120.000', '15-12-2026'], ['<a href="/recambio-calefactores/osorno/">Osorno</a>', 'Pellet 6,1 kW, eficiencia sobre 85%', '402', '$130.000', '09-12-2026']])],
    ['cerrados', 'Líneas de aire acondicionado que ya cerraron', '<p>El programa informó 898 aires acondicionados inverter de 18.000 BTU en cuatro regiones: 41 sin copago en Temuco y Padre Las Casas, 330 con copago de $110.000 en comunas de Biobío, 504 con copago de $110.000 en comunas del Maule y 23 con copago de $20.000 en Concón, Quintero y Puchuncaví. Las fechas de cierre fueron el 19 de noviembre en La Araucanía, el 23 en Biobío y Maule, y el 24 en Valparaíso.</p><p>Esos equipos sirven para calefaccionar en invierno y enfriar en verano, pero requieren evaluación técnica. No prometan cupos futuros: cada llamado publica sus propias bases.</p>'],
    ['requisitos', 'Requisitos transversales', table('Requisitos resumidos; las bases del llamado mandan sobre cualquier resumen', ['Condición', 'Tipo'], recambioBase)],
    ['decision', 'Conviene o no conviene', '<p>Un recambio a pellet ordena combustible y emisiones, pero exige comprar pellet y mantener el equipo. Un aire acondicionado inverter puede costar menos por kWh útil que resistencia eléctrica y sirve en verano, aunque depende de la tarifa y de un buen dimensionamiento.</p><p><a href="/calefaccion/">Comparar costo de calor útil</a><a href="/pda/">Ver restricciones PDA</a><a href="/btu/">Calcular BTU por comuna</a></p>']
  ],
  faqs: [
    ['¿Dónde postulo al recambio de calefactores?', 'En el portal oficial calefactores.mma.gob.cl o por los canales presenciales habilitados por la Seremi del Medio Ambiente correspondiente.'],
    ['¿Tengo que entregar mi estufa antigua?', 'Sí. El artefacto reemplazado debe permanecer instalado durante el proceso y entregarse junto con sus ductos para destrucción cuando se realice el recambio.']
  ],
  sources: [SOURCE.recambioNoticia, SOURCE.recambioPortal]
});

const recambioCity = ({ slug, name, region, units, copago, close, start, install, communeLinks, extra }) => page({
  updated: '2026-11-29', updatedLabel: '29-11-2026',
  path: `/recambio-calefactores/${slug}/`,
  title: `Recambio de calefactores en ${name}: pellet, copago y fechas`,
  description: `Convocatoria 2026 de recambio a pellet en ${name}: ${units} equipos, copago de ${copago}, requisitos y cierre publicado ${close}.`,
  answer: `La convocatoria 2026 de ${name} fue publicada con ${units} equipos a pellet y copago de ${copago}, para postular del ${start} al ${close}. Después del cierre no la trates como abierta; confirma un nuevo ciclo en el portal oficial. El equipo antiguo a leña debe estar instalado y se entrega para destrucción.`,
  sections: [
    ['llamado', 'Datos del llamado', table(`Llamado verificado al 27-11-2026 para ${name}; fecha de cierre explícita`, ['Campo', 'Detalle'], [['Comunas', name], ['Región', region], ['Equipos', `${units} calefactores a pellet`], ['Equipo de referencia', 'Bosca Mila 6,1 kW, eficiencia superior a 85%'], ['Copago', copago], ['Postulación', `${start} a ${close}`], ['Instalación estimada', install]])],
    ['requisitos', 'Requisitos principales', table('Resumen informativo; revisa las bases antes de postular', ['Condición', 'Detalle'], recambioBase)],
    ['zona', 'Restricciones locales y decisión', `<p>${extra}</p><p>${communeLinks.map(([label, href]) => `<a href="${href}">${label}</a>`).join('')}<a href="/pda/${slug === 'nuble' ? 'chillan' : 'osorno'}/">Ver PDA local</a></p>`]
  ],
  faqs: [
    [`¿Cuál es el copago en ${name}?`, `El copago informado para la línea pellet es ${copago}. El resto del equipo e instalación es parte del beneficio según las bases del llamado.`],
    [`¿Hasta cuándo se puede postular en ${name}?`, `La postulación cierra el ${close}. Después del cierre debes esperar un nuevo llamado o revisar si el portal publica otro ciclo.`]
  ],
  sources: [SOURCE.recambioNoticia, SOURCE.recambioPortal]
});

export const recambioCityPages = [
  recambioCity({
    slug: 'nuble', name: 'Chillán y Chillán Viejo', region: 'Ñuble', units: '290', copago: '$120.000', close: '15-12-2026', start: '16-11-2026', install: 'febrero y marzo de 2027',
    communeLinks: [['BTU en Chillán', '/btu/chillan/'], ['BTU en Chillán Viejo', '/btu/chillan-viejo/']],
    extra: 'El llamado forma parte de las medidas del Plan de Prevención y Descontaminación Atmosférica vigente para la intercomuna. Si vives en el polígono, revisa también el pronóstico GEC antes de usar el artefacto actual.'
  }),
  recambioCity({
    slug: 'osorno', name: 'Osorno', region: 'Los Lagos', units: '402', copago: '$130.000', close: '09-12-2026', start: '09-11-2026', install: 'según evaluación técnica y calendario del instalador',
    communeLinks: [['BTU en Osorno', '/btu/osorno/']],
    extra: 'En Osorno el registro del calefactor y las reglas del PDA pueden incidir en futuros beneficios. Las personas en departamentos solo pueden optar a aire acondicionado cuando esa línea esté abierta.'
  })
];

export const veranoHubPage = page({
  updated: '2026-11-29', updatedLabel: '29-11-2026',
  path: '/verano/',
  title: 'Energía en verano: aire acondicionado, ventilador y refrigerador',
  description: 'Guías de verano para Chile: cuánto cuesta enfriar una casa, cuándo basta un ventilador y cómo cambia el consumo del refrigerador.',
  answer: 'En verano el mayor salto de consumo suele venir del aire acondicionado, no del ventilador ni del refrigerador. Un split de 12.000 BTU usado tres horas diarias consume unos 98,1 kWh al mes; un ventilador de pie usado seis horas diarias consume cerca de 10,8 kWh.',
  sections: [
    ['decidir', 'Qué revisar primero', '<p>Calcula la carga térmica antes de comprar. Una pieza de 15 m² no necesita el mismo equipo que un living abierto con ventanas al poniente. Sobredimensionar sube el precio de compra y puede producir ciclos cortos.</p><p><a href="/verano/aire-acondicionado/">Costo de aire acondicionado</a><a href="/verano/ventilador-o-aire-acondicionado/">Ventilador o split</a><a href="/verano/refrigerador/">Refrigerador en verano</a><a href="/verano/etiqueta-sec-aire-acondicionado/">Etiqueta SEC del split</a><a href="/verano/paneles-solares-netbilling/">Solar y netbilling en verano</a><a href="/verano/sombra-ventanas-ventilacion/">Sombra y ventilación</a><a href="/verano/ventilador-toda-la-noche/">Ventilador toda la noche</a><a href="/verano/temperatura-aire-acondicionado/">Usar 24 °C</a><a href="/verano/aire-acondicionado-portatil/">Aire acondicionado portátil</a><a href="/verano/piscina-bomba-consumo/">Bomba de piscina</a><a href="/etiqueta-e2-refrigeradores/">Etiqueta E2.0 de refrigeradores</a></p>'],
    ['ola-de-calor', 'Durante una ola de calor', '<p>Cierra cortinas en horas de sol directo, ventila cuando la temperatura exterior baje y usa el ventilador para mover aire sobre las personas. Si usas split, una consigna de 23-25 °C y filtros limpios evita consumo innecesario. <a href="/verano/ola-de-calor-hogar/">Prepara la casa para una ola de calor</a>.</p>'],
    ['black-friday', 'Compras de fin de año', '<p>El Black Friday oficial de la CCS en 2026 fue programado del 27 al 30 de noviembre. Si compras después de ese período, no asumas que esos precios siguen vigentes; compara consumo declarado, eficiencia, instalación, garantía y costo anual en tu comuna.</p><p><a href="/precios/">Precios observados el 27-11-2026</a><a href="/btu/">Calcular BTU por comuna</a><a href="/verano/luces-navidenas-consumo/">Consumo de luces navideñas</a></p>']
  ],
  faqs: [
    ['¿Qué consume más en verano, ventilador o aire acondicionado?', 'El aire acondicionado consume mucho más porque enfría el aire. Un ventilador no baja la temperatura, pero mejora la sensación térmica con una fracción del consumo.']
  ],
  sources: [SOURCE.etiquetaAire]
});

export const veranoAirePage = page({
  path: '/verano/aire-acondicionado/',
  title: 'Cuánto cuesta enfriar tu casa en el verano 2026-2027',
  description: 'Costo mensual de un split inverter por horas de uso, ejemplo de 12.000 BTU, instalación y criterios para comprar en el verano 2026-2027.',
  answer: 'Como referencia, un split de 12.000 BTU que consume en promedio 1 kW y se usa seis horas diarias durante 30 días gasta 180 kWh. A $268,22/kWh serían unos $48.280 mensuales. Un inverter eficiente o menos horas puede bajar bastante ese valor.',
  sections: [
    ['escenarios', 'Escenarios de consumo', table('Consumo estimado con tarifa media nacional $268,22/kWh; calcula el valor exacto con tu comuna', ['Uso', 'Potencia media', 'kWh/mes', 'Costo medio'], [['3 h/día, split 12.000 BTU', '1,09 kW', '98,1', '$26.312'], ['6 h/día, split 12.000 BTU', '1,0 kW', '180', '$48.280'], ['6 h/día, ventilador 60 W', '0,06 kW', '10,8', '$2.897']])],
    ['btu', 'No compres solo por precio', '<p>La capacidad correcta depende de superficie, altura, orientación, ventanas, aislación y temperatura comunal. En norte y verano extremo la carga sube; una pieza bien aislada puede necesitar menos.</p><p><a href="/btu/">Calcular BTU en mi comuna</a><a href="/verano/temperatura-aire-acondicionado/">Usar 24 °C</a></p>'],
    ['compra', 'Qué mirar en una oferta', '<ul><li>Etiqueta de eficiencia y protocolo SEC aplicable. Si no puedes instalar, compara con un <a href="/verano/aire-acondicionado-portatil/">aire acondicionado portátil</a>.</li><li>Potencia frío/calor y tecnología inverter.</li><li>Si la instalación incluye cañería, soporte, cableado y tablero.</li><li>Garantía, repuestos y servicio técnico en tu ciudad.</li></ul><p>En Sodimac se observó un split Samsung Essential inverter de 9.000 BTU a $289.990 el 27-11-2026 y una categoría de 9.000 BTU entre $279.990 y $369.990. Son observaciones de retail, no ofertas permanentes.</p>']
  ],
  faqs: [
    ['¿Cuánto gasta un aire acondicionado de 12.000 BTU?', 'Con 1 kW promedio y seis horas diarias durante 30 días consume 180 kWh. Con tarifa media nacional serían unos $48.280 al mes, pero con tres horas diarias y modulación inverter el consumo puede ser mucho menor.'],
    ['¿Cuándo conviene comprar aire acondicionado?', 'Conviene cuando la carga térmica lo justifica, hay varias horas diarias de calor incómodo y el costo de compra más instalación se compensa con uso real. En uso ocasional, ventilación y ventilador pueden bastar.']
  ],
  sources: [SOURCE.etiquetaAire, SOURCE.secCertificacion]
});

export const veranoVentiladorPage = page({
  path: '/verano/ventilador-o-aire-acondicionado/',
  title: 'Ventilador o aire acondicionado: cuánto gasta cada uno',
  description: 'Comparación de consumo, costo mensual y confort entre ventilador de pie y split inverter para decidir en verano.',
  answer: 'Un ventilador de 60 W usado seis horas diarias consume 10,8 kWh al mes, cerca de $2.897 con tarifa media nacional. Un split de 12.000 BTU usado tres horas diarias puede consumir 98,1 kWh, cerca de $26.312. El ventilador no enfría el aire, pero cuesta mucho menos.',
  sections: [
    ['tabla', 'Comparación directa', table('Supuestos de uso doméstico; tarifa media nacional $268,22/kWh', ['Equipo', 'Uso', 'kWh/mes', 'Costo medio', 'Qué hace'], [['Ventilador de pie 60 W', '6 h/día', '10,8', '$2.897', 'Mueve aire y mejora sensación térmica'], ['Split inverter 12.000 BTU', '3 h/día', '98,1', '$26.312', 'Enfría y deshumidifica el ambiente'], ['Split usado intenso', '6 h/día a 1 kW', '180', '$48.280', 'Enfría por más horas']])],
    ['decidir', 'Cuándo basta el ventilador', '<p>Basta cuando el problema es sensación de calor moderada, hay circulación de aire y puedes ventilar al bajar la temperatura exterior. No basta cuando la humedad o la temperatura interior sostenida afecta descanso, salud o trabajo.</p>'],
    ['combinar', 'Combinar antes que sobredimensionar', '<p>Usar ventilador junto al split permite una consigna más alta y repartir el aire. También reduce la tentación de comprar un equipo más grande del necesario.</p><p><a href="/consumo-electrico/ventilador/">Consumo del ventilador por comuna</a><a href="/consumo-electrico/aire-acondicionado/">Consumo del aire por comuna</a><a href="/verano/ventilador-toda-la-noche/">Ventilador toda la noche</a></p>']
  ],
  faqs: [
    ['¿El ventilador enfría la pieza?', 'No. Mueve aire y ayuda a evaporar sudor, pero no reduce la temperatura del ambiente. Apágalo si no hay personas presentes.'],
    ['¿Cuánto más barato es un ventilador?', 'Con los supuestos de esta página, cerca de tres veces menos que un split usado tres horas diarias y más de dieciséis veces menos que un uso intenso de seis horas a 1 kW.']
  ],
  sources: [SOURCE.etiquetaAire]
});

export const veranoRefrigeradorPage = page({
  path: '/verano/refrigerador/',
  title: 'Refrigerador en verano: cuánto sube el consumo y cómo leer kWh/mes',
  description: 'Consumo de refrigerador en verano, nueva etiqueta E2.0 con kWh/mes y costo anual según tarifa comunal.',
  answer: 'Un refrigerador doméstico suele consumir entre 25 y 60 kWh mensuales según tamaño, antigüedad y eficiencia. Desde la nueva etiqueta E2.0, el consumo aparece directamente en kWh/mes. Multiplica esa cifra por el precio variable de tu comuna para estimar el costo mensual real.',
  sections: [
    ['etiqueta', 'La etiqueta E2.0 cambia la comparación', '<p>El protocolo PE 1/17/2:2022 actualiza certificación y etiquetado de refrigeradores con metodología IEC 62552. La lectura útil para comprar es kWh/mes, no solo la letra de eficiencia.</p><p>Ejemplo observado en retail: un Midea Bottom Freezer de 310 litros publicado por Falabella declaraba 16 kWh/mes y costaba $359.990 el 27-11-2026. Con tarifa media nacional, 16 kWh cuestan unos $4.292 al mes y 192 kWh al año unos $51.498. La guía completa está en <a href="/etiqueta-e2-refrigeradores/">etiqueta E2.0 de refrigeradores</a>.</p>'],
    ['verano', 'Por qué sube en verano', '<p>El calor ambiente obliga al compresor a trabajar más. También sube el consumo si la puerta se abre seguido, se guarda comida caliente, el sello está dañado o la parte trasera no ventila.</p>'],
    ['costo', 'Costo en tu comuna', '<p>El mismo refrigerador no cuesta igual en todo Chile. Multiplica kWh/mes de la etiqueta por la tarifa variable local. Con 16 kWh/mes, una comuna de $137/kWh gasta cerca de $2.192 mensuales y una de $303/kWh cerca de $4.848.</p><p><a href="/consumo-electrico/refrigerador/">Calcular refrigerador en mi comuna</a><a href="/guias/etiqueta-eficiencia/">Leer la etiqueta de eficiencia</a></p>']
  ],
  faqs: [
    ['¿Cuánto consume un refrigerador al mes en Chile?', 'La referencia práctica es 25 a 60 kWh mensuales según tamaño y antigüedad. La etiqueta E2.0 informa el kWh/mes del modelo, que es el mejor dato para comparar antes de comprar.'],
    ['¿Conviene cambiar un refrigerador antiguo?', 'Depende del consumo medido o declarado, precio del nuevo modelo y tarifa local. Compara el ahorro eléctrico anual contra el precio total, no solo contra el descuento de retail.']
  ],
  sources: [SOURCE.etiquetaRefrigerador, SOURCE.secCertificacion]
});


export const veranoSecAirePage = page({
  path: '/verano/etiqueta-sec-aire-acondicionado/',
  title: 'Aire acondicionado: cómo leer la etiqueta SEC antes de comprar',
  description: 'Protocolo SEC PE 1/26/2:2020, eficiencia, BTU y consumo estimado para comparar un split sin confundir capacidad térmica con consumo eléctrico.',
  answer: 'Antes de comprar un split, compara capacidad en BTU, tecnología inverter, eficiencia declarada y consumo eléctrico de entrada; la etiqueta SEC ordena modelos bajo una norma común, pero no entrega el consumo exacto de tu casa. Con 1,09 kW de entrada y tres horas diarias durante 30 días, un equipo de 12.000 BTU consumiría 98,1 kWh al mes antes de considerar modulación real.',
  sections: [
    ['norma', 'Qué certifica la SEC', `<p>El protocolo PE 1/26/2:2020 establece el procedimiento de certificación y etiquetado de eficiencia energética para acondicionadores de aire en Chile. Sirve para comparar modelos en condiciones de ensayo comunes; no mide tu pieza, tu instalación ni tus horas de uso.</p><p>Revisa que el modelo esté certificado y que la capacidad declarada corresponda al mismo modelo de la oferta. Una capacidad de 12.000 BTU/h equivale a unos 3,52 kW térmicos, no a 12 kW eléctricos.</p>`],
    ['calculo', 'Del consumo de entrada a la boleta', table('Escenarios editoriales con tarifa media simple $268,22/kWh; no son medición SEC', ['Escenario', 'Cálculo', 'kWh/mes', 'Costo medio'], [['12.000 BTU, 3 h/día', '1,09 kW × 3 × 30', '98,1', '$26.312'], ['12.000 BTU, 1 h/día', '1,09 kW × 1 × 30', '32,7', '$8.771'], ['Ventilador 60 W, 6 h/día', '0,06 kW × 6 × 30', '10,8', '$2.897']]) + `<p>Un inverter puede modular después de llegar a la temperatura, por lo que el consumo real puede ser menor o mayor según carga, consigna y aislación. La potencia de entrada sirve como referencia prudente, no como promesa.</p>`],
    ['compra', 'Lista corta antes de pagar', `<ul><li>Capacidad calculada para superficie, orientación, ventanas y clima comunal.</li><li>Etiqueta y certificación SEC del modelo exacto.</li><li>Instalación con cañería, soporte, cableado, tablero y garantía escritos.</li><li>Costo anual estimado con tu tarifa comunal, no solo descuento del retail.</li></ul><p><a href="/btu/">Calcular BTU en mi comuna</a><a href="/verano/aire-acondicionado/">Costo de enfriar en verano</a><a href="/precios/">Precios observados</a></p>`]
  ],
  faqs: [
    ['¿La etiqueta SEC me dice cuánto gastará el aire acondicionado en mi casa?', 'No. Entrega una comparación bajo condiciones normalizadas. Tu consumo depende de horas, carga térmica, instalación, temperatura de consigna, aislación y modulación inverter.'],
    ['¿12.000 BTU significan 12 kW eléctricos?', 'No. 12.000 BTU/h son unos 3,52 kW de capacidad térmica. La potencia eléctrica de entrada puede ser cercana a 1 kW en un equipo eficiente, pero cambia según modelo y operación.']
  ],
  sources: [SOURCE.etiquetaAire, SOURCE.secCertificacion]
});

export const veranoSolarNetbillingPage = page({
  path: '/verano/paneles-solares-netbilling/',
  title: 'Paneles solares en verano: autoconsumo, inyección y netbilling',
  description: 'Por qué el verano mejora la generación solar pero no todo el kWh vale lo mismo: autoconsumo instantáneo, inyecciones valorizadas y decisiones antes de instalar.',
  answer: 'En verano un sistema solar suele generar más, pero el ahorro depende de cuánta energía usas al mediodía. El autoconsumo evita pagar tu tarifa variable completa; la inyección se valora al precio que la distribuidora traspasa a clientes regulados, más menores pérdidas, conforme a la Ley 20.571. Por eso un sistema sobredimensionado para tu consumo diurno puede devolver menos de lo esperado.',
  sections: [
    ['valor', 'Dos valores distintos para el mismo kWh', `<p>En una boleta residencial, el kWh autoconsumido evita una compra a la red. El kWh inyectado se descuenta bajo las reglas de generación distribuida. Como parte de la tarifa variable paga distribución, transmisión y otros cargos, la inyección no equivale a vender al precio total que pagas como cliente.</p><p>Ejemplo editorial con valores de Santiago usados por el sitio: si 100 kWh solares se dividen en 70 kWh autoconsumidos y 30 kWh inyectados, el beneficio sería 70 × $243,57 + 30 × $162,04 = <strong>$21.911</strong>. Si los 100 kWh se autoconsumieran, sería $24.357. El caso real cambia por comuna y pliego.</p>`],
    ['verano', 'Qué cambia en verano', `<p>Hay más horas solares y mayor radiación, pero también puede aumentar el consumo por aire acondicionado, refrigerador, bomba de piscina o teletrabajo. Ese consumo diurno no es un problema para el retorno: al contrario, puede subir el autoconsumo instantáneo y hacer que cada kWh valga más.</p><p>Antes de dimensionar, revisa 12 meses de kWh y separa consumo diurno probable. Si tu casa está vacía al mediodía, no asumas 100% de autoconsumo.</p>`],
    ['tramite', 'Qué verificar antes de instalar', `<ul><li>Instalador habilitado, diseño de protecciones y declaración SEC cuando corresponda.</li><li>Medidor bidireccional y proceso de conexión con la distribuidora.</li><li>Producción mensual estimada, sombras, orientación norte y superficie útil.</li><li>Valor de inyección del pliego local y tratamiento de remanentes.</li></ul><p><a href="/paneles-solares/">Calcular paneles en mi comuna</a><a href="/guias/paneles-solares-netbilling/">Guía base de netbilling</a><a href="/precios/">Kits solares observados</a></p>`]
  ],
  faqs: [
    ['¿Los paneles solares devuelven toda la tarifa de la boleta?', 'No. El autoconsumo evita comprar energía a la tarifa variable, pero las inyecciones se valoran con reglas propias. Además, el cargo fijo sigue existiendo mientras mantengas la conexión.'],
    ['¿Conviene cubrir el 100% anual con paneles?', 'No siempre. Si muchos excedentes se inyectan a un valor menor que tu tarifa de compra, el retorno marginal baja. El dimensionamiento correcto depende de consumo diurno, techo, tarifa y presupuesto.']
  ],
  sources: [SOURCE.ley20571, SOURCE.ds71, SOURCE.secCertificacion]
});

export const cambioTarifa2027Page = page({
  path: '/2027/como-leer-cambio-tarifa/',
  title: 'Enero 2027: cómo leer el cambio de tarifas en tu boleta',
  description: 'Pasos para comprobar si la variación de enero de 2027 llegó correctamente a tu cuenta: kWh, distribuidora, pliego, cargo fijo, subsidio y diferencias regionales.',
  answer: 'Para verificar el cambio de enero de 2027 no compares solo el total de dos boletas. Compara primero kWh y días facturados, luego distribuidora y opción tarifaria, y finalmente el pliego vigente. El promedio nacional informado es -4,4%, pero Los Ríos, Los Lagos y Magallanes tienen alzas promedio y tu distribuidora puede moverse distinto.',
  sections: [
    ['orden', 'Comparación en el orden correcto', `<ol><li>Normaliza por día: divide los kWh de cada boleta por los días facturados.</li><li>Confirma distribuidora y tarifa BT1/BT1A: una misma comuna puede tener más de una empresa.</li><li>Revisa el nuevo pliego oficial y separa cargo fijo, energía, distribución, transmisión y servicio público si están desagregados.</li><li>Descarta subsidios, convenios, lecturas estimadas, deuda o recargos antes de atribuir el cambio a tarifa.</li></ol><p>Si tu consumo sube por aire acondicionado o un nuevo equipo, la boleta puede subir aunque la tarifa baje.</p>`],
    ['regional', 'Qué significa el porcentaje regional', `<p>La variación regional es un promedio residencial informado junto al Informe Técnico Definitivo del Precio Nudo Promedio. No es una rebaja directa e idéntica en cada pliego. Antofagasta aparece con -11%, la Metropolitana con -4% y Los Ríos con +6%; esas cifras orientan la lectura, pero no reemplazan el pliego de tu distribuidora.</p><p><a href="/2027/cuentas-luz/">Ver tabla regional completa</a><a href="/verano/horario-uso-electrodomesticos/">Horarios y tarifa BT1</a><a href="/tarifas/">Tarifas BT1 vigentes por comuna</a></p>`],
    ['datos-no-publicados', 'Si el dato aún no está publicado', `<p>Si el pliego de enero de tu distribuidora no está disponible al consultar, no inventes el porcentaje. Usa la boleta anterior como línea base, guarda los kWh y espera la publicación de CNE o de la distribuidora. La página de cuentas 2027 indica cuándo una cifra es promedio regional y cuándo todavía no puede calcularse a nivel de cliente.</p><p>El Subsidio Eléctrico se aplica como descuento separado durante el primer semestre de 2027; no debe confundirse con la variación tarifaria.</p>`]
  ],
  faqs: [
    ['¿Mi cuenta bajará exactamente el porcentaje regional?', 'No necesariamente. El porcentaje es promedio. La boleta final cambia con kWh, días facturados, pliego de la distribuidora, cargo fijo, subsidios, convenios y consumo estacional.'],
    ['¿Por qué mi cuenta subió si la prensa informó baja?', 'Puede deberse a mayor consumo, más días facturados, lectura estimada, distribuidora con variación distinta o a que tu región está dentro de las alzas informadas. Compara kWh por día y el pliego antes de atribuirlo a tarifa.']
  ],
  sources: [SOURCE.itd, SOURCE.resolucion650, SOURCE.baja2027, SOURCE.portalSubsidio]
});


export const veranoSombraVentanasPage = page({
  path: '/verano/sombra-ventanas-ventilacion/',
  updated: '2026-11-28', updatedLabel: '28-11-2026',
  title: 'Sombra, ventanas y ventilación nocturna para gastar menos en verano',
  description: 'Medidas pasivas de verano para Chile: sombra en ventanas, ventilación cuando el exterior está más fresco, ventilador y consigna razonable antes de encender el aire.',
  answer: 'Antes de comprar o encender aire acondicionado, reduce la entrada de calor: da sombra a ventanas con sol directo, ventila cuando el aire exterior esté más fresco y usa ventilador sobre las personas. Si finalmente usas split, el Ministerio de Energía recomienda no bajar la consigna de 24 °C porque no enfría más rápido y puede gastar de más.',
  sections: [
    ['orden', 'El orden correcto de las medidas', `<ol><li>Bloquea el sol directo antes de que caliente vidrio y cortinas interiores.</li><li>Ventila en la mañana temprano o de noche, cuando el exterior esté más fresco.</li><li>Usa ventilador donde hay personas; apágalo al salir porque no enfría la pieza.</li><li>Si usas aire acondicionado, prueba 24 °C y filtros limpios antes de bajar más.</li></ol><p>La medida correcta depende de orientación, humedad, viento y horas de sol. No hay un porcentaje universal de ahorro sin medir la vivienda.</p>`],
    ['ventanas', 'Ventanas y sombra', `<p>Una ventana al poniente puede recibir sol fuerte al final de la tarde, justo cuando la casa ya acumuló calor. Cortinas, persianas, toldos o sombreadores exteriores reducen la ganancia, pero su efecto cambia con material, color y distancia al vidrio. En arriendo, prioriza soluciones reversibles y no perforaciones sin autorización.</p><p>Sellos y cortinas térmicas también ayudan a controlar filtraciones. Son medidas de confort y eficiencia, no sustitutos de ventilación cuando el aire exterior está más fresco.</p>`],
    ['medir', 'Cómo comprobar si funcionó', `<p>Compara kWh por día en boletas o lecturas comparables y anota horas de uso del ventilador o split. Una ola de calor puede subir el consumo aunque las medidas funcionen. Para aislar el efecto, compara días con temperatura y ocupación parecidas.</p><p><a href="/verano/ventilador-o-aire-acondicionado/">Ventilador o split</a><a href="/verano/ola-de-calor-hogar/">Plan para ola de calor</a><a href="/btu/">Calcular BTU si necesitas equipo</a><a href="/energia-en-arriendo/">Medidas reversibles en arriendo</a></p>`]
  ],
  faqs: [
    ['¿A qué temperatura conviene usar el aire acondicionado en verano?', 'El Ministerio de Energía recomienda 24 °C como referencia de verano. Bajar más el termostato no enfría más rápido y puede producir gasto innecesario.'],
    ['¿Conviene abrir ventanas todo el día?', 'No necesariamente. En verano conviene ventilar cuando el exterior esté más fresco, especialmente en la mañana temprano o de noche. Con calor exterior fuerte puede ser mejor cerrar y dar sombra.'],
    ['¿El ventilador reemplaza al aire acondicionado?', 'Solo cuando basta la sensación de movimiento de aire. El ventilador no reduce la temperatura ambiente; consume mucho menos, pero no resuelve calor extremo o humedad alta.']
  ],
  sources: [
    ['Ministerio de Energía, consejos para ahorrar energía en verano', 'https://energia.gob.cl/noticias/los-rios/entregan-consejos-para-ahorrar-energia-este-verano'],
    ['Ministerio de Energía, 23 consejos para usar bien la energía', 'https://energia.gob.cl/noticias/nacional/23-simples-consejos-para-usar-bien-la-energia'],
    ['Ministerio de Energía Ñuble, recomendaciones 23-11-2026', 'https://energia.gob.cl/noticias/nuble/cada-peso-cuenta-seremi-de-energia-nuble-entrega-recomendaciones-para-reducir-el-consumo-energetico-en-el-hogar']
  ]
});

export const energiaArriendoPage = page({
  path: '/energia-en-arriendo/',
  updated: '2026-11-28', updatedLabel: '28-11-2026',
  title: 'Energía en arriendo: medidas reversibles que sí puedes hacer',
  description: 'Checklist de eficiencia eléctrica para arrendatarios en Chile: iluminación, sellos removibles, cortinas, hábitos, etiqueta SEC y límites de permisos del propietario.',
  answer: 'En una vivienda arrendada conviene separar lo reversible de lo que requiere permiso: iluminación eficiente, hábitos, cortinas, sellos removibles y mantención permitida suelen estar bajo tu control; aislación, ventanas termopanel, aire acondicionado fijo, paneles solares o cargadores eléctricos requieren acuerdo con el propietario y, a veces, comunidad o instalador autorizado.',
  sections: [
    ['reversibles', 'Cambios reversibles primero', `<ul><li>Reemplaza ampolletas por LED eficientes si las existentes son antiguas.</li><li>Usa cortinas o sistemas de sombra removibles según orientación.</li><li>Sella filtraciones con productos retirables y sin dañar marcos.</li><li>Configura modos de ahorro en computador, televisión y equipos de trabajo.</li><li>Desenchufa cargadores o equipos que no uses, sin manipular instalaciones fijas.</li></ul><p>Estas medidas no tienen un ahorro universal. El resultado depende del estado inicial de la vivienda y de los hábitos reales.</p>`],
    ['permiso', 'Qué exige conversar con el propietario', `<p>Instalar aire acondicionado, termopanel, calefactor empotrado, paneles solares, un cargador de vehículo eléctrico o modificar tablero y circuitos no es una decoración reversible. Requiere acuerdo escrito y puede exigir instalador habilitado, reglas de copropiedad o certificación SEC. No uses perforaciones ni circuitos improvisados por ahorrar energía.</p>`],
    ['comprar', 'Si debes comprar un aparato', `<p>Compara la etiqueta de eficiencia y el consumo declarado, no solo el precio. Un refrigerador, ventilador, calefactor o split se queda contigo si te cambias de vivienda, pero un equipo sobredimensionado puede costar más de lo que ahorra. Calcula primero el consumo con tu tarifa comunal.</p><p><a href="/guias/como-leer-tu-boleta-de-luz/">Leer la boleta</a><a href="/consumo-electrico/">Consumo por aparato</a><a href="/verano/sombra-ventanas-ventilacion/">Sombra y ventilación de verano</a><a href="/verano/termo-electrico/">Termo eléctrico</a><a href="/verano/aire-acondicionado-portatil/">Portátil sin instalación</a></p>`]
  ],
  faqs: [
    ['¿Puedo instalar aire acondicionado en una vivienda arrendada?', 'No sin acuerdo del propietario y, cuando corresponda, autorización de la comunidad. Además la instalación eléctrica y de refrigerante debe cumplir reglas técnicas.'],
    ['¿Qué medida reversible suele ser más útil?', 'Depende de la vivienda. Iluminación LED, control de sol directo, sellos removibles y hábitos de uso suelen ser las primeras medidas de bajo riesgo; mide o compara kWh para confirmar.'],
    ['¿El dueño está obligado a mejorar la aislación?', 'Esta página no entrega asesoría legal. Revisa el contrato y la normativa aplicable; en la práctica, aislación y ventanas son mejoras permanentes que requieren acuerdo con el propietario.']
  ],
  sources: [
    ['Ministerio de Energía, manual de eficiencia energética en lectura fácil', 'https://energia.gob.cl/sites/default/files/documentos/20240307_manual_sobre_eficiencia_energetica_-_patricio_reyes_pagenumber.pdf'],
    ['Ministerio de Energía, 23 consejos para usar bien la energía', 'https://energia.gob.cl/noticias/nacional/23-simples-consejos-para-usar-bien-la-energia'],
    ['SEC, sistema de certificación de productos', 'https://www.sec.cl/sistema-de-certificacion-de-productos-sec/']
  ]
});

export const medidorNetbilling2027Page = page({
  path: '/2027/medidor-bidireccional-netbilling/',
  updated: '2026-11-28', updatedLabel: '28-11-2026',
  title: 'Medidor bidireccional y conexión netbilling en 2027',
  description: 'Qué verificar para conectar generación solar residencial en Chile durante 2027: instalador, declaración SEC, distribuidora, medidor bidireccional y valoración de inyecciones.',
  answer: 'Para operar netbilling no basta con instalar paneles: el sistema debe cumplir la regulación de generación distribuida, coordinarse con la distribuidora y registrar consumo e inyección con medición bidireccional. Antes de firmar, pide por escrito el trámite incluido, plazos, protecciones, declaración SEC cuando corresponda y cómo se valorarán las inyecciones en tu pliego.',
  sections: [
    ['flujo', 'Flujo antes de energizar', `<ol><li>Dimensiona consumo anual, autoconsumo diurno, techo y presupuesto.</li><li>Contrata diseño e instalación con responsabilidad técnica clara.</li><li>Verifica declaración o certificación SEC según el caso y potencia.</li><li>Coordina con la distribuidora la conexión y medición bidireccional.</li><li>Recién después de autorizada la conexión, opera el sistema inyectando a red.</li></ol><p>Los plazos dependen de distribuidora, potencia, red y documentos. No compres un kit asumiendo que la conexión es automática.</p>`],
    ['medicion', 'Qué registra el medidor bidireccional', `<p>El medidor distingue energía retirada de la red y energía inyectada. Esa separación importa porque el autoconsumo instantáneo evita compras, mientras las inyecciones se compensan conforme a la Ley 20.571 y su regulación. El cargo fijo y otros cargos no desaparecen automáticamente.</p><p>Si tu consumo está concentrado en la noche, una parte importante de la generación puede salir como inyección aunque el sistema cubra tu consumo anual sobre el papel.</p>`],
    ['contrato', 'Preguntas que deben quedar por escrito', `<ul><li>Quién presenta documentos a distribuidora y SEC.</li><li>Si el precio incluye medidor, protecciones, tablero, estructura y puesta en marcha.</li><li>Qué ocurre si la distribuidora exige ajustes.</li><li>Garantía de paneles, inversor, instalación y soporte postventa.</li><li>Valor de inyección usado en la simulación y fecha de la tarifa.</li></ul><p><a href="/verano/paneles-solares-netbilling/">Valor de autoconsumo e inyección</a><a href="/paneles-solares/">Calcular sistema por comuna</a><a href="/guias/conviene-paneles-solares-comuna/">Retorno y precios observados</a></p>`]
  ],
  faqs: [
    ['¿Puedo inyectar a la red apenas instale paneles?', 'No debes asumirlo. La conexión y medición deben coordinarse con la distribuidora conforme a la regulación de generación distribuida.'],
    ['¿El medidor bidireccional elimina el cargo fijo?', 'No. Mide retiros e inyecciones; el cargo fijo y las reglas de valoración dependen del contrato y pliego aplicables.'],
    ['¿Qué cambia en 2027?', 'Cambian tarifas y el valor económico de cada kWh autoconsumido o inyectado. Por eso una simulación seria debe indicar fecha de tarifa y no usar solo promedios antiguos.']
  ],
  sources: [SOURCE.ley20571, SOURCE.ds71, SOURCE.secCertificacion]
});


export const veranoInstalacionAirePage = page({
  path: '/verano/instalacion-aire-acondicionado/',
  title: 'Instalar aire acondicionado en verano: seguridad y BTU',
  description: 'Qué revisar antes de instalar un split en Chile: SELLO SEC, capacidad BTU, empalme, ubicación de unidades, instalación escrita y costo eléctrico real.',
  answer: 'Antes de instalar aire acondicionado verifica tres cosas: que el modelo exacto tenga certificación SEC visible, que la capacidad parta por un cálculo de BTU y no por la oferta, y que el precio escrito incluya cañería, soporte, cableado, protecciones y garantía. Una instalación barata pero mal dimensionada o conectada a un circuito insuficiente puede costar más en seguridad y consumo.',
  sections: [
    ['capacidad', 'Capacidad: el cálculo manda', `<p>La guía oficial de buen uso del aire acondicionado entrega una referencia inicial cercana a 600 BTU/m², pero la misma fuente muestra que orientación, ventanas, ocupación, clima y aislación cambian la carga. Úsala solo como filtro y ajusta con la calculadora comunal antes de comprar.</p><p>Un equipo sobredimensionado puede enfriar rápido y trabajar en ciclos cortos; uno pequeño puede quedar funcionando muchas horas. En ambos casos el problema no se resuelve bajando el termostato.</p><p><a href="/btu/">Calcular BTU en mi comuna</a><a href="/verano/etiqueta-sec-aire-acondicionado/">Leer etiqueta SEC</a><a href="/verano/aire-acondicionado/">Costo mensual de enfriar</a></p>`],
    ['instalacion', 'Instalación eléctrica y ubicación', `<p>La unidad exterior necesita ventilación y conviene evitar exposición directa al sol para que el motor no trabaje de más, según la guía oficial. También hay que revisar capacidad del empalme y circuito antes de comprar; en casas antiguas puede ser necesario actualizar la instalación.</p><p>Pide por escrito si el valor incluye metros de cañería, soporte, perforaciones, cableado, tablero/protecciones, retiro de escombros, puesta en marcha y garantía de instalación. La instalación no es un accesorio menor: define seguridad, rendimiento y duración.</p>`],
    ['certificacion', 'Certificación y uso seguro', `<p>SEC y la Seremi de Energía fiscalizaron equipos de climatización en 2026 con foco en altas temperaturas y recordaron exigir el SELLO SEC visible. Ese sello acredita certificación de seguridad eléctrica; no certifica que el equipo sea eficiente ni que esté bien dimensionado.</p><p>Después de instalar, limpia filtros, evita cubrir la unidad exterior y usa 24 °C como referencia de verano. Bajar más la consigna no enfría más rápido.</p><p><a href="/verano/seguridad-electrica-calor/">Seguridad eléctrica en calor</a><a href="/verano/sombra-ventanas-ventilacion/">Reducir carga antes de encender</a><a href="/precios/">Precios observados</a></p>`]
  ],
  faqs: [
    ['¿Cuántos BTU por metro cuadrado se usan como referencia?', 'La guía oficial usa una referencia cercana a 600 BTU/m², pero es solo un filtro inicial. Clima, orientación, ventanas, aislación y uso pueden cambiar la carga real.'],
    ['¿El SELLO SEC significa que el equipo es eficiente?', 'No. El SELLO SEC acredita certificación de seguridad eléctrica. La eficiencia se compara con la etiqueta de eficiencia energética y el protocolo aplicable.'],
    ['¿Qué debe incluir el presupuesto de instalación?', 'Cañería, soporte, perforaciones, cableado, protecciones o tablero, puesta en marcha, garantía de instalación y condiciones de altura o distancia extras.']
  ],
  sources: [SOURCE.buenUsoAc, SOURCE.fiscalizacionClima, SOURCE.etiquetaAire, SOURCE.secCertificacion]
});

export const veranoSeguridadElectricaPage = page({
  path: '/verano/seguridad-electrica-calor/',
  title: 'Seguridad eléctrica en verano: SELLO SEC y enchufes',
  description: 'Riesgos eléctricos del calor en casa: equipos certificados, enchufes sin sobrecarga, alargadores, instalaciones antiguas y señales que exigen detener el uso.',
  answer: 'En verano el riesgo no es solo el consumo: ventiladores, enfriadores y splits se usan más horas y pueden sobrecargar instalaciones antiguas. Compra equipos con SELLO SEC visible, no concentres varios artefactos en una misma zapatilla, apaga y desenchufa cuando no uses y detén el uso si hay olor, calentamiento, chispas o cortes repetidos.',
  sections: [
    ['sello', 'SELLO SEC primero', `<p>SEC y la Seremi de Energía reforzaron la fiscalización de equipos de climatización en enero de 2026 por el aumento de uso durante altas temperaturas. El SELLO SEC visible acredita cumplimiento de estándares de seguridad eléctrica; un producto barato sin certificación no es un ahorro real.</p><p>El sello no elimina la necesidad de una instalación correcta. Un split, un calefactor o varios equipos en simultáneo pueden exigir revisión del circuito y protecciones.</p>`],
    ['enchufes', 'Enchufes, zapatillas y alargadores', `<p>No concentres equipos de calor o climatización en una misma zapatilla ni uses alargadores como instalación permanente. La fiscalización del Ministerio advirtió expresamente contra la sobrecarga de enchufes y contra productos no certificados o en malas condiciones por riesgo de cortocircuitos e incendio.</p><p>Si el cable o enchufe se calienta, aparece olor a plástico, se dispara el automático o las luces bajan al encender el equipo, apaga y pide revisión. No lo sigas probando «a ver si aguanta».</p>`],
    ['calor', 'Rutina de uso en días de calor', `<ul><li>Ventilador solo cuando hay personas presentes; apaga al salir.</li><li>Aire acondicionado instalado por técnico y usado con filtros limpios.</li><li>No cubras unidades exteriores ni acumules textiles cerca de equipos.</li><li>Antes de irte, desconecta lo que no necesite permanecer encendido.</li></ul><p><a href="/verano/consumo-vampiro-vacaciones/">Qué apagar antes de vacaciones</a><a href="/verano/luces-navidenas-consumo/">Luces navideñas seguras</a><a href="/verano/instalacion-aire-acondicionado/">Revisar instalación del split</a><a href="/btu/">Dimensionar BTU</a><a href="/verano/piscina-bomba-consumo/">Bomba de piscina</a></p>`]
  ],
  faqs: [
    ['¿Qué significa el SELLO SEC?', 'Acredita que el producto cumplió el proceso de certificación de seguridad eléctrica aplicable en Chile. No reemplaza una instalación correcta ni una revisión del circuito.'],
    ['¿Puedo usar una zapatilla para ventilador y otros artefactos?', 'Depende de la potencia y calidad de la zapatilla, pero no conviene concentrar cargas. La autoridad recomienda no sobrecargar enchufes y apagar o desconectar equipos sin uso.'],
    ['¿Cuándo debo llamar a un electricista?', 'Si el enchufe se calienta, hay olor, chispas, cortes repetidos, luces que bajan al encender el equipo o una instalación antigua que sumará climatización.']
  ],
  sources: [SOURCE.fiscalizacionClima, SOURCE.secCertificacion, SOURCE.consejosVerano]
});

export const veranoConsumoVampiroPage = page({
  path: '/verano/consumo-vampiro-vacaciones/',
  title: 'Consumo vampiro en vacaciones: qué apagar y medir',
  description: 'Antes de las vacaciones de verano, reduce consumo en espera: qué conviene desconectar, cómo usar zapatillas con interruptor y cómo calcular el efecto en tu boleta.',
  answer: 'Antes de salir de vacaciones desconecta electrónicos que no necesiten funcionar, usa zapatillas con interruptor para apagar grupos y no desenchufes refrigeradores con alimentos. El Ministerio de Energía estima que apagar y desenchufar equipos que no se usan regularmente puede ahorrar alrededor de 10% de energía; la cifra real depende de cada hogar.',
  sections: [
    ['orden', 'Qué apagar y qué no', `<p>Apaga televisores, consolas, computadores, cargadores sin equipo conectado y otros electrónicos en espera. No desconectes el refrigerador si tiene alimentos ni equipos críticos; para esos casos, baja o anula cargas acompañantes y revisa puertas, ventilación y temperatura antes de salir.</p><p>Una zapatilla con interruptor permite cortar varios equipos de una vez, pero no debe sobrecargarse. Si incluyes un equipo de climatización o calor, revisa antes la regla de seguridad.</p>`],
    ['calculo', 'Cómo estimar el efecto sin inventar watts', `<p>La fórmula es la misma del consumo normal: watts en espera ÷ 1.000 × horas × días. Como cada equipo es distinto, no copies una tabla genérica. Mide con un medidor de enchufe o registra la potencia declarada en manual, luego calcula con tu tarifa comunal.</p><p>Escenarios ilustrativos con tarifa media simple $268,22/kWh: 1 W permanente representa 0,72 kWh y cerca de $193 en 30 días; 10 W representan 7,2 kWh y $1.931. Son escala aritmética, no una promesa de consumo de un aparato específico.</p><p><a href="/consumo-electrico/">Calcular consumo por aparato</a><a href="/guias/consumo-electrico-hogar/">Fórmula de kWh</a><a href="/guias/como-leer-tu-boleta-de-luz/">Comparar la boleta</a><a href="/verano/horario-uso-electrodomesticos/">Horario y tarifa</a></p>`],
    ['vacaciones', 'Rutina antes de cerrar la casa', `<ol><li>Desconecta grupos de electrónicos que no se usarán, incluida la decoración luminosa de fin de año.</li><li>Vacía o reduce alimentos si evalúas desconectar refrigeración por un viaje largo.</li><li>Baja temperatura de agua caliente si tu sistema tiene control seguro disponible.</li><li>Cierra cortinas y ventanas para reducir calor acumulado, sin bloquear aberturas de combustión donde existan.</li><li>Anota la lectura del medidor al salir y al volver si quieres medir el consumo base.</li></ol><p><a href="/verano/sombra-ventanas-ventilacion/">Sombra y ventilación</a><a href="/verano/refrigerador/">Costo del refrigerador en verano</a><a href="/verano/luces-navidenas-consumo/">Consumo de luces navideñas</a><a href="/verano/seguridad-electrica-calor/">Seguridad eléctrica</a><a href="/verano/termo-electrico/">Termo eléctrico</a><a href="/verano/piscina-bomba-consumo/">Bomba de piscina en vacaciones</a></p>`]
  ],
  faqs: [
    ['¿Cuánto ahorra apagar consumos en espera?', 'El Ministerio cita aproximadamente 10% de ahorro al apagar y desenchufar equipos que no se usan regularmente. Es una referencia general; el resultado real depende de cuántos equipos y horas tenga tu casa.'],
    ['¿Conviene apagar el refrigerador al irme?', 'No si contiene alimentos. Para viajes largos y sin alimentos puede evaluarse, pero hay que limpiar y dejar la puerta entreabierta según manual para evitar olores y humedad.'],
    ['¿Un cargador solo consume mucho?', 'Normalmente es una carga pequeña, pero la suma de muchos consumos permanentes sí puede ser relevante. Mide o calcula watts reales en vez de copiar cifras genéricas.']
  ],
  sources: [SOURCE.consejosVerano, SOURCE.consejos23, SOURCE.fiscalizacionClima]
});


export const veranoOlaCalorPage = page({
  path: '/verano/ola-de-calor-hogar/',
  title: 'Ola de calor en casa: cómo enfriar sin disparar la cuenta',
  description: 'Plan de vivienda para calor extremo en Chile: ventilación nocturna, cortinas, ventilador, aire acondicionado y señales de riesgo según Minsal.',
  answer: 'Ante una ola de calor, Minsal recomienda ventilar de noche y temprano en la mañana, cerrar y dar sombra durante el día, apagar equipos que no se usan y pasar dos o tres horas en lugares frescos. Para la boleta, usa primero ventilador y medidas pasivas; si enciendes aire acondicionado, limita horas y prueba 24 °C.',
  sections: [
    ['plan', 'Plan de la casa antes del mediodía', `<ol><li>Ventila cuando el exterior esté más fresco, especialmente de noche o temprano.</li><li>Cierra ventanas, cortinas o persianas antes del sol directo.</li><li>Apaga luces y equipos innecesarios, porque también entregan calor.</li><li>Prepara agua, revisa personas mayores, niños y personas con enfermedades crónicas, y usa la pieza más fresca para dormir.</li></ol><p>La recomendación de vivienda viene de la guía de calor extremo del Ministerio de Salud. No es una receta médica ni reemplaza una alerta local.</p>`],
    ['energia', 'Qué conviene eléctricamente', table('Orden de decisión en calor extremo; costos dependen de potencia, horas y tarifa comunal', ['Medida', 'Efecto', 'Costo eléctrico'], [['Sombra y ventilación oportuna', 'Reduce entrada de calor', 'Sin consumo directo'], ['Ventilador sobre personas', 'Mejora sensación térmica', 'Bajo si se apaga al salir'], ['Aire acondicionado a 24 °C', 'Enfría de verdad el ambiente', 'Alto; depende de BTU, horas y tarifa']]) + `<p>Calcula antes de decidir: un ventilador de 60 W por seis horas usa 10,8 kWh en 30 días, mientras un split de referencia puede acercarse a 98,1 kWh por solo tres horas diarias. No extrapoles esas cifras sin ajustar potencia y uso.</p><p><a href="/btu/">Calcular BTU en mi comuna</a><a href="/verano/ventilador-o-aire-acondicionado/">Comparar ventilador y split</a><a href="/verano/ventilador-toda-la-noche/">Costo del ventilador de noche</a><a href="/verano/sombra-ventanas-ventilacion/">Sombra y ventilación</a></p>`],
    ['salud', 'Señales que no se negocian', `<p>Salud Responde advierte que recién nacidos, niños, personas mayores, embarazadas, personas con enfermedades crónicas o discapacidad y quienes trabajan al aire libre tienen mayor riesgo. Mareos, náuseas, calambres, debilidad o piel caliente exigen descansar en un lugar fresco e hidratarse; si los síntomas persisten o hay confusión, busca atención.</p><p>Si la casa no puede mantenerse segura, Minsal sugiere pasar dos o tres horas diarias en espacios frescos o climatizados disponibles. Eso puede ser una biblioteca, centro comercial o edificio público, según tu comuna.</p>`]
  ],
  faqs: [
    ['¿Conviene abrir las ventanas todo el día durante una ola de calor?', 'No. Minsal recomienda abrir de noche y temprano, cuando el exterior está más fresco, y luego cerrar durante el día con cortinas o persianas según corresponda.'],
    ['¿El ventilador protege del golpe de calor?', 'No alcanza como medida de salud si la temperatura es extrema. Ayuda a la sensación térmica sobre personas presentes, pero no reemplaza hidratación, espacios frescos ni atención ante síntomas.'],
    ['¿Qué hago si no tengo aire acondicionado?', 'Usa sombra, ventilación oportuna, ventilador sobre personas, reduce equipos encendidos y busca pasar algunas horas en un espacio fresco. Prioriza a personas de mayor riesgo.']
  ],
  sources: [SOURCE.minsalCalor, SOURCE.saludRespondeCalor, SOURCE.consejosVerano]
});

export const veranoVentiladorNochePage = page({
  path: '/verano/ventilador-toda-la-noche/',
  title: 'Ventilador toda la noche: cuánto cuesta y cuándo conviene',
  description: 'Costo mensual de dormir con ventilador encendido, seguridad eléctrica, consumo por comuna y alternativas para dormir mejor en verano.',
  answer: 'Un ventilador de 60 W encendido ocho horas cada noche consume 14,4 kWh en 30 días. Con la tarifa media nacional de $268,22/kWh cuesta cerca de $3.862 al mes; en una comuna de $137/kWh serían $1.973 y en una de $303/kWh, $4.363. Ajusta potencia y tarifa en la calculadora.',
  sections: [
    ['calculo', 'Cálculo directo', table('Escenarios editoriales con tarifa media simple $268,22/kWh; verifica la etiqueta de tu equipo', ['Escenario', 'Fórmula', 'kWh/mes', 'Costo medio'], [['60 W por 8 h', '0,06 kW × 8 × 30', '14,4', '$3.862'], ['45 W por 8 h', '0,045 kW × 8 × 30', '10,8', '$2.897'], ['75 W por 8 h', '0,075 kW × 8 × 30', '18', '$4.828']]) + `<p>El ventilador es una carga bastante constante, por eso la fórmula sirve mejor que en un split inverter. Aun así, la potencia real depende de velocidad y modelo.</p><p><a href="/consumo-electrico/ventilador/">Calcular el ventilador en mi comuna</a></p>`],
    ['confort', 'Cuándo tiene sentido dejarlo', `<p>Conviene solo si mejora el descanso de una persona presente. No enfría la pieza vacía: mover aire sin nadie en la habitación es consumo sin beneficio. Antes de encenderlo toda la noche, ventila cuando el exterior esté más fresco, usa sábanas livianas, baja cortinas durante el día y ubica el equipo sin obstruir pasillos.</p><p>En calor extremo, Minsal recomienda preferir los espacios más frescos del hogar para dormir. Si hay síntomas de golpe de calor o personas de alto riesgo, la decisión no es solo de consumo eléctrico.</p>`],
    ['seguridad', 'Seguridad antes de dormir', `<ul><li>Compra equipos certificados y revisa el SELLO SEC.</li><li>No uses cables pelados, enchufes flojos ni zapatillas sobrecargadas.</li><li>Deja el ventilador estable, lejos de cortinas, ropa y agua.</li><li>Si calienta el cable, huele a plástico o el automático se dispara, apaga y pide revisión.</li></ul><p><a href="/verano/seguridad-electrica-calor/">Seguridad eléctrica en calor</a><a href="/verano/ola-de-calor-hogar/">Plan para ola de calor</a></p>`]
  ],
  faqs: [
    ['¿Cuánto cuesta dejar un ventilador encendido toda la noche?', 'Con 60 W y ocho horas son 14,4 kWh en 30 días. Al promedio nacional simple cuesta cerca de $3.862 mensuales; cambia la potencia y tarifa local en la calculadora.'],
    ['¿Es malo dormir con ventilador?', 'Para muchas personas no es un problema si el equipo está certificado, estable y no reseca o incomoda. No es una recomendación médica individual; ante calor extremo o síntomas, sigue orientaciones de salud.'],
    ['¿Conviene programarlo o usar temporizador?', 'Si dormir con aire en movimiento ayuda solo al inicio, un temporizador reduce horas de consumo. No todos los equipos lo traen; evita soluciones eléctricas improvisadas.']
  ],
  sources: [SOURCE.fiscalizacionClima, SOURCE.secCertificacion, SOURCE.minsalCalor]
});

export const veranoLucesNavidenasPage = page({
  path: '/verano/luces-navidenas-consumo/',
  title: 'Luces navideñas: cuánto consumen y cómo calcularlas',
  description: 'Calcula el consumo de luces navideñas en diciembre según watts, horas y tarifa comunal; seguridad SEC, temporizador y ejemplos ilustrativos.',
  answer: 'Las luces navideñas consumen watts reales del producto multiplicados por horas y días. Una cadena hipotética de 5 W usada seis horas por 30 días consume 0,9 kWh y cuesta unos $241 con tarifa media nacional; una de 40 W consume 7,2 kWh y cuesta $1.931. Revisa la etiqueta: no todos los productos consumen lo mismo.',
  sections: [
    ['formula', 'La fórmula correcta', `<p>La cuenta es potencia ÷ 1.000 × horas diarias × días × tarifa. No uses una cifra genérica de internet como si fuera la de tu producto: largo, tecnología, parpadeo, controlador y cantidad de series cambian el consumo.</p>${table('Escenarios ilustrativos, no especificación de producto; tarifa media simple $268,22/kWh', ['Escenario', 'Uso', 'kWh/mes', 'Costo medio'], [['Cadena de 5 W', '6 h/día por 30 días', '0,9', '$241'], ['Cadena de 20 W', '6 h/día por 30 días', '3,6', '$965'], ['Cadena de 40 W', '6 h/día por 30 días', '7,2', '$1.931']])}<p><a href="/consumo-electrico/">Abrir la calculadora de consumo</a></p>`],
    ['temporizador', 'Horas que sí se pueden controlar', `<p>Encender al atardecer y apagar antes de dormir suele importar más que cambiar unos pocos watts si la decoración queda encendida toda la noche. Un temporizador certificado o una rutina manual evita consumo invisible. Si desconectas decoración antes de vacaciones, revisa también consumos en espera de otros equipos.</p><p><a href="/verano/consumo-vampiro-vacaciones/">Qué apagar antes de vacaciones</a></p>`],
    ['seguridad', 'Seguridad y compra', `<ul><li>Prefiere producto certificado y revisa el SELLO SEC, especialmente en series, enchufes y transformadores.</li><li>No sobrecargues una zapatilla ni uses extensiones dañadas.</li><li>Separa uso interior/exterior según la indicación del fabricante; no improvises protección contra agua.</li><li>Si el cable o transformador se calienta, huele o parpadea por falla, desconecta.</li></ul><p><a href="/verano/seguridad-electrica-calor/">Seguridad eléctrica en calor</a><a href="/precios/">Precios y fecha de consulta</a></p>`]
  ],
  faqs: [
    ['¿Cuánto cuesta encender luces navideñas en Chile?', 'Depende de watts, horas y tarifa. Con tarifa media simple, una cadena ilustrativa de 5 W usada seis horas diarias cuesta unos $241 en 30 días; una de 40 W cuesta $1.931.'],
    ['¿Las luces LED siempre consumen casi nada?', 'Consumen menos que tecnologías antiguas en general, pero la cantidad de series y el producto exacto mandan. Calcula con la etiqueta en vez de asumir un wattaje típico.'],
    ['¿Conviene dejarlas encendidas toda la noche?', 'Eléctricamente no aportan beneficio mientras nadie las ve. Apagar antes de dormir o usar temporizador reduce horas y riesgo.']
  ],
  sources: [SOURCE.secCertificacion, SOURCE.fiscalizacionClima, SOURCE.consejos23]
});

const veranoTemperaturaAirePage = page({
  path: '/verano/temperatura-aire-acondicionado/',
  title: 'Aire acondicionado en verano: por qué 24 °C es la referencia',
  description: 'Qué significa usar 24 °C en verano, por qué bajar más el termostato no enfría antes y cómo combinar ventilador, sombra y mantención sin disparar la boleta.',
  answer: 'Para verano, el Ministerio de Energía recomienda usar el aire acondicionado lo justo para mantener una temperatura promedio cercana a 24 °C. Programar 18 °C no enfría más rápido: solo obliga al equipo a trabajar más tiempo. La guía oficial estima que cada grado de diferencia con el ambiente puede representar cerca de 7% de consumo energético.',
  sections: [
    ['referencia', 'Qué significa la referencia de 24 °C', `<p>No es una temperatura obligatoria ni una promesa de confort universal. Es una referencia de buen uso para evitar enfriar de más. En una ola de calor, con personas mayores o necesidades de salud, el confort y la seguridad van primero.</p><p>La misma recomendación oficial advierte que bajar el termostato por debajo de lo necesario no acelera el enfriamiento. El compresor trabaja hasta alcanzar la consigna; si esa consigna es innecesariamente baja, el equipo simplemente consume durante más tiempo.</p>`],
    ['uso', 'Cómo mantener confort sin enfriar de más', `<ol><li>Usa sombra, cortinas y ventilación oportuna antes de encender el split.</li><li>Parte en 24 °C y espera estabilizar; un ventilador de apoyo puede mejorar la sensación sobre las personas.</li><li>Mantén filtros limpios y revisa la unidad exterior sin obstrucciones.</li><li>Enfría la pieza ocupada, no toda la vivienda por defecto.</li></ol><p>La guía oficial de buen uso también recuerda que cortinas y elementos que detienen el sol ayudan a mantener la temperatura. Estas medidas no reemplazan al aire acondicionado en calor extremo, pero reducen la carga inicial.</p><p><a href="/verano/sombra-ventanas-ventilacion/">Sombra y ventilación</a><a href="/verano/ventilador-o-aire-acondicionado/">Ventilador o split</a><a href="/verano/ola-de-calor-hogar/">Plan para ola de calor</a></p>`],
    ['errores', 'Errores que suben la cuenta', `<p>El primero es comprar por BTU sin cálculo: si el equipo queda mal dimensionado, ninguna consigna corrige el problema. El segundo es usar modo frío máximo permanentemente en vez de una consigna estable. El tercero es olvidar la mantención anual recomendada por la guía oficial.</p><p>Antes de cambiar hábitos, calcula el costo con tus horas reales y la tarifa de tu comuna. Así puedes comparar una hora menos de uso, una consigna más razonable o el apoyo de un ventilador sin inventar ahorros.</p><p><a href="/btu/">Calcular BTU en mi comuna</a><a href="/verano/aire-acondicionado/">Costo mensual de enfriar</a><a href="/verano/instalacion-aire-acondicionado/">Revisar instalación</a></p>`]
  ],
  faqs: [
    ['¿24 °C es la temperatura correcta para todos?', 'No. Es una referencia oficial de buen uso en verano. Salud, edad, humedad, actividad y ola de calor pueden exigir ajustes.'],
    ['¿Bajar a 18 °C enfría más rápido?', 'No. El equipo no aumenta su capacidad instantánea por una consigna menor; normalmente trabaja más tiempo para intentar alcanzarla.'],
    ['¿Cuánto importa cada grado?', 'La guía oficial de buen uso del aire acondicionado indica que cada grado de diferencia con el ambiente puede representar cerca de 7% de consumo energético. Es una referencia, no una medición de tu equipo.'],
    ['¿Conviene apagar y encender varias veces?', 'Depende del equipo y del tiempo de uso. Para inverter, una consigna razonable y estable suele ser más útil que ciclos de máximo encendido y apagado en una pieza ocupada.']
  ],
  sources: [SOURCE.buenUsoAc, SOURCE.consejosVerano, SOURCE.consejos23, SOURCE.etiquetaAire]
});

const veranoHorarioUsoPage = page({
  path: '/verano/horario-uso-electrodomesticos/',
  title: '¿Conviene usar electrodomésticos de noche en verano?',
  description: 'Qué cambia y qué no cambia al usar lavadora, secadora o aire acondicionado de noche en una tarifa residencial BT1 simple en Chile.',
  answer: 'En una tarifa residencial BT1 simple, mover el consumo a la noche no cambia el precio unitario del kWh. La boleta baja solo si usas menos energía. Aun así, evitar calor y uso simultáneo en las horas más calurosas puede ayudar al confort y a no exigir la instalación.',
  sections: [
    ['tarifa', 'Primero revisa qué tarifa tienes', `<p>Las Normas Generales de la CNE describen las opciones BT1 residenciales como tarifas simples en baja tensión para clientes con potencia conectada igual o inferior a 10 kW o con limitador equivalente. En una tarifa simple no hay un precio distinto del kWh por hora del día.</p><p>Por eso no conviene copiar consejos de países con tarifas punta/valle. Si tu boleta muestra otra opción, lectura por tramos horarios o un contrato especial, ahí sí debes revisar los precios publicados en el pliego de tu distribuidora.</p>`],
    ['cuando-si', 'Cuándo sí puede convenir cambiar el horario', `<ul><li>Evitar lavadora, secadora o cocina de calor en la tarde puede reducir calor interior y la necesidad de enfriar.</li><li>Distribuir equipos ayuda a no concentrar potencia simultánea en una instalación antigua.</li><li>En una casa solar, usar consumos cuando hay generación puede aumentar autoconsumo, aunque no cambie la tarifa BT1.</li><li>Si tu distribuidora aplicara una tarifa horaria distinta, el pliego y la boleta mandan.</li></ul><p>Para el calor doméstico, el Ministerio recomienda ventilar cuando el exterior está más fresco, aprovechar el sol para secar ropa y no ajustar el aire acondicionado bajo 24 °C. Esas medidas actúan sobre kWh o carga térmica, no sobre un precio horario inexistente en BT1 simple.</p>`],
    ['decision', 'Cómo decidir sin perseguir un ahorro falso', table('Qué revisar antes de mover un uso al horario nocturno', ['Pregunta', 'Si la respuesta es sí', 'Qué hacer'], [['¿Tu boleta tiene precios por hora?', 'Puede existir diferencia tarifaria real', 'Compara los cargos del pliego antes de mover consumos'], ['¿El equipo agrega calor a la casa?', 'Moverlo fuera de la tarde puede ayudar al confort', 'Ventila y usa sombra antes de encender climatización'], ['¿Usas varios equipos potentes juntos?', 'Separarlos puede reducir exigencia simultánea', 'Revisa instalación y no sobrecargues enchufes'], ['¿Solo quieres pagar menos en BT1 simple?', 'El horario no baja el precio del kWh', 'Reduce horas, carga o temperatura de uso']])],
  ],
  faqs: [
    ['¿La luz es más barata de noche en Chile?', 'En BT1 residencial simple, no. El kWh no cambia de precio por hora. Revisa tu boleta por si tienes una opción tarifaria distinta.'],
    ['¿Conviene lavar y secar de noche en verano?', 'Puede convenir para evitar calor interior o usar mejor la ventilación nocturna, pero no por un precio horario en una tarifa simple. Tender con sol evita energía de secado.'],
    ['¿Y si tengo paneles solares?', 'Ahí sí puede convenir mover consumos al horario de generación porque aumentas autoconsumo. Es una decisión de energía, no de tarifa BT1 horaria.'],
    ['¿Dónde compruebo mi tarifa?', 'En la boleta y en el pliego tarifario oficial de tu distribuidora. También puedes revisar la referencia comunal en la tabla de tarifas del sitio.']
  ],
 
  sources: [SOURCE.cneOpcionesTarifas, SOURCE.normasBT1, SOURCE.consejosVerano]
});

const veranoTermoElectricoPage = page({
  path: '/verano/termo-electrico/',
  title: 'Termo eléctrico en verano: consumo, vacaciones y seguridad',
  description: 'Qué determina el consumo de un termo eléctrico, qué hacer antes de vacaciones y por qué exigir certificación SEC antes de comprar o instalar.',
  answer: 'El consumo de un termo eléctrico depende sobre todo de cuánta agua caliente usas, de la temperatura elegida y de las pérdidas del estanque, no solo de los watts de la etiqueta. En vacaciones evita mantener agua caliente innecesariamente según el manual seguro del equipo, y al comprar exige certificación SEC visible.',
  sections: [
    ['consumo', 'Qué determina el consumo', `<p>Calentar agua exige energía proporcional a litros y al aumento de temperatura. Por eso dos termos con la misma potencia pueden producir cuentas distintas si una familia usa más agua caliente, si el estanque pierde más calor o si el equipo queda en un lugar frío. La potencia indica principalmente qué tan rápido puede recuperar temperatura.</p><p>Las medidas útiles son las mismas del agua caliente en general: duchas más cortas, aireadores cuando corresponda, temperatura regulada y reparación de goteos. No compensa sobredimensionar un equipo si la casa no usa ese volumen.</p>`],
    ['vacaciones', 'Antes de salir de vacaciones', `<ol><li>Revisa primero el manual o la recomendación del fabricante; no todos los sistemas se apagan igual.</li><li>Si el equipo permite apagado seguro y la casa quedará desocupada, evita mantener agua caliente sin uso durante días.</li><li>Al volver, deja tiempo de recalentamiento y revisa olor, fugas, válvula o comportamiento anómalo antes de exigirlo al máximo.</li><li>Si desconectas otros equipos, recuerda que el refrigerador con alimentos no entra en la misma lista.</li></ol><p>La rutina exacta depende del modelo y de la instalación. Si hay dudas de seguridad o la instalación es antigua, pide revisión de un instalador autorizado antes de manipular conexiones.</p><p><a href="/verano/consumo-vampiro-vacaciones/">Rutina de consumo en espera</a><a href="/verano/seguridad-electrica-calor/">Seguridad eléctrica</a></p>`],
    ['compra', 'Compra e instalación seguras', `<p>SEC documenta que el almacenador de agua caliente o termo es un producto que debe contar con certificado de aprobación para comercializarse en Chile. El sistema de certificación también recuerda que los productos regulados deben tener marcado SEC y, cuando aplique, etiqueta de eficiencia energética.</p><p>La certificación no significa que el litraje sea correcto para tu casa. Revisa número de personas, duchas simultáneas, espacio, alimentación eléctrica, protección, ubicación y mantención. Una instalación deficiente puede costar más que la diferencia entre dos modelos.</p><p><a href="/guias/verificar-sello-sec/">Verificar SELLO SEC</a><a href="/guias/etiqueta-eficiencia/">Leer etiqueta de eficiencia</a><a href="/guias/consumo-electrico-hogar/">Calcular kWh</a></p>`]
  ],
  faqs: [
    ['¿Los watts del termo son su consumo mensual?', 'No. Los watts indican potencia instantánea. El consumo mensual son kWh acumulados según agua caliente usada, temperatura, pérdidas y tiempo de operación.'],
    ['¿Conviene apagar el termo al irme de vacaciones?', 'Puede evitar mantener agua caliente sin uso, pero sigue el manual del fabricante y la instalación segura. No manipules electricidad o agua si hay dudas.'],
    ['¿Qué certificación debe tener un termo en Chile?', 'SEC documenta el almacenador de agua caliente como producto sujeto a certificación de aprobación. Exige marcado SEC visible y verifica el modelo cuando corresponda.'],
    ['¿Un termo más grande ahorra porque trabaja menos?', 'No necesariamente. Puede recuperar menos veces, pero también mantiene más agua caliente. El tamaño correcto depende del uso real del hogar.']
  ],
  sources: [SOURCE.termoSec, SOURCE.secCertificacion, SOURCE.consejos23, SOURCE.consejosVerano]
});


export const veranoPortatilPage = page({
  path: '/verano/aire-acondicionado-portatil/',
  title: 'Aire acondicionado portátil: cuándo conviene y cuánto consume',
  description: 'Qué exige un aire acondicionado portátil, cómo estimar su consumo en verano y cuándo conviene frente a un split o un ventilador en Chile.',
  answer: 'Un aire acondicionado portátil enfría de verdad, pero necesita sacar el aire caliente por una ventana o abertura mediante su ducto; sin esa salida solo recircula calor. Para la misma carga suele consumir igual o más que un split y ser más ruidoso, así que conviene sobre todo cuando no se puede instalar un equipo fijo, como en arriendos o piezas de uso ocasional.',
  sections: [
    ['como-funciona', 'Cómo funciona y qué exige', `<p>Un portátil es un equipo de refrigeración completo dentro de un mueble con ruedas. El aire caliente de la condensación debe salir al exterior por un ducto flexible; si el ducto queda dentro de la pieza, el equipo devuelve el calor al mismo ambiente y el consumo se dispara sin enfriar.</p><p>La guía oficial de buen uso del aire acondicionado recuerda que todo equipo necesita espacio para expulsar el calor de la unidad condensadora y que las aberturas mal selladas dejan entrar calor. En un portátil, la ventana con el kit de salida debe quedar lo más sellada posible.</p><ul><li>Exige el SELLO SEC del modelo exacto antes de comprar.</li><li>Calcula la capacidad como con cualquier equipo: superficie, orientación, ventanas y clima comunal.</li><li>Revisa el largo del ducto y si el kit de ventana sirve para corredera o abatible.</li></ul><p><a href="/verano/etiqueta-sec-aire-acondicionado/">Leer la etiqueta SEC</a><a href="/verano/instalacion-aire-acondicionado/">Comparar con instalación fija</a></p>`],
    ['consumo', 'Consumo y costo en verano', `<p>La potencia eléctrica real depende del modelo y de la carga; no copies un wattaje genérico. Escenarios ilustrativos con tarifa media simple $268,22/kWh: un equipo que en régimen consume 0,9 kW durante cuatro horas diarias gasta 108 kWh en 30 días, unos $28.968 al mes. El mismo equipo seis horas diarias gasta 162 kWh, unos $43.452. Son cálculos aritméticos, no una promesa de consumo de un modelo específico.</p><p>El Ministerio de Energía recomienda usar el aire acondicionado lo justo para mantener una temperatura promedio cercana a 24 °C y estima que cada grado de diferencia con el ambiente puede representar cerca de 7% de consumo energético. La recomendación aplica igual a un portátil que a un split.</p><p><a href="/btu/">Calcular BTU en mi comuna</a><a href="/verano/aire-acondicionado/">Costo del split en verano</a><a href="/verano/temperatura-aire-acondicionado/">Usar 24 °C</a></p>`],
    ['cuando', 'Cuándo conviene y cuándo no', table('Decisión rápida según situación', ['Situación', 'Portátil', 'Alternativa a evaluar'], [['Arriendo sin permiso de instalación', 'Suele ser la opción viable', 'Ventilador más medidas de sombra si el calor es ocasional'], ['Una pieza de uso diario en verano', 'Funciona, con ducto bien instalado', 'Split inverter si la propiedad lo permite'], ['Uso ocasional en días extremos', 'Puede bastar', 'Plan de ola de calor y ventilación cruzada'], ['Enfriar toda la vivienda', 'No es su fuerte', 'Calcular carga por zona antes de invertir']]) + `<p>Si vives en arriendo, las medidas reversibles suelen ser el primer filtro: cortinas, sellado, ventilación y ventilador no requieren permiso ni obra. El portátil es el paso siguiente cuando la carga térmica lo justifica y no hay opción de instalar un split.</p><p><a href="/energia-en-arriendo/">Medidas reversibles en arriendo</a><a href="/verano/ventilador-o-aire-acondicionado/">Ventilador o split</a><a href="/verano/ola-de-calor-hogar/">Plan para ola de calor</a></p>`]
  ],
  faqs: [
    ['¿Un aire acondicionado portátil enfría de verdad?', 'Sí, es un equipo de refrigeración real, pero solo si el ducto saca el aire caliente al exterior. Sin esa salida el calor vuelve a la misma pieza.'],
    ['¿Consume más que un split?', 'Para la misma carga suele consumir igual o más, porque muchos modelos usan un solo ducto y trabajan en condiciones menos favorables. Compara la eficiencia declarada del modelo exacto.'],
    ['¿Necesita instalación o permiso?', 'No requiere obra ni instalación fija, por eso es la opción típica en arriendos. Sí necesita una ventana o abertura para el ducto y un enchufe en buen estado.'],
    ['¿Sirve para una ola de calor?', 'Puede ayudar en una pieza cerrada y ocupada, siempre que esté bien dimensionado y venteado. En calor extremo la prioridad es la salud: hidratación, sombra y ventilación oportuna.']
  ],
  sources: [SOURCE.buenUsoAc, SOURCE.secCertificacion, SOURCE.fiscalizacionClima, SOURCE.consejosVerano]
});

export const veranoPiscinaPage = page({
  path: '/verano/piscina-bomba-consumo/',
  title: 'Bomba de piscina en verano: cuánto consume y cómo bajarlo',
  description: 'Cómo estimar el consumo eléctrico de la bomba de filtrado de una piscina, cuánto cambia con las horas de uso y qué revisar en seguridad eléctrica.',
  answer: 'La bomba de filtrado de una piscina puede ser de los mayores consumos de verano en una casa con piscina, porque funciona varias horas todos los días. El consumo mensual es watts de la placa divididos en mil, multiplicados por horas y días: una bomba de 750 W usada ocho horas diarias consume 180 kWh en 30 días, unos $48.280 con la tarifa media simple. La cifra exacta depende de la placa de tu equipo.',
  sections: [
    ['estimar', 'Cómo estimar el consumo real', `<p>Busca la potencia en watts en la placa o el manual de la bomba y usa la fórmula de kWh del sitio: watts ÷ 1.000 × horas × días. Escenarios ilustrativos con tarifa media simple $268,22/kWh: una bomba de 370 W durante seis horas diarias consume 66,6 kWh, unos $17.864 al mes; una de 750 W durante ocho horas consume 180 kWh, unos $48.280; una de 1.100 W durante ocho horas consume 264 kWh, unos $70.810. Son cálculos aritméticos para dimensionar la escala, no el consumo de un modelo específico.</p><p>Multiplica los kWh por el precio variable de tu propia comuna: la misma bomba no cuesta igual en todo Chile. Una comuna con tarifa de $137/kWh paga casi la mitad que una de $303/kWh por el mismo equipo.</p><p><a href="/consumo-electrico/">Calcular consumo por aparato</a><a href="/tarifas/">Revisar tarifa de mi comuna</a><a href="/guias/consumo-electrico-hogar/">Fórmula de kWh</a></p>`],
    ['horas', 'Horas de filtrado y hábitos', `<p>Las horas necesarias dependen del volumen de agua, la temperatura, el uso y el sistema de filtrado; no existe una cifra universal oficial. Lo que sí es general: el filtrado no necesita correr de noche y de día sin pausa, y un temporizador evita olvidos. Revisa la recomendación del fabricante o del especialista de piscinas para tu volumen antes de recortar horas de forma agresiva, porque el agua mal filtrada exige después más químicos y correcciones.</p><ul><li>Usa temporizador en vez de encendido manual.</li><li>Mantén limpios skimmer, prefiltro y filtro: un filtro sucio exige más trabajo a la bomba.</li><li>Cubrir la piscina reduce evaporación, suciedad y horas de corrección.</li><li>En vacaciones, define la rutina antes de cerrar la casa; no improvises apagados largos sin revisar el agua.</li></ul><p><a href="/verano/consumo-vampiro-vacaciones/">Rutina antes de vacaciones</a><a href="/verano/horario-uso-electrodomesticos/">Horario de uso y tarifa BT1</a></p>`],
    ['seguridad', 'Seguridad eléctrica alrededor del agua', `<p>Una bomba de piscina combina electricidad y agua, así que la instalación no es un terreno para improvisar: protecciones, conexión a tierra y cableado deben estar en regla y revisados por un instalador autorizado. SEC recuerda que los productos eléctricos regulados deben contar con certificación de seguridad para comercializarse en Chile; exige el SELLO SEC en bombas, tableros y artefactos asociados.</p><p>Si el equipo vibra más de lo normal, huele, gotea sobre partes eléctricas o dispara la protección, no lo uses hasta la revisión. La eficiencia nunca justifica arriesgar la seguridad.</p><p><a href="/guias/verificar-sello-sec/">Verificar SELLO SEC</a><a href="/verano/seguridad-electrica-calor/">Seguridad eléctrica en calor</a></p>`]
  ],
  faqs: [
    ['¿Cuánto consume una bomba de piscina al mes?', 'Depende de los watts de la placa y las horas de uso. Con tarifa media simple, 370 W durante seis horas diarias serían unos $17.864 al mes y 750 W durante ocho horas unos $48.280, como escenarios aritméticos ilustrativos.'],
    ['¿Conviene filtrar de noche?', 'En una tarifa BT1 simple el kWh no cambia de precio por hora, así que no hay ahorro tarifario. El horario importa para el cuidado del agua y el equipo, no para un precio distinto.'],
    ['¿Un temporizador ayuda a ahorrar?', 'Sí, porque evita olvidos y horas innecesarias. El ahorro real viene de filtrar solo las horas que el agua necesita según volumen, temperatura y uso.'],
    ['¿Puedo instalar o mover la bomba yo mismo?', 'No es recomendable: combina electricidad y agua. La instalación, protecciones y conexión a tierra deben quedar a cargo de un instalador autorizado.']
  ],
  sources: [SOURCE.secCertificacion, SOURCE.consejosVerano, SOURCE.consejos23]
});

export const etiquetaE2Page = page({
  path: '/etiqueta-e2-refrigeradores/',
  title: 'Etiqueta E2.0 de refrigeradores: cómo leer kWh/mes antes de comprar',
  description: 'Qué cambió con la nueva etiqueta de eficiencia de refrigeradores en Chile, cómo leer el consumo en kWh/mes y cómo usarlo con la tarifa de tu comuna.',
  answer: 'Desde el 31-10-2026 los refrigeradores nuevos certificados en Chile deben usar la etiqueta de eficiencia actualizada por el protocolo PE 1/17/2:2022, que reporta el consumo directamente en kWh/mes. Esa cifra permite comparar modelos con un número y estimar el costo real multiplicándola por el precio variable de tu comuna.',
  sections: [
    ['cambio', 'Qué cambió con la etiqueta E2.0', `<p>El protocolo PE 1/17/2:2022 de SEC actualiza la certificación y el etiquetado de refrigeradores con metodología IEC 62552. Para quien compra, la mejora práctica es directa: la etiqueta informa kWh/mes, un número comparable entre modelos, en vez de obligar a interpretar solo letras y consumos anuales.</p><p>La letra de eficiencia sigue existiendo, pero no basta: dos modelos con la misma letra pueden tener litros y consumos distintos. El número de kWh/mes es el dato que se convierte en dinero.</p>`],
    ['leer', 'Cómo leer los kWh/mes', table('Ejemplo ilustrativo con tarifa media simple $268,22/kWh', ['Etiqueta declara', 'kWh al año', 'Costo mensual medio', 'Costo anual medio'], [['16 kWh/mes', '192', '$4.292', '$51.498'], ['21 kWh/mes', '252', '$5.633', '$67.590'], ['30 kWh/mes', '360', '$8.047', '$96.559']]) + `<p>La diferencia entre 16 y 21 kWh/mes son 60 kWh al año, cerca de $16.093 anuales con la tarifa media. En la vida útil de un refrigerador eso puede superar con creces la diferencia de precio entre dos modelos. Son cálculos aritméticos con tarifa media simple; usa tu comuna para el valor real.</p><p>El consumo medido en laboratorio es una referencia de comparación: en casa cambia con temperatura ambiente, apertura de puerta, carga y ventilación del equipo. En verano, un refrigerador en una cocina calurosa trabaja más.</p><p><a href="/verano/refrigerador/">Refrigerador en verano</a><a href="/consumo-electrico/refrigerador/">Costo del refrigerador por comuna</a></p>`],
    ['comprar', 'Cómo usarlo al comprar', `<ol><li>Anota los kWh/mes de los modelos finalistas, no solo la letra.</li><li>Multiplica por el precio variable de tu comuna para estimar el costo mensual real.</li><li>Compara precio de compra más costo de uso en varios años, no solo el descuento del retail.</li><li>Verifica la certificación del modelo exacto y el litraje que tu casa necesita: un equipo sobredimensionado consume más aunque sea eficiente.</li></ol><p>Si la tienda no muestra la etiqueta nueva en un modelo certificado después de la fecha de entrada en vigencia, pide la ficha o el registro de certificación antes de asumir el consumo.</p><p><a href="/guias/etiqueta-eficiencia/">Leer la etiqueta de eficiencia</a><a href="/guias/verificar-sello-sec/">Verificar certificación SEC</a><a href="/precios/">Precios observados</a></p>`]
  ],
  faqs: [
    ['¿Desde cuándo rige la nueva etiqueta de refrigeradores?', 'Los refrigeradores nuevos certificados bajo el protocolo PE 1/17/2:2022 informan kWh/mes; la obligatoriedad para la certificación de refrigeradores aplica desde el 31-10-2026. Modelos antiguos certificados antes pueden conservar su documentación anterior.'],
    ['¿Qué es mejor, la letra o los kWh/mes?', 'Para comparar costos, los kWh/mes. La letra resume eficiencia relativa, pero el número mensual se multiplica directo por tu tarifa y muestra la diferencia en dinero.'],
    ['¿El consumo real será igual al de la etiqueta?', 'No exactamente: la medición es de laboratorio y sirve para comparar. Temperatura ambiente, aperturas, carga y ventilación modifican el consumo en casa.'],
    ['¿Cómo calculo el costo en mi comuna?', 'Multiplica los kWh/mes de la etiqueta por el precio variable $/kWh de tu comuna. La calculadora de refrigerador del sitio ya hace esa conversión con las tarifas comunales.']
  ],
  sources: [SOURCE.etiquetaRefrigerador, SOURCE.secCertificacion]
});


export const limiteInviernoPage = page({
  updated: '2026-11-29', updatedLabel: '29-11-2026',
  path: '/tarifas/limite-invierno-consumo-verano/',
  title: 'Límite de invierno: por qué importa tu consumo de diciembre y enero',
  description: 'Cómo el consumo residencial de octubre a marzo puede definir el límite de invierno y qué revisar en la boleta antes de abril.',
  answer: 'En las tarifas residenciales simples afectadas por esta regla, el consumo de octubre a marzo se usa para calcular un límite de invierno: el mayor valor entre ese promedio de verano aumentado en 20% y 350 kWh. Si el consumo de abril a septiembre supera ese límite, puede aplicarse un cargo de energía adicional. Por eso diciembre y enero no cambian el precio del kWh de verano, pero sí pueden influir en la boleta de invierno.',
  sections: [
    ['regla', 'La regla en palabras simples', `<p>La explicación oficial de la Biblioteca del Congreso Nacional describe dos temporadas: meses de menor exigencia entre el 1 de octubre y el 31 de marzo, y meses de mayor demanda entre el 1 de abril y el 30 de septiembre. Para clientes residenciales bajo la modalidad correspondiente, el límite de invierno se calcula como el mayor valor entre el promedio de consumo de octubre a marzo aumentado en 20% y 350 kWh.</p><p>No es una meta de ahorro ni una multa por consumir en verano. Es una referencia de consumo habitual que luego se compara con el invierno.</p>${table('Lectura ilustrativa de la fórmula, sin asignar un peso a tu boleta', ['Promedio octubre-marzo', 'Promedio + 20%', 'Piso reglamentario', 'Límite usado'], [['250 kWh/mes', '300 kWh', '350 kWh', '350 kWh'], ['400 kWh/mes', '480 kWh', '350 kWh', '480 kWh']])}`],
    ['calendario', 'Por qué diciembre y enero cuentan', `<p>Diciembre, enero, febrero y marzo forman parte del período de consumo que alimenta el promedio de verano. Un consumo excepcionalmente alto en esos meses —por ejemplo aire acondicionado, bomba de piscina, termo eléctrico o más personas en casa— puede elevar el límite posterior. Uno más bajo puede reducirlo hasta el piso de 350 kWh.</p><p>El efecto no es instantáneo ni aparece como línea separada en enero. Se vuelve relevante cuando llega la temporada de abril a septiembre y se compara el consumo mensual con el límite calculado.</p><p><a href="/verano/horario-uso-electrodomesticos/">Horarios y consumo real en verano</a><a href="/verano/aire-acondicionado/">Consumo de aire acondicionado</a><a href="/verano/piscina-bomba-consumo/">Bomba de piscina</a></p>`],
    ['boleta', 'Cómo comprobarlo en tu caso', `<ol><li>Busca en la boleta si aparece algún cargo por energía adicional de invierno o una referencia a consumo de horario punta.</li><li>Revisa tu consumo mensual en kWh durante octubre-marzo, no solo el monto en pesos.</li><li>Compara ese historial con abril-septiembre y guarda las boletas de referencia.</li><li>Si la línea no aparece o la tarifa no corresponde, pregunta a la distribuidora qué opción tarifaria tienes.</li></ol><p>La CNE recuerda que las opciones tarifarías tienen condiciones de aplicación y que la elección contratada rige por 12 meses salvo acuerdo con la concesionaria. No cambies de tarifa solo por una regla que no entiendes en tu boleta.</p><p><a href="/tarifas/">Ver tarifa comunal de referencia</a><a href="/guias/como-leer-tu-boleta-de-luz/">Leer la boleta</a><a href="/2027/como-leer-cambio-tarifa/">Comprobar el cambio de enero 2027</a></p>`]
  ],
  faqs: [
    ['¿El consumo de diciembre y enero puede afectar la cuenta de invierno?', 'Sí, en los clientes bajo la modalidad donde se calcula límite de invierno. Esos meses forman parte del promedio de octubre a marzo usado como referencia.'],
    ['¿La electricidad es más cara en verano por esta regla?', 'No. La regla no convierte el kWh de diciembre o enero en un kWh más caro. Incide en la referencia que puede compararse con el consumo de invierno.'],
    ['¿Todos los hogares tienen límite de invierno?', 'No necesariamente. Depende de la opción tarifaria y condiciones de aplicación. La boleta y la distribuidora son la comprobación correcta.'],
    ['¿Ahorrar en verano siempre conviene?', 'Sí por costo directo, pero no debes manipular el consumo solo para alterar una fórmula. Revisa primero si la regla efectivamente aparece en tu tarifa.']
  ],
  sources: [SOURCE.bcnLimiteInvierno, SOURCE.normasBT1, SOURCE.cneOpcionesTarifas]
});

export const electrodependientesPage = page({
  updated: '2026-11-29', updatedLabel: '29-11-2026',
  path: '/electrodependientes-corte-luz/',
  title: 'Personas electrodependientes: registro, respaldo y cortes de luz',
  description: 'Qué derechos tiene una persona electrodependiente en Chile, cómo inscribirse en el registro oficial y qué revisar antes de un corte de suministro.',
  answer: 'Una persona electrodependiente está en hospitalización domiciliaria y necesita conectarse, de forma continua o transitoria, a un elemento médico que requiere electricidad; sin ese suministro enfrenta riesgo vital o secuela grave. La inscripción en el registro oficial habilita protecciones como descuento del consumo médico asociado, atención preferente ante cortes, prohibición de corte por deuda y medidas de respaldo energético.',
  sections: [
    ['registro', 'Inscribirse y mantener los datos al día', `<p>La SEC explica que las empresas distribuidoras deben llevar un registro de personas electrodependientes en su zona. La inscripción requiere un certificado del médico tratante y puede realizarse por los canales de SEC, municipalidades con convenio, oficinas o canales de las distribuidoras.</p><p>En julio de 2026 el Ministerio de Energía y la SEC llamaron a inscribir y actualizar los antecedentes. Esa actualización importa porque el respaldo y la atención preferente dependen de que la dirección, el equipo y los datos de contacto sean correctos.</p><p>Fuente de inscripción: <a href="https://www.sec.cl/pacientes-electrodependientes/" rel="noopener" target="_blank">SEC, pacientes electrodependientes</a>.</p>`],
    ['derechos', 'Protecciones que no deben improvisarse', `<ul><li>Descuento del consumo eléctrico asociado al funcionamiento de los dispositivos médicos.</li><li>Atención preferencial para restablecer el suministro ante cortes no programados.</li><li>No corte del suministro por problemas de pago.</li><li>Medidas para mantener energizados los aparatos, como generador eléctrico o batería de respaldo en comodato temporal o permanente.</li></ul><p>El incumplimiento de la obligación de registro por parte de una distribuidora es una infracción gravísima según la SEC. Aun así, la familia no debe esperar una emergencia para comprobar que el equipo de respaldo existe y funciona.</p>`],
    ['plan', 'Plan doméstico antes del corte', `<ol><li>Confirma inscripción, dirección, número de cliente y teléfono de contacto.</li><li>Prueba el respaldo según las instrucciones entregadas por la empresa y registra fallas por escrito.</li><li>Guarda el contacto de la distribuidora y de SEC junto al equipo médico.</li><li>Ante un corte, reporta de inmediato y señala explícitamente que en la vivienda hay una persona electrodependiente inscrita.</li></ol><p>Esta página no reemplaza indicaciones médicas. La continuidad del equipo de salud debe coordinarse con el equipo tratante y la distribuidora.</p><p><a href="/guias/corte-luz-reclamo-sec/">Cómo reportar y reclamar por corte</a><a href="/subsidio-electrico/">Subsidio Eléctrico</a><a href="/tarifas/">Revisar tarifa comunal</a></p>`]
  ],
  faqs: [
    ['¿Quién califica como persona electrodependiente?', 'Una persona en hospitalización domiciliaria que necesita conectarse a un elemento de uso médico alimentado por electricidad, de forma continua o transitoria, y que sin ese suministro estaría en riesgo vital o de secuela funcional severa grave.'],
    ['¿Qué documento se necesita para inscribirse?', 'La SEC indica que se requiere un certificado del médico tratante. El trámite puede hacerse por los canales oficiales habilitados.'],
    ['¿La empresa puede cortar la luz por deuda?', 'Para una persona electrodependiente inscrita, la normativa descrita por SEC establece que no puede cortarse el suministro por problemas de pago.'],
    ['¿Qué hago si el equipo de respaldo falla?', 'Reporta la falla a la distribuidora y deja respaldo escrito. Ante un corte activo, informa que hay una persona electrodependiente inscrita y sigue el plan definido con el equipo tratante.']
  ],
  sources: [SOURCE.secElectrodependientes, SOURCE.secElectrodependientes2026]
});

export const secadoraVeranoPage = page({
  updated: '2026-11-29', updatedLabel: '29-11-2026',
  path: '/verano/secadora-ropa-o-tender/',
  title: 'Secadora de ropa o tender en verano: cuánto puede costar cada ciclo',
  description: 'Cómo estimar el costo de una secadora eléctrica por ciclo, cuándo tender al sol evita ese consumo y por qué el aseo de ropa no es el mayor uso energético del hogar.',
  answer: 'Tender la ropa en verano evita casi todo el consumo eléctrico del secado; la secadora solo se justifica cuando lluvia, humedad, espacio, alergia o tiempo lo hacen necesario. Para estimar el costo, multiplica la potencia real del equipo por horas de ciclo, divide por 1.000 y multiplica por tu tarifa $/kWh. El aseo de ropa completo representa cerca de 3% del consumo residencial por uso final, según el estudio del Ministerio de Energía, así que conviene optimizarlo sin perder de vista calefacción y agua caliente.',
  sections: [
    ['cuenta', 'La cuenta por ciclo', `<p>Una secadora no consume lo mismo en todos los ciclos: carga, humedad inicial, tipo de tejido, temperatura y tecnología cambian el tiempo real. La fórmula correcta es <strong>watts × horas ÷ 1.000 = kWh</strong>. Después multiplica por el precio variable de tu comuna.</p>${table('Escenarios aritméticos transparentes con tarifa media $268,22/kWh; no son consumos oficiales de un modelo', ['Supuesto editable', 'kWh por ciclo', 'Costo por ciclo', '12 ciclos/mes'], [['1.000 W durante 1 h', '1,0', '$268', '$3.219'], ['2.000 W durante 1 h', '2,0', '$536', '$6.437'], ['2.000 W durante 1,5 h', '3,0', '$805', '$9.656']])}<p>Si tu equipo indica consumo por ciclo en la etiqueta o manual, usa ese dato antes que la potencia máxima. La potencia máxima no siempre se mantiene durante todo el ciclo.</p><p><a href="/tarifas/">Buscar tarifa comunal</a><a href="/guias/consumo-electrico-hogar/">Repasar la fórmula de kWh</a></p>`],
    ['verano', 'Cuándo tender gana', `<p>En verano, sol, viento y menor humedad ambiental pueden secar ropa sin electricidad. Tender con buena separación entre prendas, centrifugado completo y circulación de aire reduce el tiempo. En zonas húmedas o lluviosas el beneficio es menor, pero sigue existiendo cuando hay una ventana de buen tiempo.</p><p>No conviene convertir el interior de la casa en una pieza húmeda durante días: la humedad puede empeorar sensación, olor y condensación. Si tiendes interior, ventila y evita bloquear pasillos o fuentes de calor.</p>`],
    ['contexto', 'Priorizar sin exagerar', `<p>El estudio de consumos en hogares del Ministerio de Energía estimó que calefacción/climatización y agua caliente concentraban 73% del consumo energético residencial por uso final. El aseo de ropa —lavado, secado y planchado— correspondía a 3%. Por eso tender ayuda, pero no reemplaza medidas mayores como revisar termo, calefacción, aire acondicionado o refrigerador.</p><p>La guía Mi Casa Eficiente recomienda usar la energía de manera justa y necesaria y enseña a comparar consumo mensual en kWh con la boleta. Esa lectura permite comprobar si los ciclos de secadora realmente explican un alza.</p><p><a href="/verano/horario-uso-electrodomesticos/">Horarios y consumo real</a><a href="/verano/termo-electrico/">Termo eléctrico</a><a href="/consumo-electrico/lavadora/">Costo de lavadora por comuna</a></p>`]
  ],
  faqs: [
    ['¿Tender la ropa ahorra electricidad?', 'Sí, porque evita gran parte del consumo de la secadora. El ahorro real depende de cuántos ciclos dejas de usar y de los kWh por ciclo del equipo.'],
    ['¿La secadora es uno de los mayores consumos del hogar?', 'Normalmente no al nivel de calefacción o agua caliente. El estudio ministerial asignó 3% del consumo residencial por uso final al conjunto de lavado, secado y planchado.'],
    ['¿Cómo calculo mi costo real?', 'Usa el consumo por ciclo del manual o etiqueta si existe. Si solo tienes watts, multiplica watts por horas y divide por 1.000 para obtener kWh; luego multiplica por tu tarifa.'],
    ['¿Conviene secar de noche porque la tarifa es más barata?', 'En una tarifa BT1 residencial simple el kWh no cambia por hora. La decisión depende de humedad, ventilación, uso del espacio y conveniencia, no de un precio nocturno inexistente en esa tarifa.']
  ],
  sources: [SOURCE.estudioHogares, SOURCE.miCasaEficiente, SOURCE.cneOpcionesTarifas]
});

export const EDITORIAL_PAGES = [
  cuentasLuz2027Page,
  subsidioElectricoPage,
  calefaccionPage,
  pdaHubPage,
  ...pdaPages,
  recambioHubPage,
  ...recambioCityPages,
  lenaPelletPage,
  veranoHubPage,
  veranoAirePage,
  veranoVentiladorPage,
  veranoOlaCalorPage,
  veranoVentiladorNochePage,
  veranoLucesNavidenasPage,
  veranoRefrigeradorPage,
  veranoSecAirePage,
  veranoSolarNetbillingPage,
  veranoSombraVentanasPage,
  energiaArriendoPage,
  medidorNetbilling2027Page,
  cambioTarifa2027Page,
  veranoInstalacionAirePage,
  veranoTemperaturaAirePage,
  veranoPortatilPage,
  veranoPiscinaPage,
  etiquetaE2Page,
  veranoHorarioUsoPage,
  veranoTermoElectricoPage,
  veranoSeguridadElectricaPage,
  veranoConsumoVampiroPage,
  limiteInviernoPage,
  electrodependientesPage,
  secadoraVeranoPage
];

export const variation2027Json = {
  name: 'Variación promedio de cuentas residenciales por región, primer semestre 2027',
  updated: CONTENT_UPDATED,
  unit: 'percent',
  nationalAverage: -4.4,
  license: 'Resumen editorial de cifras públicas oficiales; cite la fuente primaria y la fecha.',
  methodology: 'Variación promedio regional informada con el Informe Técnico Definitivo del Precio Nudo Promedio enero 2027. No es la variación final de un pliego comunal específico.',
  sources: [SOURCE.itd, SOURCE.resolucion650, SOURCE.baja2027].map(([name, url]) => ({ name, url })),
  regions: REGIONAL_VARIATIONS_2027.map(({ region, slug, change }) => ({ region, slug, changePercent: change }))
};
