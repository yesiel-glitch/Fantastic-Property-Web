# Fantastic Property — Sitio web de bienes raíces

**Proyecto final · COMP 2051 · Universidad Interamericana de Puerto Rico, Recinto de Fajardo**
**Autor:** Jesiel Ayala · [yesielxayala@gmail.com](mailto:yesielxayala@gmail.com) · Diciembre de 2026

- **Sitio publicado:** <https://yesiel-glitch.github.io/Fantastic-Property-Web/>
- **Repositorio:** <https://github.com/yesiel-glitch/Fantastic-Property-Web>

---

## 1. Propósito del sitio

Fantastic Property es una corredora de bienes raíces real de Puerto Rico, dirigida por la corredora
licenciada Xiomara Rosado (Lic. C-19844), con oficina en Luquillo. El sitio web le permite al negocio:

- Mostrar sus propiedades **en venta y en renta**, cada una con su página, fotos, características,
  requisitos y mapa.
- Que los visitantes **filtren** las propiedades por operación, tipo, pueblo, precio y habitaciones.
- Recibir **solicitudes de cita** por medio de un formulario que abre WhatsApp con el mensaje ya escrito.
- Presentar sus **servicios** (compra y venta, rentas, inversión, reposeídas, remodelación y handyman)
  y su información de **contacto**.
- Atender a clientes que hablan **español o inglés** (botón ES / EN en todas las páginas).

## 2. Tecnologías utilizadas

| Tecnología | Para qué se usa |
|---|---|
| **HTML5** | Estructura y contenido de todas las páginas, con etiquetas semánticas (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`, `figcaption`, `table`, `form`). |
| **CSS3** | Todo el diseño: colores, tipografía, márgenes, bordes, cuadrículas (*grid* y *flexbox*), diseño responsivo para celular y el menú de celular (que abre y cierra **solo con CSS**). |
| **JavaScript** | Solo para lo que HTML y CSS no pueden hacer: filtros del listado, galería de fotos, validación del formulario y cambio de idioma. |
| **GitHub Pages** | Publicación gratuita del sitio. |
| **Google Maps (iframe)** | Mapa de la zona de cada propiedad y de la oficina. |

No se usó ningún *framework* ni librería externa: todo el código es HTML, CSS y JavaScript propio.

## 3. Estructura de archivos

```
Fantastic-Property-Web/
├── index.html              Inicio: portada, buscador, propiedades recientes y cómo trabajamos
├── propiedades.html        Listado de todas las propiedades, filtros y tabla de resumen
├── propiedades/            Una página por propiedad (galería, datos, requisitos y mapa)
│   ├── apartamento-quintas-de-fajardo.html
│   └── ... (12 propiedades)
├── servicios.html          Servicios del negocio
├── nosotros.html           Quiénes somos, misión, visión, valores y sobre este sitio
├── contacto.html           Información de contacto, mapa y formulario de citas
├── terminos.html           Términos y condiciones
├── propiedad.html          Redirección para enlaces antiguos (propiedad.html?id=...)
├── assets/
│   ├── css/estilos.css     Hoja de estilo única, organizada en 15 secciones comentadas
│   └── js/
│       ├── idioma.js       Botones ES / EN
│       ├── filtros.js      Filtros y orden del listado de propiedades
│       ├── galeria.js      Galería (carrusel) de fotos de cada propiedad
│       └── contacto.js     Validación del formulario de citas
├── fotos/                  Logo, fondo de portada y una carpeta de fotos por propiedad
├── COMO-AGREGAR-PROPIEDADES.md   Guía para publicar una propiedad nueva
└── README.md               Este documento
```

## 4. Cómo instalar y ejecutar el sitio

El sitio es **estático**: no necesita instalar nada, ni base de datos, ni servidor.

**Opción A — Verlo en internet:** abre <https://yesiel-glitch.github.io/Fantastic-Property-Web/>.

**Opción B — Verlo en tu computadora:**

1. Descarga el proyecto: en GitHub, botón verde **Code → Download ZIP**, y descomprímelo
   (o usa `git clone https://github.com/yesiel-glitch/Fantastic-Property-Web.git`).
2. Abre la carpeta y haz doble clic en **`index.html`**. Se abrirá en tu navegador.
3. Opcional: en Visual Studio Code, con la extensión **Live Server**, clic derecho sobre
   `index.html` → *Open with Live Server*.

**Publicarlo:** en el repositorio de GitHub, *Settings → Pages → Branch: main / (root)*. Cada
cambio que se sube a la rama `main` se publica solo en uno o dos minutos.

## 5. Interactividad (JavaScript)

| Archivo | Qué hace |
|---|---|
| `filtros.js` | Filtra las tarjetas del listado sin recargar la página (operación, tipo, pueblo, precio, habitaciones, reposeídas, inversión), las ordena por precio y actualiza el contador. También recibe la búsqueda hecha desde la portada. |
| `galeria.js` | Carrusel de fotos: cambia la foto grande al tocar una miniatura o las flechas ‹ ›. |
| `contacto.js` | Valida el formulario (nombre, teléfono de 10 dígitos, correo, fecha futura y aceptación de términos), muestra los errores debajo de cada campo y abre WhatsApp con la solicitud escrita. |
| `idioma.js` | Cambia entre español e inglés y recuerda la elección entre páginas. |

Todo funciona también **sin JavaScript** de forma básica: se ven todas las propiedades, las
miniaturas abren la foto y el sitio se muestra en español.

## 6. Diseño, accesibilidad y SEO

- **Responsivo:** se adapta a computadora, tableta y celular. En celular el menú se abre con el botón ☰.
- **Paleta de colores** tomada del logo: verde esmeralda, azul caribeño y dorado.
- **Imágenes** con los atributos `src`, `alt`, `title` y `width`, y sus créditos en `figcaption`.
- **SEO:** cada página tiene su propio `<title>`, `<meta name="description">`, `<meta name="keywords">`
  y `<meta name="author">`, un solo `<h1>` y estructura semántica.
- **Accesibilidad:** textos alternativos en las imágenes, etiquetas en todos los campos del formulario,
  buen contraste de colores y textos ocultos para lectores de pantalla donde hace falta.
- **Idioma:** cada texto está escrito en español (`lang="es"`) y en inglés (`lang="en"`); el CSS
  muestra solo el del idioma elegido.

## 7. Validación W3C

Todas las páginas se validaron en el portal del W3C:

- **HTML** — <https://validator.w3.org/>: las 19 páginas (`index`, `propiedades`, `servicios`,
  `nosotros`, `contacto`, `terminos`, `propiedad` y las 12 páginas de propiedades) pasan
  **sin errores ni advertencias**.
- **CSS** — <https://jigsaw.w3.org/css-validator/>: `estilos.css` es **CSS válido, sin errores**.
  (El validador solo deja notas informativas porque no revisa las variables CSS.)

Para validar una página publicada: abre el validador, pega la dirección de la página
(por ejemplo `https://yesiel-glitch.github.io/Fantastic-Property-Web/index.html`) y pulsa *Check*.

## 8. Cumplimiento de la rúbrica

| # | Criterio | Dónde se cumple |
|---|---|---|
| 1 | Encabezado con imagen y título | Logo + título «Fantastic Property» en el `header` de todas las páginas |
| 2 | Menú sin viñetas, enlaces funcionales | `nav` con lista `ul` sin viñetas, en una línea; 5 enlaces |
| 3 | Al menos 5 páginas | 7 páginas principales + 12 páginas de propiedades |
| 4 | Contenido (500 palabras, referencias y derechos de imagen) | Cada página principal tiene 500 palabras o más y un bloque «Referencias y créditos» |
| 5 | 4 tipos de enlaces | Entre páginas (menú), internos («↑ Volver arriba»), a otros portales (Facebook, Google Maps, DACO, HUD…) y de correo (`mailto:` en el pie) |
| 6 | Imágenes con `src`, `alt`, `title`, `width` y créditos | Todas las imágenes; créditos con `figcaption` |
| 7 | Footer con ©, nombre, institución y correo | Pie de todas las páginas |
| 8 | Fecha después del © y luego el nombre | «© 3 de diciembre de 2026 Jesiel Ayala» |
| 9 | CSS para `main`, `header`, `nav`, `article`, `section`, `aside` y `footer` | Sección 4 de `estilos.css` |
| 10 | Márgenes, padding, bordes, tipografía, espaciado y colores | Todo `estilos.css` |
| 11 | Validación HTML y CSS | Ver sección 7 |
| 12 | Referencias en cada página | Bloque «Referencias y créditos» al final de cada página |
| 13 | **Bono:** tabla con `caption`, `thead`, `tbody` y `tfoot` | «Resumen de propiedades» en `propiedades.html` |
| 15 | **Bono:** formulario con 3 o más tipos de preguntas y estilo | `contacto.html`: texto, teléfono, correo, menú, opción única (radio), fecha, área de texto y casilla |

## 9. Créditos y referencias

- **Contenido y fotos de las propiedades:** © Fantastic Property, usados con permiso. Algunas imágenes
  son renders u optimizadas con IA; cada propiedad lo indica con un aviso.
- **Logo y fondo de portada:** © Fantastic Property.
- **Mapas:** © Google Maps.
- **Íconos:** emojis estándar de Unicode; ícono de WhatsApp dibujado en SVG.
- **Consulta técnica:** [MDN Web Docs](https://developer.mozilla.org/es/) y [W3C](https://www.w3.org/).

## 10. Otra información

- Para publicar una propiedad nueva, ver [COMO-AGREGAR-PROPIEDADES.md](COMO-AGREGAR-PROPIEDADES.md).
- El formulario no guarda datos: todo se envía por WhatsApp desde el dispositivo del visitante.
- El sitio solo guarda en el navegador el idioma elegido (`localStorage`).
