# Portafolio · Karina Pantoja González

Diseñadora Gráfica y Multimedia · Cali, Colombia.
Sitio hecho a mano con HTML, CSS y JavaScript.

## Estructura

```
portafolio/
├── index.html              ← contenido de la página
├── css/style.css           ← paleta (al inicio del archivo), tipografía y animaciones
├── js/i18n.js              ← textos en español e inglés
├── js/main.js              ← lista de PROYECTOS, bloques líquidos, tarjetas, carrusel
└── assets/
    ├── Karina_Pantoja_CV.pdf
    ├── img/
    │   ├── logo-k.svg      ← tu logo K (vector)
    │   ├── favicon.svg     ← ícono de la pestaña (isotipo K)
    │   └── proyectos/<proyecto>/01.jpg, 02.jpg…
    └── video/              ← pon aquí tus .mp4 (opcional)
```

## El estilo

- Paleta (organismos del Pacífico), al inicio de `css/style.css`: Naranja pulpo #EF8823 · Azul profundo #152130 · Agua #5AA0A9 · Crema #FFFDF6 · Lima #E4FF38 (acento mínimo, solo sobre azul: idioma activo, filtro activo y foco). Los paneles cálidos usan el naranja aclarado #FCE3C4 y los fríos el agua aclarada #DCEDEF. El texto va en azul sobre crema, naranja o agua; nunca naranja ni lima como texto sobre crema. Para títulos grandes en agua se usa un agua más oscura (#3F7F88) que sí se lee bien.
- Tipografías: **Garet** en todo el sitio y **Mocka** como acento (las letras P R O Y E C T O S y las palabras finales "hecho", "juntos?"), en mayúsculas y minúsculas. Pon los archivos en `assets/fonts/` con estos nombres: `Garet-Book.woff2`, `Garet-Heavy.woff2`, `Mocka.woff2`, `Mocka-Light.woff2` (si tienes .otf o .ttf, conviértelos a .woff2 en transfonter.org). Si faltan, se ven Outfit y Fredoka.
- Mezcla según la Gestalt: semejanza (las dos son geométricas), contraste (PORTA en Garet Book / FOLIO dibujado a mano, grueso), proximidad (porta y FOLIO pegadas; los verbos más separados), continuidad (misma línea base), cierre (marco de selección) y región común (etiqueta "soy kapango").
- Isotipo: tu K (símbolo `#isotipo` en `index.html`, favicon `assets/img/favicon.svg`).
- Portada: con toques de plantilla de diseño (marco de selección con puntos alrededor de "porta", cursor, números 01 y 02, esferas brillantes y texto vertical). Están en `index.html` con la clase `adorno` y en `css/style.css` al final.
- Logo "portaFOLIO" con la etiqueta "soy kapango", tus cuatro verbos y tus tres roles.
- Una cinta azul baja por toda la página haciendo ondas suaves de lado a lado, y se dibuja al bajar (bloque CINTA en `js/main.js`: `alto` = alto de cada ola, `amplitud` = cuánto se abre hacia los lados).

## Español / English

- El botón **ES / EN** está en la pestaña de navegación. El sitio recuerda el idioma elegido y abre en inglés con `?lang=en` (enlace para compartir).
- Los textos de la página están en `js/i18n.js`, cada uno en los dos idiomas. En `index.html` cada texto lleva `data-i18n="clave"`.
- Los proyectos se traducen en `js/main.js`: `titulo`, `cliente`, `descripcion` y el texto de cada enlace llevan `{ es: '…', en: '…' }`. Si un texto es igual en los dos (un nombre propio), puede ir solo: `'FlavorBite'`.

## Sección de proyectos

Índice editorial: letras P R O Y E C T O S repartidas a lo ancho, una columna vertical por proyecto con su portada, el número grande, el nombre y una línea con la categoría. Al pasar el cursor la columna crece y vuelve a su tamaño. En celular las columnas se deslizan de lado. Se arma sola desde `PROYECTOS`.

## Marquesinas infinitas

- Bajo la portada hay dos cintas cruzadas que se mueven sin parar (servicios y disponibilidad). Cambia los textos en `index.html`, dentro de `.cruce`.
- En el pie, tu nombre gigante en contorno pasa de lado a lado.
- La velocidad de cada una se cambia con `--vel` (por ejemplo `style="--vel: 40s"`; más segundos = más lento). Al pasar el cursor se pausan.

## Cómo agregar un proyecto

1. Crea una carpeta en `assets/img/proyectos/nombre-del-proyecto/` y pon las imágenes como `01.jpg`, `02.jpg`, `03.jpg`… (la `01` es la portada).
2. En `js/main.js`, copia uno de los bloques de la lista `PROYECTOS` y cambia los datos (textos en `{ es, en }`):
   - `imagenes: img('nombre-del-proyecto', 5)` → 5 = cantidad de imágenes
   - `videos: ['https://www.instagram.com/reel/XXXX/']` → acepta Instagram, YouTube, Vimeo o `assets/video/mi-video.mp4`
   - `enlaces: [{ texto: { es: 'Ver en Behance', en: 'View on Behance' }, url: '...' }]`
   - `categorias`: `branding`, `redes`, `motion`, `editorial` o `foto`

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub (por ejemplo `portafolio`).
2. Sube todos los archivos (botón **Add file → Upload files** o con Git).
3. Ve a **Settings → Pages**, elige la rama `main` y la carpeta `/ (root)`, y guarda.
4. En 1–2 minutos tu sitio estará en `https://TU-USUARIO.github.io/portafolio/`.
