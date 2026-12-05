/* =========================================================
   Portafolio · Karina Pantoja González
   ---------------------------------------------------------
   PARA AGREGAR O EDITAR PROYECTOS: modifica la lista PROYECTOS.
   - imagenes: rutas dentro de assets/img/proyectos/...
     (la primera imagen es la portada de la tarjeta)
   - videos: enlaces de Instagram (reel), YouTube, Vimeo o un
     archivo .mp4 dentro de assets/video/
   - enlaces: botones del proyecto (Behance, sitio web, etc.)
   ========================================================= */

// Enlace de tu perfil de Behance
const BEHANCE_PERFIL = 'https://www.behance.net/kapango';

// Categorías (filtros) en los dos idiomas
const CATEGORIAS = {
  branding:  { es: 'Branding', en: 'Branding' },
  redes:     { es: 'Redes sociales', en: 'Social media' },
  motion:    { es: '3D y motion', en: '3D & motion' },
  editorial: { es: 'Editorial', en: 'Editorial' },
  foto:      { es: 'Fotografía', en: 'Photography' }
};

// Portada del panel (600 × 1200 px): assets/img/proyectos/<carpeta>/portada.jpg
const portada = carpeta => `assets/img/proyectos/${carpeta}/portada.jpg`;

// Función corta para no repetir rutas: img('flavorbite', 4) → 4 imágenes 01.jpg … 04.jpg
const img = (carpeta, cantidad) =>
  Array.from({ length: cantidad }, (_, i) =>
    `assets/img/proyectos/${carpeta}/${String(i + 1).padStart(2, '0')}.jpg`);

/* Cada texto va en los dos idiomas: { es: '…', en: '…' }.
   Un texto que no cambia (un nombre propio) puede ir solo: 'FlavorBite' */
const PROYECTOS = [
  {
    titulo: { es: 'Banco de Sangre FVL', en: 'FVL Blood Bank' },
    cliente: 'Fundación Valle del Lili',
    categorias: ['branding', 'redes'],
    descripcion: {
      es: 'Rediseño de la identidad visual del Banco de Sangre: logotipo, sistema gráfico, versiones de color, aplicaciones, piezas impresas y revista institucional. También grabé y edité reels para sus campañas de donación.',
      en: 'Visual identity redesign for the Blood Bank: logo, graphic system, color versions, applications, print pieces and institutional magazine. I also shot and edited reels for its blood-donation campaigns.'
    },
    herramientas: ['Illustrator', 'Photoshop', 'InDesign', 'Premiere Pro'],
    portada: portada('banco-de-sangre'),
    imagenes: img('banco-de-sangre', 27),
    videos: [
      'https://www.instagram.com/reel/DK4e8HOOgVo/',
      'https://www.instagram.com/reel/DHOU9JPsuM4/',
      'https://www.instagram.com/reel/DF6NpqNSIyy/',
      'https://www.instagram.com/reel/DIemrH1PxHE/'
    ],
    enlaces: [{ texto: { es: 'Ver en Behance', en: 'View on Behance' }, url: 'https://www.behance.net/gallery/237011243/Banco-de-Sangre-FVL-Visual-Identity' }]
  },
  {
    titulo: 'FlavorBite',
    cliente: { es: 'Identidad visual · Hamburguesería gourmet', en: 'Visual identity · Gourmet burger restaurant' },
    categorias: ['branding'],
    descripcion: {
      es: 'Marca para una hamburguesería gourmet: logotipo, áreas de seguridad, tipografía, sistema de color, variaciones del logo, empaques, piezas impresas y campaña para redes.',
      en: 'Brand for a gourmet burger restaurant: logo, clear space, typography, color system, logo variations, packaging, print pieces and a social media campaign.'
    },
    herramientas: ['Illustrator', 'Photoshop', { es: 'IA creativa', en: 'Creative AI' }],
    portada: portada('flavorbite'),
    imagenes: img('flavorbite', 9),
    videos: [],
    enlaces: [{ texto: { es: 'Ver en Behance', en: 'View on Behance' }, url: 'https://www.behance.net/gallery/241940503/FlavorBite-Visual-Identity' }]
  },
  {
    titulo: { es: 'Sistema y Composición Visual', en: 'Visual System & Composition' },
    cliente: { es: 'Campaña «Latidos» · Banco de Sangre FVL × Javeriana Cali', en: '“Latidos” campaign · FVL Blood Bank × Javeriana Cali' },
    categorias: ['branding', 'editorial'],
    descripcion: {
      es: '«Latidos: ecos de amor, pulsos de vida». Sistema visual para la campaña de donación de sangre en la Pontificia Universidad Javeriana Cali con el Banco de Sangre de la Fundación Valle del Lili: galería de historias, afiches, folleto, pasaporte del donante y llaveros.',
      en: '“Latidos: echoes of love, pulses of life.” A visual system for the blood drive at Pontificia Universidad Javeriana Cali with Fundación Valle del Lili’s Blood Bank: story gallery, posters, brochure, donor passport and keychains.'
    },
    herramientas: ['Illustrator', 'Photoshop', 'InDesign'],
    portada: portada('latidos-javeriana'),
    imagenes: img('latidos-javeriana', 12),
    videos: [],
    enlaces: [{ texto: { es: 'Ver en Behance', en: 'View on Behance' }, url: 'https://www.behance.net/gallery/241453195/Sistema-y-Composicion-Visual-Proyecto-Acadmico' }]
  },
  {
    titulo: 'Caña Agria',
    cliente: { es: 'Identidad visual · Tradición hecha salud', en: 'Visual identity · Tradition made health' },
    categorias: ['branding'],
    descripcion: {
      es: 'Identidad para una marca de bebida tradicional: logotipo, construcción y modulación, paleta de color, iconografía, versiones y aplicaciones de producto.',
      en: 'Identity for a traditional drink brand: logo, construction and modular grid, color palette, iconography, versions and product applications.'
    },
    herramientas: ['Illustrator', 'Photoshop', { es: 'IA creativa', en: 'Creative AI' }],
    portada: portada('cana-agria'),
    imagenes: img('cana-agria', 16),
    videos: [],
    enlaces: []
  },
  {
    titulo: 'Hearsay Gastro Lounge',
    cliente: '606 Marketing Agency · Landmark Hospitality (Houston)',
    categorias: ['redes', 'editorial'],
    descripcion: {
      es: 'Stories, posts, banners, table flyers y menús para Hearsay y Tavern by Hearsay en Houston: Spice Route Wednesdays, Navidad, Halloween y menús de temporada, adaptados a formatos digitales e impresos, con fotografía gastronómica creada con IA.',
      en: 'Stories, posts, banners, table flyers and menus for Hearsay and Tavern by Hearsay in Houston: Spice Route Wednesdays, Christmas, Halloween and seasonal menus, adapted to digital and print formats, with AI-generated food photography.'
    },
    herramientas: ['Photoshop', 'Illustrator', 'Google Flow', 'Nano Banana'],
    portada: portada('hearsay'),
    imagenes: img('hearsay', 31),
    videos: [],
    enlaces: []
  },
  {
    titulo: '51fifteen',
    cliente: '606 Marketing Agency · Landmark Hospitality (Houston)',
    categorias: ['redes', 'editorial'],
    descripcion: {
      es: 'Stories y banners para 51fifteen: Christmas on Fifth, Thanksgiving, Early Bird Club y platos de temporada, con una línea elegante y sobria.',
      en: 'Stories and banners for 51fifteen: Christmas on Fifth, Thanksgiving, Early Bird Club and seasonal dishes, in an elegant, restrained style.'
    },
    herramientas: ['Photoshop', 'Illustrator', { es: 'IA creativa', en: 'Creative AI' }],
    portada: portada('51fifteen'),
    imagenes: img('51fifteen', 6),
    videos: [],
    enlaces: []
  },
  {
    titulo: 'Guacamayas',
    cliente: { es: 'Heladería y restaurante', en: 'Ice-cream shop & restaurant' },
    categorias: ['redes'],
    descripcion: {
      es: 'Posts, carruseles y stories para Instagram de un negocio familiar con 34 años de trayectoria: fechas especiales, temporadas, nuevos productos y horarios.',
      en: 'Instagram posts, carousels and stories for a 34-year-old family business: special dates, seasons, new products and opening hours.'
    },
    herramientas: ['Photoshop', 'Illustrator', 'Canva'],
    portada: portada('guacamayas'),
    imagenes: img('guacamayas', 18),
    videos: [],
    enlaces: []
  },
  {
    titulo: 'Distrito Moda',
    cliente: { es: 'Pasarela USB Cali · 2024 y 2025', en: 'USB Cali runway · 2024 & 2025' },
    categorias: ['motion'],
    descripcion: {
      es: 'Animaciones 3D proyectadas en pasarela para las colecciones «El Taller de los Sueños» (2024) y «Ecos Silvestres» (2025), creadas junto a diseñadores de vestuario y el equipo creativo.',
      en: '3D animations projected on the runway for the collections “El Taller de los Sueños” (2024) and “Ecos Silvestres” (2025), made with fashion designers and the creative team.'
    },
    herramientas: ['Blender', 'After Effects', 'Premiere Pro'],
    imagenes: img('distrito-moda', 9),
    videos: [
      'assets/video/distrito-moda-1.mp4',
      'assets/video/distrito-moda-2.mp4',
      'https://www.instagram.com/reel/DLbWuPDNWu4/'
    ],
    enlaces: []
  },
  {
    titulo: 'Gentili',
    cliente: { es: 'Proyecto de grado', en: 'Thesis project' },
    categorias: ['branding'],
    descripcion: {
      es: 'Asistente conversacional inteligente para orientar sobre educación sexual e ITS de forma clara, confiable y empática. Proyecto desarrollado junto a Steven Brito.',
      en: 'An intelligent conversational assistant that offers clear, reliable and empathetic guidance on sex education and STIs. Developed with Steven Brito.'
    },
    herramientas: [{ es: 'Diseño de interfaz', en: 'Interface design' }, { es: 'IA conversacional', en: 'Conversational AI' }],
    portada: portada('gentili'),
    imagenes: img('gentili', 10),
    videos: [],
    enlaces: [{ texto: { es: 'Ver proyecto', en: 'View project' }, url: 'https://bibliotecadigital.usb.edu.co/entities/publication/4f4f55af-e9a5-4e7c-8dcf-2b6175dbfa84' }]
  },
  {
    titulo: 'Sueños de Noa',
    cliente: { es: 'Catálogo de producto', en: 'Product catalog' },
    categorias: ['editorial'],
    descripcion: {
      es: 'Diseño editorial de catálogo: portada, retícula y diagramación de producto.',
      en: 'Editorial catalog design: cover, grid and product layout.'
    },
    herramientas: ['InDesign', 'Photoshop'],
    imagenes: img('suenos-de-noa', 5),
    videos: [],
    enlaces: []
  },
  {
    titulo: { es: 'Cuento interactivo', en: 'Interactive storybook' },
    cliente: { es: 'Ingeniería de papel y experiencia háptica', en: 'Paper engineering & haptic experience' },
    categorias: ['editorial'],
    descripcion: {
      es: 'Propuesta de rediseño de un cuento infantil con ingeniería de papel y una versión digital interactiva.',
      en: 'A redesign proposal for a children’s story with paper engineering and an interactive digital version.'
    },
    herramientas: ['Illustrator', 'Genially'],
    imagenes: img('cuento-interactivo', 3),
    videos: [],
    enlaces: [{ texto: { es: 'Ver cuento interactivo', en: 'Open the interactive story' }, url: 'https://view.genially.com/66ff7dc39b2ca5d6ff620278/interactive-content-cuento-interactivo' }]
  },
  {
    titulo: { es: 'Modelado y animación 3D', en: '3D modeling & animation' },
    cliente: { es: 'Personajes y escenas', en: 'Characters and scenes' },
    categorias: ['motion'],
    descripcion: {
      es: 'Personajes y escenas modelados en Blender, además de animaciones 2D y 3D como «Crecerán flores» y una pieza para The Ordinary.',
      en: 'Characters and scenes modeled in Blender, plus 2D and 3D animations such as “Crecerán flores” and a piece for The Ordinary.'
    },
    herramientas: ['Blender', 'Animate', 'After Effects'],
    imagenes: img('modelado-3d', 5),
    videos: [], // agrega aquí tus animaciones: 'assets/video/creceran-flores.mp4' o un enlace de YouTube
    enlaces: []
  },
  {
    titulo: 'Bahía Solano',
    cliente: { es: 'Fotografía', en: 'Photography' },
    categorias: ['foto'],
    descripcion: {
      es: 'Serie fotográfica en el Pacífico colombiano: atardeceres, playa, tortugas y vida silvestre.',
      en: 'A photo series on Colombia’s Pacific coast: sunsets, beach, turtles and wildlife.'
    },
    herramientas: [{ es: 'Fotografía', en: 'Photography' }],
    imagenes: img('fotografia', 7),
    videos: [],
    enlaces: []
  }
];

/* =========================================================
   A partir de aquí no necesitas cambiar nada
   ========================================================= */

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const dosDigitos = n => String(n).padStart(2, '0');
const limitar = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const { t, loc } = I18N;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nombreCategoria = c => loc(CATEGORIAS[c]);

// Idioma: se aplica antes de armar las marquesinas para que copien el texto correcto
I18N.iniciar();

/* ---------- Navegación ---------- */
const menu = $('#menu');
const toggle = $('#navToggle');
function cerrarMenu() {
  menu.classList.remove('abierto');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', t('nav.abrir'));
}
toggle.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  toggle.setAttribute('aria-expanded', abierto);
  toggle.setAttribute('aria-label', abierto ? t('nav.cerrar') : t('nav.abrir'));
});
$$('a', menu).forEach(a => a.addEventListener('click', cerrarMenu));
$$('.enlace-behance').forEach(a => { a.href = BEHANCE_PERFIL; });
$('#anio').textContent = new Date().getFullYear();

// La portada entra de borroso a nítido
requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove('cargando')));

/* =========================================================
   CINTA: una línea azul que fluye por toda la página,
   da una vuelta en la portada y se dibuja mientras bajas
   ========================================================= */
const principal = $('main');
const cinta = $('#cinta');
const cintaLinea = $('#cintaLinea');
const cintaBrillo = $('#cintaBrillo');
let largoCinta = 0;

function curvaSuave(puntos) {
  // Curva Catmull-Rom convertida a curvas Bézier: pasa por todos los puntos sin quiebres
  let d = `M${puntos[0][0].toFixed(1)} ${puntos[0][1].toFixed(1)}`;
  for (let i = 0; i < puntos.length - 1; i++) {
    const p0 = puntos[i - 1] || puntos[i];
    const p1 = puntos[i];
    const p2 = puntos[i + 1];
    const p3 = puntos[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

function trazarCinta() {
  const W = principal.clientWidth;
  const H = principal.offsetHeight;
  const movil = W < 700;
  // Ondas continuas: la cinta baja por la página de lado a lado,
  // como una ola suave, sin vueltas ni círculos.
  const alto = movil ? 900 : 1100;              // alto de cada ola completa (px)
  const amplitud = W * (movil ? 0.36 : 0.38);   // cuánto se abre hacia los lados
  const puntos = [];
  for (let y = -80; y <= H + 80; y += 12) {
    const x = W * 0.5 + amplitud * Math.sin((y / alto) * Math.PI * 2 + 0.6);
    puntos.push([x, y]);
  }
  cinta.setAttribute('width', W);
  cinta.setAttribute('height', H);
  cinta.setAttribute('viewBox', `0 0 ${W} ${H}`);
  cinta.style.height = H + 'px';
  cinta.style.setProperty('--grosor', movil ? '22px' : '40px');
  const d = 'M' + puntos.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
  cintaLinea.setAttribute('d', d);
  cintaBrillo.setAttribute('d', d);
  largoCinta = cintaLinea.getTotalLength();
  [cintaLinea, cintaBrillo].forEach(p => { p.style.strokeDasharray = largoCinta; });
  dibujarCinta();
}

function dibujarCinta() {
  const H = principal.offsetHeight;
  const avance = sinMovimiento ? 1 : limitar((window.scrollY + window.innerHeight * 0.9) / H);
  const hueco = (largoCinta * (1 - avance)).toFixed(1);
  cintaLinea.style.strokeDashoffset = hueco;
  cintaBrillo.style.strokeDashoffset = hueco;
}

let pendiente = false;
window.addEventListener('scroll', () => {
  if (pendiente) return;
  pendiente = true;
  requestAnimationFrame(() => { pendiente = false; dibujarCinta(); });
}, { passive: true });

let esperaTrazo;
const reTrazar = () => { clearTimeout(esperaTrazo); esperaTrazo = setTimeout(trazarCinta, 120); };
new ResizeObserver(reTrazar).observe(principal);
window.addEventListener('load', trazarCinta);
if (document.fonts) document.fonts.ready.then(trazarCinta);

/* =========================================================
   PROYECTOS: paneles verticales de color
   (número grande cortado · nombre · categoría · imagen abajo)
   ========================================================= */
const galeria = $('#galeria');
const filtrosCaja = $('#filtros');
const letras = $('#letrasProyectos');
let filtroActivo = 'todos';

function pintarLetras() {
  // P R O Y E C T O S  /  P R O J E C T S — cada letra se reparte a lo ancho
  letras.innerHTML = [...t('proy.titulo').toUpperCase()].map(l => `<span>${esc(l)}</span>`).join('');
}

function pintarFiltros() {
  filtrosCaja.innerHTML = ['todos', ...Object.keys(CATEGORIAS)].map(c => `
    <button type="button" class="filtro${c === filtroActivo ? ' activo' : ''}" data-filtro="${c}" aria-pressed="${c === filtroActivo}">
      ${esc(c === 'todos' ? t('proy.todos') : nombreCategoria(c))}
    </button>`).join('');
}

// Colores de los paneles: se repiten en este orden (todos de la paleta)
const TONOS = ['naranja', 'agua', 'mantequilla', 'azul', 'agua-claro', 'crema'];

function pintarProyectos() {
  galeria.innerHTML = PROYECTOS.map((p, i) => {
    const titulo = esc(loc(p.titulo));
    return `
    <li class="panel panel--${TONOS[i % TONOS.length]} revelar" data-categorias="${p.categorias.join(' ')}">
      <button type="button" class="panel__boton" data-indice="${i}" aria-label="${esc(t('proy.abrir'))}: ${titulo}">
        <span class="panel__cabeza">
          <span class="panel__num" aria-hidden="true"><span>${dosDigitos(i + 1)}</span></span>
          <span class="panel__titulo">${titulo}</span>
          <span class="panel__sub">${esc(p.categorias.map(nombreCategoria).join(' · '))}</span>
        </span>
        <span class="panel__img">
          ${(p.portada || p.imagenes[0])
            ? `<img src="${p.portada || p.imagenes[0]}" alt="" loading="lazy" decoding="async">`
            : '<span class="panel__vacio"><svg><use href="#isotipo"/></svg></span>'}
        </span>
      </button>
    </li>`;
  }).join('');
  aplicarFiltro();
  $$('.panel', galeria).forEach((el, i) => {
    el.style.transitionDelay = `${(i % 6) * 60}ms`;
    observador ? observador.observe(el) : el.classList.add('visible');
  });
}

function aplicarFiltro() {
  $$('.panel', galeria).forEach(c => {
    c.hidden = filtroActivo !== 'todos' && !c.dataset.categorias.split(' ').includes(filtroActivo);
  });
}

galeria.addEventListener('click', e => {
  const b = e.target.closest('.panel__boton');
  if (b) abrirProyecto(Number(b.dataset.indice));
});

filtrosCaja.addEventListener('click', e => {
  const boton = e.target.closest('.filtro');
  if (!boton) return;
  filtroActivo = boton.dataset.filtro;
  $$('.filtro', filtrosCaja).forEach(b => {
    b.classList.toggle('activo', b === boton);
    b.setAttribute('aria-pressed', String(b === boton));
  });
  aplicarFiltro();
});

/* ---------- Videos: convierte enlaces en reproductores ---------- */
function crearVideo(url) {
  const ig = url.match(/instagram\.com\/(?:reel|p)\/([\w-]+)/);
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([\w-]{11})/);
  const vm = url.match(/vimeo\.com\/(\d+)/);
  const esVertical = ig || url.includes('/shorts/');
  let contenido;
  if (ig) contenido = `<iframe src="https://www.instagram.com/reel/${ig[1]}/embed" loading="lazy" allowfullscreen title="${t('modal.videoIg')}"></iframe>`;
  else if (yt) contenido = `<iframe src="https://www.youtube.com/embed/${yt[1]}" loading="lazy" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen title="${t('modal.videoYt')}"></iframe>`;
  else if (vm) contenido = `<iframe src="https://player.vimeo.com/video/${vm[1]}" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${t('modal.videoVm')}"></iframe>`;
  else contenido = `<video src="${url}" controls playsinline preload="none"${url.endsWith('.mp4') ? ` poster="${url.replace(/\.mp4$/, '.jpg')}"` : ''}></video>`;
  return `<div class="video ${esVertical ? 'video--vertical' : 'video--horizontal'}">${contenido}</div>`;
}

/* ---------- Proyecto abierto (modal con carrusel) ---------- */
const modal = $('#modal');
const pista = $('#carruselPista');
const contador = $('#carruselContador');
const btnAnt = $('#carruselAnt');
const btnSig = $('#carruselSig');
let actual = 0;
let total = 0;
let ultimoFoco = null;
let proyectoAbierto = null;

function irA(n) {
  actual = (n + total) % total;
  pista.style.transform = `translateX(-${actual * 100}%)`;
  contador.textContent = total > 1 ? `${dosDigitos(actual + 1)} / ${dosDigitos(total)}` : '';
}

function abrirProyecto(i) {
  const p = PROYECTOS[i];
  const primeraVez = proyectoAbierto !== i || modal.hidden;
  if (modal.hidden) ultimoFoco = document.activeElement;
  proyectoAbierto = i;
  $('#modalCategoria').textContent = `${dosDigitos(i + 1)} · ${p.categorias.map(nombreCategoria).join(' · ')}`;
  $('#modalTitulo').textContent = loc(p.titulo);
  $('#modalCliente').textContent = loc(p.cliente);
  $('#modalDescripcion').textContent = loc(p.descripcion);
  $('#modalHerramientas').textContent = p.herramientas.map(loc).join(' · ');
  const esReel = u => /instagram\.com\/(reel|p)\//.test(u);
  const reels = p.videos.filter(esReel);
  if (primeraVez) $('#modalVideos').innerHTML = p.videos.filter(u => !esReel(u)).map(crearVideo).join('');
  $('#modalEnlaces').innerHTML = [
    ...p.enlaces.map(e => `<a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(loc(e.texto))} ↗</a>`),
    ...reels.map((u, n) => `<a class="enlace-reel" href="${esc(u)}" target="_blank" rel="noopener">${t('modal.reel')}${reels.length > 1 ? ' ' + (n + 1) : ''} ↗</a>`)
  ].join('');
  if (!primeraVez) return; // cambio de idioma con el proyecto abierto: solo textos

  const imagenes = p.imagenes.length ? p.imagenes : [null];
  total = imagenes.length;
  pista.innerHTML = imagenes.map((src, n) => `
    <div class="carrusel__slide">
      ${src
        ? `<img src="${src}" alt="${esc(loc(p.titulo))} – ${t('proy.imagen')} ${n + 1} ${t('proy.de')} ${total}" ${n > 0 ? 'loading="lazy"' : ''}>`
        : `<svg style="width:70px;height:84px;color:var(--oceano)" aria-hidden="true"><use href="#isotipo"/></svg>`}
    </div>`).join('');
  btnAnt.hidden = btnSig.hidden = total < 2;
  irA(0);
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  $('.modal__cerrar', modal).focus();
}

function cerrarModal() {
  modal.hidden = true;
  proyectoAbierto = null;
  document.body.style.overflow = '';
  $('#modalVideos').innerHTML = '';
  if (ultimoFoco) ultimoFoco.focus();
}
$$('[data-cerrar]', modal).forEach(el => el.addEventListener('click', cerrarModal));
btnAnt.addEventListener('click', () => irA(actual - 1));
btnSig.addEventListener('click', () => irA(actual + 1));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('abierto')) cerrarMenu();
  if (modal.hidden) return;
  if (e.key === 'Escape') cerrarModal();
  if (e.key === 'ArrowLeft' && total > 1) irA(actual - 1);
  if (e.key === 'ArrowRight' && total > 1) irA(actual + 1);
});
let inicioX = null;
pista.addEventListener('touchstart', e => { inicioX = e.touches[0].clientX; }, { passive: true });
pista.addEventListener('touchend', e => {
  if (inicioX === null || total < 2) return;
  const dx = e.changedTouches[0].clientX - inicioX;
  if (Math.abs(dx) > 40) irA(actual + (dx < 0 ? 1 : -1));
  inicioX = null;
});

/* =========================================================
   MARQUESINAS INFINITAS
   Repite el contenido hasta llenar la pantalla y lo duplica:
   la cinta se mueve la mitad de su ancho y vuelve a empezar
   sin que se note el salto.
   ========================================================= */
function prepararMarquesinas() {
  $$('.marquesina').forEach(m => {
    const pista = $('.marquesina__pista', m);
    const grupo = $('.marquesina__grupo', pista);
    const base = grupo.innerHTML;
    let vueltas = 0;
    while (grupo.scrollWidth < window.innerWidth * 1.2 && vueltas < 10) {
      grupo.insertAdjacentHTML('beforeend', base);
      vueltas++;
    }
    const copia = grupo.cloneNode(true);
    copia.removeAttribute('id');
    copia.setAttribute('aria-hidden', 'true');
    $$('button, a', copia).forEach(el => { el.tabIndex = -1; });
    pista.appendChild(copia);
  });
}
prepararMarquesinas();

/* ---------- Aparecer al bajar: de borroso a nítido ---------- */
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(entrada => {
    if (!entrada.isIntersecting) return;
    entrada.target.classList.add('visible');
    observador.unobserve(entrada.target);
  });
}, { threshold: 0.12 });
$$('.revelar').forEach((el, i) => {
  observador.observe(el);
});

/* ---------- Proyectos e idioma ---------- */
pintarLetras();
pintarFiltros();
pintarProyectos();

I18N.alCambiar(() => {
  pintarLetras();
  pintarFiltros();
  pintarProyectos();
  if (!modal.hidden && proyectoAbierto !== null) abrirProyecto(proyectoAbierto);
  if (toggle.getAttribute('aria-expanded') !== 'true') toggle.setAttribute('aria-label', t('nav.abrir'));
});
