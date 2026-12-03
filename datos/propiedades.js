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
//   terrenoM2      tamaño del terreno en metros cuadrados; se muestra en m² y p²   (opcional)
//   unidadesDetalle  (multifamiliares) una sección por unidad en la ficha:
//                  [{ titulo: { es, en }, lista: { es: [...], en: [...] } }, ...]   (opcional)
//   precioNota     texto junto al precio, ej. { es: "Negociable", en: "Negotiable" }   (opcional)
//   avisoFotos     aviso amarillo bajo la galería, ej. que hay renders o fotos editadas (opcional)
//   hoa            cuota de mantenimiento mensual (número), sale en los datos de la ficha  (opcional)
//   amenidades     amenidades del complejo: { es: [...], en: [...] }       (opcional)
//   aviso          aviso destacado en la tarjeta y la ficha, ej. "No se podrá mostrar
//                  hasta nuevo aviso". Para quitarlo, borra la línea.          (opcional)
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
    nota: { es: "🔐 Se requiere fianza.", en: "🔐 Security deposit required." },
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
  {
    id: "casa-trujillo-alto",
    operacion: "venta",
    tipo: "casa",
    destacada: true,
    precio: 180000,
    pueblo: "Trujillo Alto",
    habitaciones: 3,
    banos: 1,
    estacionamientos: 0,
    unidades: 0,
    area: 0,
    terrenoM2: 2000,
    rentaEstimada: 0,
    aviso: { es: "Esta propiedad no se podrá mostrar hasta nuevo aviso", en: "This property cannot be shown until further notice" },
    titulo: { es: "Casa con amplio terreno en Trujillo Alto", en: "House with large lot in Trujillo Alto" },
    descripcion: {
      es: "Casa de 3 habitaciones y 1 baño en Trujillo Alto, a solo 5 minutos del Expreso 66. Está en un terreno plano de más de 2,000 m² con amplio espacio exterior y excelente potencial.",
      en: "3-bedroom, 1-bathroom house in Trujillo Alto, just 5 minutes from Highway 66. It sits on a flat lot of more than 2,000 m² with ample outdoor space and excellent potential.",
    },
    caracteristicas: {
      es: ["3 habitaciones", "1 baño", "Terreno plano de más de 2,000 m²", "Amplio espacio exterior", "Excelente potencial", "A 5 minutos del Expreso 66"],
      en: ["3 bedrooms", "1 bathroom", "Flat lot over 2,000 m²", "Ample outdoor space", "Excellent potential", "5 minutes from Highway 66"],
    },
    fotos: [
      "fotos/trujillo-alto/01-fachada.webp",
      "fotos/trujillo-alto/02-frente-verja.webp",
      "fotos/trujillo-alto/03-sala-comedor.webp",
      "fotos/trujillo-alto/04-cocina.webp",
      "fotos/trujillo-alto/05-cocina-2.webp",
      "fotos/trujillo-alto/06-habitacion-1.webp",
      "fotos/trujillo-alto/07-habitacion-2.webp",
      "fotos/trujillo-alto/08-habitacion-3.webp",
      "fotos/trujillo-alto/09-bano.webp",
      "fotos/trujillo-alto/10-marquesina.webp",
      "fotos/trujillo-alto/11-terreno.webp",
      "fotos/trujillo-alto/12-terreno-2.webp",
    ],
  },
  {
    id: "casa-country-club-carolina",
    operacion: "renta",
    tipo: "casa",
    destacada: true,
    precio: 1400,
    pueblo: "Carolina",
    sector: "Country Club",
    habitaciones: 3,
    banos: 2,
    estacionamientos: 3,
    unidades: 0,
    area: 0,
    rentaEstimada: 0,
    titulo: { es: "Casa en renta en Country Club (primer piso)", en: "House for rent in Country Club (first floor)" },
    descripcion: {
      es: "Casa cómoda, espaciosa y en excelente ubicación en Country Club, Carolina. Se renta el primer piso, con 3 habitaciones, 2 baños completos, recibidor, sala, comedor, cocina, marquesina para 3 vehículos y patio pequeño. ¡Agua y luz incluidas en la renta!",
      en: "Comfortable, spacious house in a great location in Country Club, Carolina. The first floor is for rent, with 3 bedrooms, 2 full bathrooms, foyer, living room, dining room, kitchen, carport for 3 vehicles and a small yard. Water and electricity included in the rent!",
    },
    caracteristicas: {
      es: ["Primer piso", "2 baños completos", "Recibidor", "Sala y comedor", "Cocina", "Marquesina para 3 vehículos", "Patio pequeño"],
      en: ["First floor", "2 full bathrooms", "Foyer", "Living and dining room", "Kitchen", "Carport for 3 vehicles", "Small yard"],
    },
    incluye: {
      es: ["Agua", "Luz"],
      en: ["Water", "Electricity"],
    },
    requisitos: {
      es: ["Primer mes de renta por adelantado", "Un mes de depósito", "Evidencia de ingresos y verificación de empleo", "Certificado de buena conducta", "No Plan 8"],
      en: ["First month's rent in advance", "One month security deposit", "Proof of income and employment verification", "Certificate of good conduct", "No Section 8"],
    },
    fotos: [
      "fotos/country-club-carolina/01-fachada.webp",
      "fotos/country-club-carolina/02-recibidor.webp",
      "fotos/country-club-carolina/03-habitacion-principal.webp",
      "fotos/country-club-carolina/04-habitacion-principal-closet.webp",
      "fotos/country-club-carolina/05-habitacion-2.webp",
      "fotos/country-club-carolina/06-habitacion-3.webp",
      "fotos/country-club-carolina/07-habitacion-closet.webp",
      "fotos/country-club-carolina/08-pasillo.webp",
      "fotos/country-club-carolina/09-bano-1.webp",
      "fotos/country-club-carolina/10-bano-2.webp",
      "fotos/country-club-carolina/11-marquesina.webp",
      "fotos/country-club-carolina/12-cuarto-trasero.webp",
      "fotos/country-club-carolina/13-patio.webp",
    ],
  },
  {
    id: "apartamento-loiza-valley-canovanas",
    operacion: "renta",
    tipo: "apartamento",
    destacada: true,
    precio: 1050,
    pueblo: "Canóvanas",
    sector: "Urb. Loíza Valley",
    habitaciones: 2,
    banos: 1,
    estacionamientos: 0,
    unidades: 0,
    area: 0,
    rentaEstimada: 0,
    titulo: { es: "Apartamento en renta en Loíza Valley, Canóvanas", en: "Apartment for rent in Loíza Valley, Canóvanas" },
    descripcion: {
      es: "Apartamento de 2 habitaciones y 1 baño, con cocina y entrada independiente, ¡a solo un semáforo del Centro Comercial Los Colobos en Carolina! Excelente ubicación, con fácil acceso a centros comerciales, supermercados, escuelas y principales vías. Agua y luz incluidas en la renta.",
      en: "2-bedroom, 1-bathroom apartment with kitchen and private entrance, just one traffic light from Los Colobos Shopping Center in Carolina! Great location with easy access to shopping centers, supermarkets, schools and main roads. Water and electricity included in the rent.",
    },
    caracteristicas: {
      es: ["Entrada independiente", "Cocina", "A un semáforo de Los Colobos", "Cerca de supermercados y escuelas", "Fácil acceso a vías principales"],
      en: ["Private entrance", "Kitchen", "One light from Los Colobos", "Near supermarkets and schools", "Easy access to main roads"],
    },
    incluye: {
      es: ["Agua", "Luz"],
      en: ["Water", "Electricity"],
    },
    requisitos: {
      es: ["Depósito de $1,050", "Identificación válida con foto", "Tarjeta de Seguro Social", "Evidencia de ingresos", "Certificado de antecedentes penales"],
      en: ["$1,050 security deposit", "Valid photo ID", "Social Security card", "Proof of income", "Criminal background certificate"],
    },
    fotos: [
      "fotos/loiza-valley-canovanas/01-fachada.webp",
      "fotos/loiza-valley-canovanas/02-cocina.webp",
      "fotos/loiza-valley-canovanas/03-pasillo.webp",
      "fotos/loiza-valley-canovanas/04-habitacion-1.webp",
      "fotos/loiza-valley-canovanas/05-habitacion-2.webp",
      "fotos/loiza-valley-canovanas/06-bano.webp",
    ],
  },
  {
    id: "apartamento-universal-plaza-trujillo-alto",
    operacion: "renta",
    tipo: "apartamento",
    destacada: true,
    precio: 1175,
    pueblo: "Trujillo Alto",
    sector: "Cond. Universal Plaza",
    habitaciones: 2,
    banos: 1,
    estacionamientos: 0,
    unidades: 0,
    area: 0,
    rentaEstimada: 0,
    titulo: { es: "Apartamento en renta en Condominio Universal Plaza", en: "Apartment for rent at Universal Plaza Condominium" },
    descripcion: {
      es: "Excelente oportunidad para vivir en una ubicación privilegiada en Trujillo Alto, con fácil acceso a comercios y a las principales vías. Apartamento en 2do nivel con 2 habitaciones, 1 baño, sala, cocina, comedor y un cuarto de oficina que puedes usar como tercera habitación.",
      en: "Great opportunity to live in a prime location in Trujillo Alto, with easy access to shops and main roads. Second-floor apartment with 2 bedrooms, 1 bathroom, living room, kitchen, dining room and an office room you can use as a third bedroom.",
    },
    caracteristicas: {
      es: ["Apartamento en 2do nivel", "Sala", "Cocina", "Comedor", "Cuarto de oficina o tercera habitación", "Fácil acceso a comercios y vías principales"],
      en: ["Second-floor apartment", "Living room", "Kitchen", "Dining room", "Office room or third bedroom", "Easy access to shops and main roads"],
    },
    requisitos: {
      es: ["Depósito de $1,175", "Identificación válida con foto", "Tarjeta de Seguro Social", "Evidencia de ingresos", "Certificado de antecedentes penales"],
      en: ["$1,175 security deposit", "Valid photo ID", "Social Security card", "Proof of income", "Criminal background certificate"],
    },
    nota: { es: "💧⚡ Agua y luz no incluidas.", en: "💧⚡ Water and electricity not included." },
    fotos: [
      "fotos/universal-plaza-trujillo-alto/01-fachada.webp",
      "fotos/universal-plaza-trujillo-alto/02-sala.webp",
      "fotos/universal-plaza-trujillo-alto/03-cocina.webp",
      "fotos/universal-plaza-trujillo-alto/04-habitacion-1.webp",
      "fotos/universal-plaza-trujillo-alto/05-habitacion-2.webp",
      "fotos/universal-plaza-trujillo-alto/06-oficina.webp",
      "fotos/universal-plaza-trujillo-alto/07-cuarto-adicional.webp",
      "fotos/universal-plaza-trujillo-alto/08-bano.webp",
      "fotos/universal-plaza-trujillo-alto/09-area-lavadora.webp",
    ],
  },
  {
    id: "multifamiliar-villa-del-caney-trujillo-alto",
    operacion: "venta",
    tipo: "multifamiliar",
    inversion: true,
    destacada: true,
    precio: 300000,
    pueblo: "Trujillo Alto",
    sector: "Urb. Villa del Caney",
    habitaciones: 6,
    banos: 3,
    estacionamientos: 2,
    unidades: 2,
    area: 0,
    rentaEstimada: 0,
    titulo: { es: "Multifamiliar en Villa del Caney, Trujillo Alto", en: "Multifamily home in Villa del Caney, Trujillo Alto" },
    descripcion: {
      es: "¡Nueva en el mercado! Excelente oportunidad para vivir en una unidad y generar ingresos con la otra, o como inversión. Dos unidades de 3 habitaciones cada una; la segunda tiene entrada privada. Ideal para inversión o para familias que desean espacio adicional con potencial de renta.",
      en: "New on the market! A great opportunity to live in one unit and earn income from the other, or as an investment. Two 3-bedroom units; the second one has a private entrance. Ideal for investors or for families who want extra space with rental potential.",
    },
    // Una sección por unidad en la ficha
    unidadesDetalle: [
      {
        titulo: { es: "Primera unidad", en: "First unit" },
        lista: {
          es: ["3 habitaciones", "2 baños", "Sala", "Comedor", "Cocina", "Balcón", "Marquesina para 2 vehículos"],
          en: ["3 bedrooms", "2 bathrooms", "Living room", "Dining room", "Kitchen", "Balcony", "Carport for 2 vehicles"],
        },
      },
      {
        titulo: { es: "Segunda unidad (entrada privada)", en: "Second unit (private entrance)" },
        lista: {
          es: ["3 habitaciones", "1 baño", "Sala", "Comedor", "Cocina", "Entrada independiente"],
          en: ["3 bedrooms", "1 bathroom", "Living room", "Dining room", "Kitchen", "Private entrance"],
        },
      },
    ],
    caracteristicas: {
      es: ["1 contador de luz", "1 contador de agua", "Ideal para inversión", "Potencial de renta"],
      en: ["1 electricity meter", "1 water meter", "Ideal for investment", "Rental potential"],
    },
    fotos: [
      "fotos/villa-del-caney-trujillo-alto/01-fachada.webp",
    ],
  },
  {
    id: "casa-valencia-san-juan",
    operacion: "renta",
    tipo: "casa",
    destacada: true,
    precio: 1100,
    pueblo: "San Juan",
    sector: "Urb. Valencia",
    habitaciones: 3,
    banos: 1,
    estacionamientos: 0,
    unidades: 0,
    area: 0,
    rentaEstimada: 0,
    titulo: { es: "Casa en renta en Urb. Valencia, San Juan", en: "House for rent in Urb. Valencia, San Juan" },
    descripcion: {
      es: "Casa cómoda y bien ubicada en la Urb. Valencia, San Juan, con fácil acceso a comercios, escuelas y vías principales. Cuenta con 3 habitaciones, 1 baño, sala, comedor, cocina y área de laundry. El agua está incluida en la renta.",
      en: "Comfortable, well-located house in Urb. Valencia, San Juan, with easy access to shops, schools and main roads. It has 3 bedrooms, 1 bathroom, living room, dining room, kitchen and laundry area. Water is included in the rent.",
    },
    caracteristicas: {
      es: ["Sala", "Comedor", "Cocina", "Área de laundry", "Fácil acceso a comercios, escuelas y vías principales"],
      en: ["Living room", "Dining room", "Kitchen", "Laundry area", "Easy access to shops, schools and main roads"],
    },
    incluye: {
      es: ["Agua"],
      en: ["Water"],
    },
    requisitos: {
      es: ["Depósito de $1,200", "Identificación vigente", "Seguro social", "Evidencia de ingreso", "Certificado de buena conducta"],
      en: ["$1,200 security deposit", "Valid ID", "Social Security card", "Proof of income", "Certificate of good conduct"],
    },
    nota: { es: "⚡ La electricidad no está incluida.", en: "⚡ Electricity is not included." },
    fotos: [
      "fotos/valencia-san-juan/01-fachada.webp",
      "fotos/valencia-san-juan/02-sala-comedor.webp",
      "fotos/valencia-san-juan/03-cocina.webp",
      "fotos/valencia-san-juan/04-habitacion-1.webp",
      "fotos/valencia-san-juan/05-habitacion-2.webp",
      "fotos/valencia-san-juan/06-habitacion-3.webp",
      "fotos/valencia-san-juan/07-bano.webp",
      "fotos/valencia-san-juan/08-area-laundry.webp",
    ],
  },
  {
    id: "apartamento-armonia-los-prados-caguas",
    operacion: "venta",
    tipo: "apartamento",
    destacada: true,
    precio: 349000,
    pueblo: "Caguas",
    sector: "Cond. Armonía en Los Prados",
    habitaciones: 3,
    banos: 2,
    estacionamientos: 0,
    unidades: 0,
    area: 0,
    rentaEstimada: 0,
    titulo: { es: "Apartamento en venta en Condominio Armonía, Los Prados", en: "Apartment for sale at Armonía Condominium, Los Prados" },
    descripcion: {
      es: "¡Nuevo en el mercado! Apartamento de 3 habitaciones y 2 baños en el Condominio Armonía en Los Prados, Caguas. Vive en una excelente ubicación con la comodidad y seguridad que buscas, en un condominio con excelente ambiente y acceso conveniente a comercios, escuelas y vías principales.",
      en: "New on the market! 3-bedroom, 2-bathroom apartment at Armonía Condominium in Los Prados, Caguas. Live in a great location with the comfort and security you're looking for, in a condominium with a great atmosphere and convenient access to shops, schools and main roads.",
    },
    caracteristicas: {
      es: ["3 habitaciones", "2 baños", "Condominio con excelente ambiente", "Comodidad y seguridad", "Acceso conveniente a comercios, escuelas y vías principales"],
      en: ["3 bedrooms", "2 bathrooms", "Condominium with a great atmosphere", "Comfort and security", "Convenient access to shops, schools and main roads"],
    },
    fotos: [
      "fotos/armonia-los-prados-caguas/01-vista-aerea.webp",
      "fotos/armonia-los-prados-caguas/02-piscina.webp",
      "fotos/armonia-los-prados-caguas/03-entrada-control-acceso.webp",
      "fotos/armonia-los-prados-caguas/04-cancha.webp",
      "fotos/armonia-los-prados-caguas/05-cocina.webp",
      "fotos/armonia-los-prados-caguas/06-cocina-2.webp",
      "fotos/armonia-los-prados-caguas/07-balcon.webp",
    ],
  },
  {
    id: "multifamiliar-mambiche-blanco-humacao",
    operacion: "venta",
    tipo: "multifamiliar",
    inversion: true,
    destacada: true,
    precio: 165000,
    precioNota: { es: "Negociable", en: "Negotiable" },
    pueblo: "Humacao",
    sector: "Bo. Mambiche Blanco",
    habitaciones: 5,
    banos: 6,
    estacionamientos: 0,
    unidades: 3,
    area: 0,
    rentaEstimada: 0,
    avisoFotos: {
      es: "🖼️ Aviso importante: algunas imágenes son renders con home staging virtual y buscan mostrar el potencial residencial de la propiedad.",
      en: "🖼️ Important notice: some images are renders with virtual home staging, meant to show the property's residential potential.",
    },
    titulo: { es: "Multifamiliar de 3 unidades en Humacao", en: "3-unit multifamily property in Humacao" },
    descripcion: {
      es: "Multifamiliar de 3 unidades en el Bo. Mambiche Blanco, Humacao: un local comercial con barra y dos unidades residenciales. Tiene 3 contadores de luz, marquesina y patio. ¡Excelente para inversión o para vivir de la renta!",
      en: "3-unit multifamily property in Bo. Mambiche Blanco, Humacao: a commercial space with a bar and two residential units. It has 3 electricity meters, a carport and a yard. Excellent for investment or to live off the rent!",
    },
    unidadesDetalle: [
      {
        titulo: { es: "1ra unidad – Comercial", en: "Unit 1 – Commercial" },
        lista: {
          es: ["Local con barra", "Área abierta", "2 baños", "Terraza"],
          en: ["Space with a bar", "Open area", "2 bathrooms", "Terrace"],
        },
      },
      {
        titulo: { es: "2da unidad – Residencial grande", en: "Unit 2 – Large residential" },
        lista: {
          es: ["3 habitaciones", "3 baños privados", "Sala", "Cocina", "Balcón"],
          en: ["3 bedrooms", "3 private bathrooms", "Living room", "Kitchen", "Balcony"],
        },
      },
      {
        titulo: { es: "3ra unidad – Residencial", en: "Unit 3 – Residential" },
        lista: {
          es: ["2 habitaciones", "1 baño", "Sala", "Cocina", "Balcón"],
          en: ["2 bedrooms", "1 bathroom", "Living room", "Kitchen", "Balcony"],
        },
      },
    ],
    caracteristicas: {
      es: ["3 contadores de luz", "1 utility room", "Marquesina", "Patio", "Excelente para inversión o vivir de la renta"],
      en: ["3 electricity meters", "1 utility room", "Carport", "Yard", "Great for investment or living off the rent"],
    },
    fotos: [
      "fotos/mambiche-blanco-humacao/01-fachada.webp",
      "fotos/mambiche-blanco-humacao/02-fachada-lateral.webp",
      "fotos/mambiche-blanco-humacao/03-local-comercial-barra.webp",
      "fotos/mambiche-blanco-humacao/04-local-comercial-barra-2.webp",
      "fotos/mambiche-blanco-humacao/05-terraza.webp",
      "fotos/mambiche-blanco-humacao/06-cocina.webp",
      "fotos/mambiche-blanco-humacao/07-sala.webp",
      "fotos/mambiche-blanco-humacao/08-sala-pasillo.webp",
      "fotos/mambiche-blanco-humacao/09-habitacion-1.webp",
      "fotos/mambiche-blanco-humacao/10-habitacion-2.webp",
      "fotos/mambiche-blanco-humacao/11-habitacion-3.webp",
      "fotos/mambiche-blanco-humacao/12-habitacion-4.webp",
      "fotos/mambiche-blanco-humacao/13-balcon.webp",
      "fotos/mambiche-blanco-humacao/14-balcon-2.webp",
      "fotos/mambiche-blanco-humacao/15-area-abierta.webp",
      "fotos/mambiche-blanco-humacao/16-cuarto-adicional.webp",
      "fotos/mambiche-blanco-humacao/17-bano-1.webp",
      "fotos/mambiche-blanco-humacao/18-bano-2.webp",
      "fotos/mambiche-blanco-humacao/19-bano-3.webp",
      "fotos/mambiche-blanco-humacao/20-bano-4.webp",
    ],
  },
  {
    id: "casa-metropolis-carolina",
    operacion: "venta",
    tipo: "casa",
    destacada: true,
    precio: 285000,
    pueblo: "Carolina",
    sector: "Urb. Metrópolis",
    habitaciones: 3,
    banos: 2,
    estacionamientos: 0,
    unidades: 0,
    area: 0,
    rentaEstimada: 0,
    avisoFotos: {
      es: "🖼️ Nota: las imágenes utilizadas en este anuncio han sido optimizadas con herramientas de IA para fines ilustrativos.",
      en: "🖼️ Note: the images used in this listing have been enhanced with AI tools for illustrative purposes.",
    },
    titulo: { es: "Casa remodelada en Urb. Metrópolis, Carolina", en: "Remodeled house in Urb. Metrópolis, Carolina" },
    descripcion: {
      es: "¡Nueva en el mercado! Casa completamente remodelada en una excelente zona de Carolina. Cuenta con 3 habitaciones, 2 baños, amplia sala, comedor, cocina, marquesina y un patio ideal para disfrutar en familia o con tus mascotas.",
      en: "New on the market! Completely remodeled house in a great area of Carolina. It has 3 bedrooms, 2 bathrooms, a spacious living room, dining room, kitchen, carport and a yard ideal for enjoying with family or pets.",
    },
    caracteristicas: {
      es: ["Completamente remodelada", "Amplia sala", "Comedor", "Cocina", "Marquesina", "Patio ideal para familia o mascotas", "Excelente zona"],
      en: ["Completely remodeled", "Spacious living room", "Dining room", "Kitchen", "Carport", "Yard ideal for family or pets", "Great area"],
    },
    fotos: [
      "fotos/metropolis-carolina/01-fachada.webp",
    ],
  },
  {
    id: "apartamento-plaza-del-este-canovanas",
    operacion: "venta",
    tipo: "apartamento",
    destacada: true,
    precio: 205000,
    hoa: 75,
    pueblo: "Canóvanas",
    sector: "Plaza del Este",
    habitaciones: 3,
    banos: 2,
    estacionamientos: 0,
    unidades: 0,
    area: 0,
    rentaEstimada: 0,
    titulo: { es: "Apartamento en venta en Plaza del Este, Canóvanas", en: "Apartment for sale at Plaza del Este, Canóvanas" },
    descripcion: {
      es: "Hermoso apartamento en el complejo Plaza del Este en Canóvanas, ideal para familias o como inversión. Cuenta con 3 habitaciones, 2 baños, sala, cocina y comedor, en un complejo con piscina, gazebo y área de juegos para niños. Excelente ubicación. HOA de $75 mensuales.",
      en: "Beautiful apartment in the Plaza del Este complex in Canóvanas, ideal for families or as an investment. It has 3 bedrooms, 2 bathrooms, living room, kitchen and dining room, in a complex with a pool, gazebo and kids' playground. Great location. HOA of $75 per month.",
    },
    caracteristicas: {
      es: ["Sala", "Cocina", "Comedor", "Ideal para familias o inversión", "Excelente ubicación"],
      en: ["Living room", "Kitchen", "Dining room", "Ideal for families or investment", "Great location"],
    },
    amenidades: {
      es: ["Piscina", "Gazebo para actividades", "Área de juegos para niños", "Ambiente tranquilo y familiar"],
      en: ["Pool", "Gazebo for events", "Kids' playground", "Quiet, family-friendly atmosphere"],
    },
    fotos: [
      "fotos/plaza-del-este-canovanas/01-complejo.webp",
      "fotos/plaza-del-este-canovanas/02-piscina.webp",
    ],
  },
];
