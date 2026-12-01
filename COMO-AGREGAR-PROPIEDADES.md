# Cómo agregar o cambiar propiedades

Todo se hace en **un solo archivo**: `datos/propiedades.js`. No hay que tocar nada más.

## Agregar una propiedad nueva

1. **Fotos:** crea una carpeta para la propiedad dentro de `fotos/` (ej. `fotos/humacao/`) y copia
   ahí las fotos. Usa nombres cortos, sin espacios ni acentos, numerados en el orden en que quieres
   que salgan: `01-fachada.jpg`, `02-sala.jpg`... (menos de 500 KB cada una).
   Ejemplo real: `fotos/quintas-fajardo/`.
2. Abre `datos/propiedades.js` con el Bloc de notas o con VS Code.
3. Copia el bloque completo de una propiedad, desde `{` hasta `},`, y pégalo justo antes del `];` del final.
4. Cambia los datos:

```js
  {
    id: "casa-humacao-playa",          // único, sin espacios ni acentos
    operacion: "venta",                // "venta" o "renta"
    tipo: "casa",                      // casa, apartamento, multifamiliar, comercial, terreno
    reposeida: false,                  // true si es reposeída
    inversion: false,                  // true si es para inversión
    destacada: true,                   // true = sale en la página de inicio
    precio: 285000,                    // sin $ ni comas. En renta: precio por mes. 0 = "Consultar precio"
    pueblo: "Humacao",
    sector: "Urb. Palmas del Mar",     // urbanización o barrio (opcional)
    habitaciones: 3,
    banos: 2,
    estacionamientos: 2,
    unidades: 0,                       // solo multifamiliares
    area: 1500,                        // pies cuadrados
    rentaEstimada: 0,                  // solo inversión
    titulo: { es: "Casa cerca de la playa en Humacao", en: "House near the beach in Humacao" },
    descripcion: {
      es: "Texto en español...",
      en: "Text in English...",        // si no lo pones, se muestra el español
    },
    caracteristicas: {
      es: ["Marquesina doble", "Patio"],
      en: ["Double carport", "Yard"],
    },
    // Opcionales (útiles en renta). Si no aplican, bórralos.
    incluye: { es: ["Agua", "Luz"], en: ["Water", "Electricity"] },
    requisitos: { es: ["ID vigente", "Evidencia de ingresos"], en: ["Valid ID", "Proof of income"] },
    nota: { es: "🔐 Se requiere fianza.", en: "🔐 Security deposit required." },
    fotos: ["fotos/humacao/01-fachada.jpg", "fotos/humacao/02-sala.jpg"],   // la primera es la portada
  },
```

5. Guarda y recarga la página en el navegador.

## Quitar o marcar como vendida

- **Quitar:** borra su bloque completo `{ ... },`.
- **Quitarla de la portada:** cambia `destacada: true` por `false`.

## Errores comunes

- Falta una **coma** entre bloques (`},`) o hay **comillas** sin cerrar. Si la página sale sin
  propiedades, casi siempre es eso.
- El `id` repetido: cada propiedad debe tener uno distinto.
- La foto no aparece: revisa que el nombre en `fotos: [...]` sea igual al archivo (mayúsculas incluidas).

## Otros datos

- Teléfonos, WhatsApp, dirección, corredora, redes, texto de "Sobre nosotros": `datos/negocio.js`.
- Colores: las primeras líneas de `assets/css/estilos.css` (`--marca`, `--dorado`...).
- Textos fijos de los botones y títulos (en los dos idiomas): `TEXTOS` en `assets/js/app.js`.
