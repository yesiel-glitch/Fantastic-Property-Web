# Fantastic Property — sitio web

Sitio de bienes raíces de Fantastic Property (Puerto Rico), en español e inglés.
Es HTML, CSS y JavaScript sin dependencias: no hay que instalar nada ni compilar.

## Páginas

- `index.html`: inicio, con buscador, propiedades destacadas y ventajas
- `propiedades.html`: listado con filtros (operación, tipo, pueblo, precio, habitaciones, reposeídas, inversión)
- `propiedad.html?id=...`: ficha con galería, datos, mapa y botón de WhatsApp
- `servicios.html`, `nosotros.html`, `contacto.html` (citas por WhatsApp) y `terminos.html`

## Verlo en tu computadora

Doble clic en **`iniciar.cmd`**, o en una terminal escribe `node servidor.js`, y abre http://localhost:8080

## Editar contenido

- Propiedades: `datos/propiedades.js`. Ver [COMO-AGREGAR-PROPIEDADES.md](COMO-AGREGAR-PROPIEDADES.md).
- Datos del negocio: `datos/negocio.js`

## Antes de subir cambios

Corre `node actualizar-version.js`. Pone un número de versión nuevo a los archivos `.js` y `.css`
de cada página, para que los visitantes vean los cambios enseguida y no una copia guardada.

## Publicar

Al ser un sitio estático, se publica gratis en **GitHub Pages**, **Netlify** o **Vercel**:
basta con subir la carpeta tal cual.
