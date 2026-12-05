/* =========================================================
   IDIOMAS · Español (es) / English (en)
   ---------------------------------------------------------
   PARA EDITAR UN TEXTO: cámbialo aquí en los dos idiomas.
   En index.html cada texto lleva data-i18n="clave"
   (o data-i18n-html si tiene etiquetas como <br> o <em>).
   Los proyectos se traducen en js/main.js (campos { es, en }).
   Orden para elegir idioma: ?lang=en → el que eligió antes → el del navegador → es
   ========================================================= */

const TEXTOS = {
  es: {
    'meta.titulo': 'Karina Pantoja · Diseñadora Gráfica y Multimedia',
    'meta.descripcion': 'Portafolio de Karina Pantoja González, diseñadora gráfica y multimedia en Cali, Colombia. Branding, contenido para redes, motion 3D y diseño editorial.',

    'nav.inicio': 'Inicio',
    'nav.principal': 'Principal',
    'nav.sobre': 'Sobre mí',
    'nav.experiencia': 'Experiencia',
    'nav.proyectos': 'Proyectos',
    'nav.hablemos': 'Hablemos',
    'nav.abrir': 'Abrir menú',
    'nav.cerrar': 'Cerrar menú',
    'nav.idioma': 'Idioma',

    'portada.tag': 'Soy kapango',
    'portada.v1': 'Imagino',
    'portada.v2': 'Ideo',
    'portada.v3': 'Diseño',
    'portada.v4': 'Creo',
    'portada.roles': 'Lo que hago',
    'portada.r1': 'Diseñadora de medios digitales',
    'portada.r2': 'Ingeniera Multimedia',
    'portada.r3': 'Branding',
    'portada.boton': 'Ver proyectos',
    'portada.vertical': 'Portafolio · Karina Pantoja · 2026',
    'portada.nota': 'Psst… desliza,<br>hay proyectos lindos abajo',

    'cinta.1': 'Branding',
    'cinta.2': 'Contenido para redes',
    'cinta.3': 'Motion 3D',
    'cinta.4': 'Diseño editorial',
    'cinta.5': 'Fotografía',
    'cinta.6': 'IA creativa',
    'cinta.7': 'Disponible para proyectos',
    'cinta.8': 'Cali, Colombia',
    'cinta.9': 'Remoto · híbrido · presencial',
    'cinta.10': 'Con cariño y detalle',

    'sobre.titulo': 'Sobre mí',
    'sobre.ficha1': 'Ingeniera Multimedia',
    'sobre.ficha2': 'Inglés',
    'sobre.texto': 'Soy Ingeniera Multimedia de la Universidad de San Buenaventura Cali. Hoy trabajo de forma remota con un equipo de marketing en Houston (EE. UU.), creando campañas para un grupo de restaurantes. Antes lideré el rediseño de marca del Banco de Sangre de la Fundación Valle del Lili.',
    'sobre.asi': 'Así trabajo',
    'sobre.p1': 'Curiosa',
    'sobre.p2': 'Proactiva',
    'sobre.p3': 'Creativa',
    'sobre.p4': 'Aprendo rápido',
    'sobre.p5': 'En equipo',
    'sobre.p6': 'Me adapto',
    'sobre.cita': 'Si el proyecto lo pide, <em>aprendo</em> la herramienta.',
    'sobre.plataformas': 'Plataformas que uso',
    'sobre.g1': 'Diseño',
    'sobre.g2': 'Video, motion y 3D',
    'sobre.g3': 'IA creativa',
    'sobre.g4': 'Web e interactivo',
    'sobre.lugar': 'Cali, Colombia',
    'sobre.modalidad': 'Remoto · híbrido · presencial',

    'exp.contorno': 'trayectoria',
    'exp.abrir': 'Abrir',
    'exp.pestana': '02 · Experiencia',
    'exp.titulo': 'Lo que he',
    'exp.hecho': 'hecho',
    'exp.intro': 'Mi recorrido hasta hoy, paso a paso.',
    'exp.ahora': 'Trabajo actual',
    'exp.a1': '2026 — hoy',
    'exp.t1': 'Diseñadora gráfica, marketing y contenido',
    'exp.d1': '606 Marketing Agency · remoto · Landmark Hospitality Group, Houston',
    'exp.t2': 'Ingeniera Multimedia',
    'exp.d2': 'Universidad de San Buenaventura Cali · proyecto de grado: Gentili',
    'exp.t3': 'Diseñadora multimedia, práctica',
    'exp.d3': 'Fundación Valle del Lili · Banco de Sangre',
    'exp.t4': 'Visuales 3D para pasarela',
    'exp.d4': 'Distrito Moda Cali · dos colecciones',
    'exp.t5': 'Coordinadora RadioMedia USB',
    'exp.d5': 'Grupo de Artes Mediales · Universidad de San Buenaventura Cali',
    'exp.hago': 'Hago',
    'exp.h1': 'Identidad visual',
    'exp.h2': 'Contenido para redes',
    'exp.h3': 'Motion y video',
    'exp.h4': 'Modelado 3D',
    'exp.h5': 'Diseño editorial',
    'exp.h6': 'IA creativa',
    'exp.idiomas': 'Español · nativo &nbsp;/&nbsp; Inglés · B1',

    'proy.titulo': 'Proyectos',
    'proy.filtrar': 'Filtrar proyectos',
    'proy.todos': 'Todos',
    'proy.abrir': 'Abrir',
    'proy.imagen': 'imagen',
    'proy.de': 'de',

    'tira.label': 'Vistazo rápido a mis proyectos',
    'tira.a': 'Un vistazo',
    'tira.b': 'sin parar',

    'contacto.a': '¿Creamos algo',
    'contacto.b': 'juntos?',
    'contacto.ubicacion': 'Ubicación',
    'contacto.modalidad': 'Modalidad',
    'contacto.modalidadV': 'Remoto, híbrido o presencial',
    'contacto.area': 'Área',
    'contacto.areaV': 'Diseño gráfico y multimedia',
    'contacto.cv': 'Hoja de vida',
    'contacto.nota': '¡Gracias por pasar<br>por aquí! ✿',

    'pie.fluye': 'Diseño que fluye',
    'pie.arriba': 'Volver arriba',

    'modal.cerrar': 'Cerrar',
    'modal.ant': 'Imagen anterior',
    'modal.sig': 'Imagen siguiente',
    'modal.videoIg': 'Video de Instagram',
    'modal.videoYt': 'Video de YouTube',
    'modal.videoVm': 'Video de Vimeo',
    'modal.reel': 'Ver reel'
  },

  en: {
    'meta.titulo': 'Karina Pantoja · Graphic & Multimedia Designer',
    'meta.descripcion': 'Portfolio of Karina Pantoja González, graphic and multimedia designer based in Cali, Colombia. Branding, social content, 3D motion and editorial design.',

    'nav.inicio': 'Home',
    'nav.principal': 'Main',
    'nav.sobre': 'About me',
    'nav.experiencia': 'Experience',
    'nav.proyectos': 'Projects',
    'nav.hablemos': 'Let’s talk',
    'nav.abrir': 'Open menu',
    'nav.cerrar': 'Close menu',
    'nav.idioma': 'Language',

    'portada.tag': 'I’m kapango',
    'portada.v1': 'Imagine',
    'portada.v2': 'Ideate',
    'portada.v3': 'Design',
    'portada.v4': 'Create',
    'portada.roles': 'What I do',
    'portada.r1': 'Digital media designer',
    'portada.r2': 'Multimedia Engineer',
    'portada.r3': 'Branding',
    'portada.boton': 'See projects',
    'portada.vertical': 'Portfolio · Karina Pantoja · 2026',
    'portada.nota': 'Psst… scroll down,<br>there are lovely projects below',

    'cinta.1': 'Branding',
    'cinta.2': 'Social content',
    'cinta.3': '3D motion',
    'cinta.4': 'Editorial design',
    'cinta.5': 'Photography',
    'cinta.6': 'Creative AI',
    'cinta.7': 'Available for projects',
    'cinta.8': 'Cali, Colombia',
    'cinta.9': 'Remote · hybrid · on-site',
    'cinta.10': 'Made with care and detail',

    'sobre.titulo': 'About me',
    'sobre.ficha1': 'Multimedia Engineer',
    'sobre.ficha2': 'English',
    'sobre.texto': 'I’m a Multimedia Engineer from Universidad de San Buenaventura Cali. Today I work remotely with a marketing team in Houston (USA), creating campaigns for a restaurant group. Before that, I led the brand redesign of Fundación Valle del Lili’s Blood Bank.',
    'sobre.asi': 'How I work',
    'sobre.p1': 'Curious',
    'sobre.p2': 'Proactive',
    'sobre.p3': 'Creative',
    'sobre.p4': 'Fast learner',
    'sobre.p5': 'Team player',
    'sobre.p6': 'Adaptable',
    'sobre.cita': 'If the project calls for it, I <em>learn</em> the tool.',
    'sobre.plataformas': 'Tools I use',
    'sobre.g1': 'Design',
    'sobre.g2': 'Video, motion & 3D',
    'sobre.g3': 'Creative AI',
    'sobre.g4': 'Web & interactive',
    'sobre.lugar': 'Cali, Colombia',
    'sobre.modalidad': 'Remote · hybrid · on-site',

    'exp.contorno': 'journey',
    'exp.abrir': 'Open',
    'exp.pestana': '02 · Experience',
    'exp.titulo': 'What I’ve',
    'exp.hecho': 'done',
    'exp.intro': 'My path so far, step by step.',
    'exp.ahora': 'Current job',
    'exp.a1': '2026 — now',
    'exp.t1': 'Graphic designer, marketing & content',
    'exp.d1': '606 Marketing Agency · remote · Landmark Hospitality Group, Houston',
    'exp.t2': 'Multimedia Engineer',
    'exp.d2': 'Universidad de San Buenaventura Cali · thesis project: Gentili',
    'exp.t3': 'Multimedia designer, internship',
    'exp.d3': 'Fundación Valle del Lili · Blood Bank',
    'exp.t4': '3D runway visuals',
    'exp.d4': 'Distrito Moda Cali · two collections',
    'exp.t5': 'RadioMedia USB coordinator',
    'exp.d5': 'Media Arts Group · Universidad de San Buenaventura Cali',
    'exp.hago': 'I do',
    'exp.h1': 'Visual identity',
    'exp.h2': 'Social content',
    'exp.h3': 'Motion & video',
    'exp.h4': '3D modeling',
    'exp.h5': 'Editorial design',
    'exp.h6': 'Creative AI',
    'exp.idiomas': 'Spanish · native &nbsp;/&nbsp; English · B1',

    'proy.titulo': 'Projects',
    'proy.filtrar': 'Filter projects',
    'proy.todos': 'All',
    'proy.abrir': 'Open',
    'proy.imagen': 'image',
    'proy.de': 'of',

    'tira.label': 'A quick look at my projects',
    'tira.a': 'A quick look',
    'tira.b': 'on loop',

    'contacto.a': 'Shall we create',
    'contacto.b': 'together?',
    'contacto.ubicacion': 'Location',
    'contacto.modalidad': 'Work mode',
    'contacto.modalidadV': 'Remote, hybrid or on-site',
    'contacto.area': 'Field',
    'contacto.areaV': 'Graphic and multimedia design',
    'contacto.cv': 'Résumé',
    'contacto.nota': 'Thanks for<br>stopping by! ✿',

    'pie.fluye': 'Design that flows',
    'pie.arriba': 'Back to top',

    'modal.cerrar': 'Close',
    'modal.ant': 'Previous image',
    'modal.sig': 'Next image',
    'modal.videoIg': 'Instagram video',
    'modal.videoYt': 'YouTube video',
    'modal.videoVm': 'Vimeo video',
    'modal.reel': 'Watch reel'
  }
};

const I18N = (() => {
  const IDIOMAS = ['es', 'en'];
  const CLAVE = 'kp-idioma';
  const avisar = [];
  let idioma = 'es';

  const leer = () => { try { return localStorage.getItem(CLAVE); } catch { return null; } };
  const guardar = v => { try { localStorage.setItem(CLAVE, v); } catch { /* sin almacenamiento */ } };

  function detectar() {
    const url = new URLSearchParams(location.search).get('lang');
    if (IDIOMAS.includes(url)) return url;
    if (IDIOMAS.includes(leer())) return leer();
    const nav = (navigator.language || 'es').slice(0, 2);
    return IDIOMAS.includes(nav) ? nav : 'es';
  }

  // Texto de la interfaz
  const t = clave => TEXTOS[idioma][clave] ?? TEXTOS.es[clave] ?? clave;
  // Campo bilingüe de los datos: { es, en } o texto plano
  const loc = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[idioma] ?? v.es) : v;

  function aplicar(raiz = document) {
    raiz.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    raiz.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    // data-i18n-attr="aria-label:clave; title:otra"
    raiz.querySelectorAll('[data-i18n-attr]').forEach(el => {
      el.dataset.i18nAttr.split(';').forEach(par => {
        const [attr, clave] = par.split(':').map(s => s.trim());
        if (attr && clave) el.setAttribute(attr, t(clave));
      });
    });
    document.documentElement.lang = idioma;
    document.title = t('meta.titulo');
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.descripcion'));
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === idioma)));
  }

  function cambiar(nuevo) {
    if (!IDIOMAS.includes(nuevo) || nuevo === idioma) return;
    idioma = nuevo;
    guardar(nuevo);
    // ?lang=en en la URL para poder compartir la versión en inglés
    const url = new URL(location.href);
    if (nuevo === 'es') url.searchParams.delete('lang'); else url.searchParams.set('lang', nuevo);
    history.replaceState(history.state, '', url);
    aplicar();
    avisar.forEach(fn => fn(nuevo));
  }

  function iniciar() {
    idioma = detectar();
    document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => cambiar(b.dataset.lang)));
    aplicar();
  }

  return { t, loc, iniciar, cambiar, alCambiar: fn => avisar.push(fn), get idioma() { return idioma; } };
})();
