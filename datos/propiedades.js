// ============================================================
//  PROPIEDADES  —  para agregar una, copia un bloque { ... },
//  pégalo al final (antes del ];) y cambia los datos.
//  Instrucciones completas en: COMO-AGREGAR-PROPIEDADES.md
//
//  Campos:
//   id             identificador único, sin espacios ni acentos (va en la dirección web)
//   operacion      "venta" o "renta"
//   tipo           "casa", "apartamento", "multifamiliar", "comercial" o "terreno"
//   reposeida      true si es reposeída (bancaria)          (opcional)
//   inversion      true si se promueve como inversión       (opcional)
//   destacada      true = aparece en la página de inicio
//   precio         número sin comas ni $  (en renta = precio mensual). 0 = "Consultar precio"
//   pueblo         pueblo o zona (se usa en el filtro)
//   habitaciones, banos, estacionamientos, unidades, area (p²), rentaEstimada  → pon 0 si no aplica
//   fotos          lista de fotos; la primera es la portada.
//                  Pueden ser archivos de la carpeta fotos/ ("fotos/luquillo-1.jpg")
//                  o enlaces de internet.
//   titulo / descripcion / caracteristicas: { es: ..., en: ... }
//                  si no pones "en", se muestra el texto en español.
//
//  ⚠ Las propiedades de abajo son EJEMPLOS: cámbialas por las reales.
// ============================================================
window.PROPIEDADES = [
  {
    id: "residencia-luquillo",
    operacion: "venta",
    tipo: "casa",
    destacada: true,
    precio: 245000,
    pueblo: "Luquillo",
    habitaciones: 3,
    banos: 2,
    estacionamientos: 2,
    unidades: 0,
    area: 1450,
    rentaEstimada: 0,
    titulo: { es: "Residencia familiar en Luquillo", en: "Family home in Luquillo" },
    descripcion: {
      es: "Residencia lista para habitar, en urbanización tranquila a minutos de la playa y El Yunque. Cocina amplia, marquesina doble y patio.",
      en: "Move-in ready home in a quiet neighborhood minutes from the beach and El Yunque. Spacious kitchen, double carport and yard.",
    },
    caracteristicas: {
      es: ["Lista para habitar", "Marquesina doble", "Patio", "Cerca de la playa"],
      en: ["Move-in ready", "Double carport", "Yard", "Near the beach"],
    },
    fotos: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1400&q=70",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1400&q=70",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1400&q=70",
    ],
  },
  {
    id: "multifamiliar-rio-grande",
    operacion: "venta",
    tipo: "multifamiliar",
    inversion: true,
    destacada: true,
    precio: 360000,
    pueblo: "Río Grande",
    habitaciones: 0,
    banos: 4,
    estacionamientos: 3,
    unidades: 3,
    area: 0,
    rentaEstimada: 2850,
    titulo: { es: "Edificio multifamiliar (3 unidades)", en: "Multifamily building (3 units)" },
    descripcion: {
      es: "Edificio de tres unidades independientes con potencial para Airbnb o renta a largo plazo. Renta estimada de $2,850 al mes.",
      en: "Three independent units with potential for Airbnb or long-term rental. Estimated rent of $2,850 per month.",
    },
    caracteristicas: {
      es: ["3 unidades independientes", "Potencial Airbnb", "Renta a largo plazo", "Estacionamiento para 3"],
      en: ["3 independent units", "Airbnb potential", "Long-term rental", "Parking for 3"],
    },
    fotos: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1400&q=70",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=70",
    ],
  },
  {
    id: "comercial-caguas",
    operacion: "venta",
    tipo: "comercial",
    inversion: true,
    destacada: true,
    precio: 420000,
    pueblo: "Caguas",
    habitaciones: 0,
    banos: 2,
    estacionamientos: 6,
    unidades: 0,
    area: 2600,
    rentaEstimada: 0,
    titulo: { es: "Propiedad comercial de alta plusvalía", en: "High-value commercial property" },
    descripcion: {
      es: "Local comercial en zona estratégica de Caguas, con alto flujo vehicular y estacionamiento propio.",
      en: "Commercial space in a strategic area of Caguas, with high traffic and private parking.",
    },
    caracteristicas: {
      es: ["Zona estratégica", "Alto flujo vehicular", "6 estacionamientos"],
      en: ["Strategic location", "High traffic", "6 parking spaces"],
    },
    fotos: ["https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=70"],
  },
  {
    id: "reposeida-carolina",
    operacion: "venta",
    tipo: "casa",
    reposeida: true,
    destacada: false,
    precio: 179000,
    pueblo: "Carolina",
    habitaciones: 3,
    banos: 1,
    estacionamientos: 1,
    unidades: 0,
    area: 1100,
    rentaEstimada: 0,
    titulo: { es: "Propiedad reposeída en Carolina", en: "Bank-owned home in Carolina" },
    descripcion: {
      es: "Propiedad reposeída bancaria. Para visitarla se requiere coordinación previa y evidencia de pre-cualificación o fondos disponibles.",
      en: "Bank-owned property. Showings require prior scheduling and proof of pre-qualification or available funds.",
    },
    caracteristicas: {
      es: ["Reposeída bancaria", "Requiere pre-cualificación"],
      en: ["Bank-owned", "Pre-qualification required"],
    },
    fotos: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=70"],
  },
  {
    id: "apartamento-renta-isla-verde",
    operacion: "renta",
    tipo: "apartamento",
    destacada: false,
    precio: 1800,
    pueblo: "Carolina",
    habitaciones: 2,
    banos: 2,
    estacionamientos: 1,
    unidades: 0,
    area: 950,
    rentaEstimada: 0,
    titulo: { es: "Apartamento en renta cerca de Isla Verde", en: "Apartment for rent near Isla Verde" },
    descripcion: {
      es: "Apartamento amueblado en complejo con seguridad, piscina y a pasos de la playa.",
      en: "Furnished apartment in a gated complex with pool, steps from the beach.",
    },
    caracteristicas: {
      es: ["Amueblado", "Piscina", "Seguridad", "Cerca de la playa"],
      en: ["Furnished", "Pool", "Security", "Near the beach"],
    },
    fotos: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1400&q=70",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1400&q=70",
    ],
  },
  {
    id: "casa-renta-fajardo",
    operacion: "renta",
    tipo: "casa",
    destacada: false,
    precio: 1500,
    pueblo: "Fajardo",
    habitaciones: 3,
    banos: 2,
    estacionamientos: 2,
    unidades: 0,
    area: 1300,
    rentaEstimada: 0,
    titulo: { es: "Casa en renta en Fajardo", en: "House for rent in Fajardo" },
    descripcion: {
      es: "Casa de una planta con terraza, en urbanización con control de acceso, cerca de la marina.",
      en: "Single-story house with terrace in a gated community, near the marina.",
    },
    caracteristicas: {
      es: ["Una planta", "Terraza", "Control de acceso"],
      en: ["Single story", "Terrace", "Gated community"],
    },
    fotos: ["https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1400&q=70"],
  },
];
