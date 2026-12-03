# Cómo agregar, cambiar o quitar una propiedad

Cada propiedad vive en **tres lugares** del sitio. Todos son HTML normal.

| Lugar | Qué es |
|---|---|
| `propiedades/<nombre>.html` | La página de la propiedad: galería, datos, descripción, requisitos y mapa |
| `propiedades.html` | Su **tarjeta** (`<article class="tarjeta">`) y su **fila** en la tabla de resumen |
| `index.html` | Su tarjeta en «Propiedades recientes» (solo las 6 más nuevas) |

## Agregar una propiedad nueva

1. **Fotos:** crea una carpeta en `fotos/` (ej. `fotos/humacao-playa/`) y copia ahí las fotos,
   numeradas en el orden en que quieres que salgan: `01-fachada.webp`, `02-sala.webp`...
2. **Página:** copia una página parecida de la carpeta `propiedades/` (una casa en renta si es una
   casa en renta, etc.), cámbiale el nombre (ej. `casa-humacao-playa.html`) y cambia dentro:
   - `<title>` y `<meta name="description">`
   - el título `<h1>`, la ubicación, el precio y los datos (`<dl class="ficha-datos">`)
   - la descripción y las listas (características, requisitos, etc.)
   - las rutas de las fotos en la galería y en las miniaturas, con sus `alt` y `title`
   - el mensaje del botón de WhatsApp y el lugar del mapa
   Cada texto está dos veces: `lang="es"` (español) y `lang="en"` (inglés).
3. **Tarjeta:** en `propiedades.html`, copia un `<article class="tarjeta">` dentro de
   `<div class="rejilla" id="lista">` y cambia sus datos. **Importante:** los atributos `data-*`
   (`data-operacion`, `data-tipo`, `data-pueblo`, `data-precio`, `data-habitaciones`...) son los
   que usan los filtros; deben coincidir con la propiedad.
4. **Tabla:** en la misma página, añade una fila `<tr>` en la tabla de resumen y actualiza el total
   del `<tfoot>`.
5. **Inicio (opcional):** pon la tarjeta en «Propiedades recientes» de `index.html`.
6. **Validar:** pasa la página nueva por <https://validator.w3.org/>.

## Quitar una propiedad (vendida o rentada)

Borra su página de `propiedades/`, su tarjeta y su fila de la tabla en `propiedades.html`
(y su tarjeta de `index.html` si está ahí). Actualiza el total de la tabla.

## Otros cambios

- **Teléfonos, dirección o redes:** están en el encabezado y el pie de cada página.
- **Colores:** en las primeras líneas de `assets/css/estilos.css` (`--marca`, `--dorado`...).
