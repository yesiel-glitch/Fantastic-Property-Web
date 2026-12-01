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
//   pueblo         pueblo (se usa en el filtro y en el mapa)
//   sector         urbanización o barrio, ej. "Urb. Quintas de Fajardo"   (opcional)
//   habitaciones, banos, estacionamientos, unidades, area (p²), rentaEstimada  → pon 0 si no aplica
//   fotos          lista de fotos; la primera es la portada.
//                  Pueden ser archivos de la carpeta fotos/ ("fotos/luquillo/01-fachada.jpg")
//                  o enlaces de internet.
//   titulo / descripcion / caracteristicas: { es: ..., en: ... }
//                  si no pones "en", se muestra el texto en español.
//   incluye        lo que incluye la renta (lista)                          (opcional)
//   requisitos     requisitos para rentar o comprar (lista)                (opcional)
//   nota           aviso corto, ej. "Se requiere fianza."                   (opcional)
// ============================================================
window.PROPIEDADES = [
  {
    id: "apartamento-quintas-de-fajardo",
    operacion: "renta",
    tipo: "apartamento",
    destacada: true,
    precio: 1300,
    pueblo: "Fajardo",
    sector: "Urb. Quintas de Fajardo",
    habitaciones: 3,
    banos: 1,
    estacionamientos: 2,
    unidades: 0,
    area: 0,
    rentaEstimada: 0,
    titulo: { es: "Apartamento remodelado en Quintas de Fajardo", en: "Remodeled apartment in Quintas de Fajardo" },
    descripcion: {
      es: "Apartamento remodelado, cómodo y listo para mudarte. Cuenta con 3 habitaciones, 1 baño, sala, comedor, cocina, balcón, área de laundry y estacionamiento para 2 vehículos. La renta incluye agua, luz, lavadora y secadora.",
      en: "Remodeled, comfortable, move-in ready apartment. It has 3 bedrooms, 1 bathroom, living room, dining room, kitchen, balcony, laundry area and parking for 2 vehicles. Rent includes water, electricity, washer and dryer.",
    },
    caracteristicas: {
      es: ["Remodelado", "Sala", "Comedor", "Cocina", "Balcón", "Área de laundry", "Estacionamiento para 2 vehículos"],
      en: ["Remodeled", "Living room", "Dining room", "Kitchen", "Balcony", "Laundry area", "Parking for 2 vehicles"],
    },
    incluye: {
      es: ["Agua", "Luz", "Lavadora y secadora"],
      en: ["Water", "Electricity", "Washer and dryer"],
    },
    requisitos: {
      es: ["ID vigente", "Evidencia de ingresos", "Certificado de antecedentes penales"],
      en: ["Valid ID", "Proof of income", "Criminal background certificate"],
    },
    nota: { es: "Se requiere fianza.", en: "Security deposit required." },
    fotos: [
      "fotos/quintas-fajardo/01-fachada.webp",
      "fotos/quintas-fajardo/02-vista-aerea.webp",
      "fotos/quintas-fajardo/03-sala.webp",
      "fotos/quintas-fajardo/04-sala-balcon.webp",
      "fotos/quintas-fajardo/05-cocina.webp",
      "fotos/quintas-fajardo/06-bano.webp",
      "fotos/quintas-fajardo/07-habitacion-1.webp",
      "fotos/quintas-fajardo/08-habitacion-2.webp",
      "fotos/quintas-fajardo/09-habitacion-3.webp",
      "fotos/quintas-fajardo/10-laundry.webp",
      "fotos/quintas-fajardo/11-pasillo.webp",
    ],
  },
];
