// ============================================================
//  Código común: idioma, encabezado, pie, tarjetas y WhatsApp.
//  Normalmente NO necesitas tocar este archivo.
//  Los textos fijos de la página están en TEXTOS (abajo).
// ============================================================
(function () {
  const N = window.NEGOCIO;
  const P = window.PROPIEDADES || [];

  // ---------- Textos fijos en los dos idiomas ----------
  const TEXTOS = {
    es: {
      inicio: "Inicio", propiedades: "Propiedades", servicios: "Servicios", nosotros: "Nosotros", contacto: "Contacto",
      venta: "Venta", renta: "Renta", todas: "Todas", mes: "/mes", consultar: "Consultar precio",
      casa: "Casa", apartamento: "Apartamento", multifamiliar: "Multifamiliar", comercial: "Comercial", terreno: "Terreno",
      reposeida: "Reposeída", inversion: "Inversión",
      hab: "hab.", bano: "baño", banos: "baños", unid: "unid.", estac: "estac.",
      operacion: "Operación", tipo: "Tipo", pueblo: "Pueblo", cualquiera: "Cualquiera",
      buscar: "Buscar", heroBadge: "Inventario 100% verificado • Área Este y Metro",
      heroTitulo: "Encuentra tu próxima propiedad o inversión en Puerto Rico",
      heroTexto: "Propiedades residenciales, multifamiliares, comerciales y reposeídas en venta y renta, con asesoría directa y coordinación rápida de visitas.",
      verTodas: "Ver todas las propiedades", agendar: "Agendar consulta",
      destacadas: "Propiedades destacadas", destacadasSub: "Una selección de nuestras mejores opciones disponibles hoy.",
      porQue: "Por qué elegirnos", v1t: "Corredora licenciada", v1: "Xiomara Rosado, Lic. C-19844: asesoría profesional y transparente.",
      v2t: "Conocemos la zona", v2: "Especialistas en el Área Este y Metro, incluyendo Caguas.",
      v3t: "Inversionistas bienvenidos", v3: "Multifamiliares, comerciales y reposeídas con estimados de renta.",
      v4t: "Respuesta rápida", v4: "Escríbenos por WhatsApp y coordinamos tu visita.",
      franjaTitulo: "¿Quieres vender o rentar tu propiedad?", franjaTexto: "Te orientamos sin compromiso y la promovemos para que se venda o rente rápido.",
      hablemos: "Hablemos por WhatsApp",
      filtros: "Filtros", precioMin: "Precio mín.", precioMax: "Precio máx.", habitaciones: "Habitaciones", limpiar: "Limpiar filtros",
      soloReposeidas: "Solo reposeídas", soloInversion: "Solo inversión",
      ordenar: "Ordenar", recientes: "Destacadas primero", precioAsc: "Precio: menor a mayor", precioDesc: "Precio: mayor a menor",
      resultados: "{n} propiedades encontradas", resultado1: "1 propiedad encontrada", sinResultados: "No hay propiedades con esos filtros. Prueba quitando alguno.",
      listadoSub: "Filtra por operación, tipo, pueblo, precio y habitaciones.",
      verReposeidas: "Ver más reposeídas ↗", reposeidasTexto: "¿Buscas reposeídas? Consulta el listado completo actualizado.",
      habitacionesL: "Habitaciones", banosL: "Baños", estacionamientos: "Estacionamientos", areaL: "Área", unidadesL: "Unidades", rentaEst: "Renta estimada",
      descripcion: "Descripción", caracteristicas: "Características", ubicacion: "Ubicación",
      incluye: "La renta incluye", requisitos: "Requisitos", terrenoL: "Terreno", hoaL: "HOA (mantenimiento)", amenidades: "Amenidades del complejo",
      meInteresa: "Me interesa por WhatsApp", llamar: "Llamar a la oficina", agendarTexto: "Agenda una visita y resuelve tus dudas directamente con la corredora.",
      agendarVisita: "Agendar visita",
      noEncontrada: "No encontramos esta propiedad.", volver: "Volver a propiedades", similares: "También te puede interesar",
      msgPropiedad: "Hola Xiomara, me interesa recibir más información sobre: \"{titulo}\" ({precio}) que vi en la página de Fantastic Property.",
      msgGeneral: "Hola Xiomara, me gustaría recibir información de Fantastic Property.",
      serviciosTitulo: "Servicios", serviciosSub: "Además de bienes raíces, te ayudamos a mejorar tu propiedad.",
      s1t: "Compra y venta", s1: "Te acompañamos desde la búsqueda hasta el cierre: ofertas, financiamiento y notaría.",
      s2t: "Rentas", s2: "Encontramos inquilinos y te ayudamos con contratos de renta a corto o largo plazo.",
      s3t: "Asesoría de inversión", s3: "Análisis de multifamiliares, comerciales y reposeídas con estimados de renta.",
      s4t: "Propiedades reposeídas", s4: "Orientación sobre el proceso de compra de propiedades bancarias.",
      s5t: "Remodelación", s5: "Remodelamos casas y negocios con un equipo de profesionales capacitados.",
      s6t: "Handyman", s6: "Reparaciones y mantenimiento: pintura, plomería, electricidad menor y más.",
      pedirServicio: "Pedir información",
      nosotrosTitulo: "Sobre nosotros", nosotrosSub: "Corredora de bienes raíces licenciada en Puerto Rico.",
      nuestraHistoria: "Quiénes somos", equipo: "Nuestro equipo",
      contactoTitulo: "Contacto y citas", contactoSub: "Agenda tu visita o asesoría directamente con Xiomara Rosado (Lic. C-19844).",
      oficina: "Oficina", celular: "Celular / WhatsApp", correo: "Correo", direccion: "Dirección", horario: "Horario",
      nombre: "Nombre completo", tuTel: "Teléfono / WhatsApp", mensaje: "Mensaje (opcional)", tipoConsulta: "Tipo de consulta",
      c1: "Visita a propiedad", c2: "Consulta de venta (vender mi propiedad)", c3: "Asesoría de inversión / multifamiliar", c4: "Orientación sobre reposeídas", c5: "Remodelación / handyman",
      fecha: "Fecha preferida", hora: "Horario preferido",
      enviar: "Enviar solicitud por WhatsApp", notaForm: "Al enviar se abrirá WhatsApp con tu solicitud lista. Te confirmaremos la cita por ese medio.",
      msgCita: "Nueva cita web - Fantastic Property:\nCliente: {nombre}\nTel: {tel}\nConsulta: {tipo}\nFecha: {fecha} a las {hora}\n{mensaje}",
      derechos: "Todos los derechos reservados.", navegacion: "Navegación", siguenos: "Síguenos", contactoDirecto: "Contacto directo",
      terminos: "Términos y condiciones", especialistas: "Especialistas en el Área Este y Metro de Puerto Rico (incluyendo Caguas).",
      corredoraResp: "Corredora responsable",
      tc1: "La información publicada en este portal de Fantastic Property (Lic. C-19844) tiene fines informativos y está sujeta a verificación de disponibilidad, cambios de precio o retiro del mercado sin previo aviso.",
      tc2: "Las proyecciones de renta o inversión son estimados referenciales y deben ser validados según el financiamiento y evaluación de cada comprador. Para visitas presenciales a propiedades reposeídas o residenciales, se requiere coordinación previa y evidencia de pre-cualificación bancaria o fondos disponibles.",
    },
    en: {
      inicio: "Home", propiedades: "Properties", servicios: "Services", nosotros: "About us", contacto: "Contact",
      venta: "For sale", renta: "For rent", todas: "All", mes: "/mo", consultar: "Price on request",
      casa: "House", apartamento: "Apartment", multifamiliar: "Multifamily", comercial: "Commercial", terreno: "Land",
      reposeida: "Bank-owned", inversion: "Investment",
      hab: "bd", bano: "ba", banos: "ba", unid: "units", estac: "parking",
      operacion: "Listing", tipo: "Type", pueblo: "Town", cualquiera: "Any",
      buscar: "Search", heroBadge: "100% verified listings • East & Metro areas",
      heroTitulo: "Find your next home or investment in Puerto Rico",
      heroTexto: "Residential, multifamily, commercial and bank-owned properties for sale and rent, with direct advice and fast showing coordination.",
      verTodas: "See all properties", agendar: "Book a consultation",
      destacadas: "Featured properties", destacadasSub: "A selection of our best options available today.",
      porQue: "Why choose us", v1t: "Licensed broker", v1: "Xiomara Rosado, Lic. C-19844: professional, transparent advice.",
      v2t: "We know the area", v2: "Specialists in the East and Metro areas, including Caguas.",
      v3t: "Investors welcome", v3: "Multifamily, commercial and bank-owned properties with rent estimates.",
      v4t: "Fast replies", v4: "Message us on WhatsApp and we'll schedule your showing.",
      franjaTitulo: "Want to sell or rent out your property?", franjaTexto: "We'll advise you at no cost and promote it so it sells or rents fast.",
      hablemos: "Chat on WhatsApp",
      filtros: "Filters", precioMin: "Min price", precioMax: "Max price", habitaciones: "Bedrooms", limpiar: "Clear filters",
      soloReposeidas: "Bank-owned only", soloInversion: "Investment only",
      ordenar: "Sort", recientes: "Featured first", precioAsc: "Price: low to high", precioDesc: "Price: high to low",
      resultados: "{n} properties found", resultado1: "1 property found", sinResultados: "No properties match those filters. Try removing one.",
      listadoSub: "Filter by listing type, property type, town, price and bedrooms.",
      verReposeidas: "See more bank-owned ↗", reposeidasTexto: "Looking for bank-owned homes? See the full, updated list.",
      habitacionesL: "Bedrooms", banosL: "Bathrooms", estacionamientos: "Parking", areaL: "Area", unidadesL: "Units", rentaEst: "Estimated rent",
      descripcion: "Description", caracteristicas: "Features", ubicacion: "Location",
      incluye: "Rent includes", requisitos: "Requirements", terrenoL: "Lot", hoaL: "HOA fee", amenidades: "Community amenities",
      meInteresa: "I'm interested (WhatsApp)", llamar: "Call the office", agendarTexto: "Book a showing and get your questions answered directly by the broker.",
      agendarVisita: "Book a showing",
      noEncontrada: "We couldn't find this property.", volver: "Back to properties", similares: "You may also like",
      msgPropiedad: "Hi Xiomara, I'd like more information about: \"{titulo}\" ({precio}), which I saw on the Fantastic Property website.",
      msgGeneral: "Hi Xiomara, I'd like to receive information from Fantastic Property.",
      serviciosTitulo: "Services", serviciosSub: "Beyond real estate, we help you improve your property.",
      s1t: "Buying and selling", s1: "We guide you from search to closing: offers, financing and notary.",
      s2t: "Rentals", s2: "We find tenants and help with short- or long-term lease agreements.",
      s3t: "Investment advice", s3: "Analysis of multifamily, commercial and bank-owned properties with rent estimates.",
      s4t: "Bank-owned properties", s4: "Guidance on the process of buying bank-owned homes.",
      s5t: "Remodeling", s5: "We remodel homes and businesses with a team of trained professionals.",
      s6t: "Handyman", s6: "Repairs and maintenance: painting, plumbing, minor electrical and more.",
      pedirServicio: "Request info",
      nosotrosTitulo: "About us", nosotrosSub: "Licensed real estate brokerage in Puerto Rico.",
      nuestraHistoria: "Who we are", equipo: "Our team",
      contactoTitulo: "Contact & appointments", contactoSub: "Book your showing or consultation directly with Xiomara Rosado (Lic. C-19844).",
      oficina: "Office", celular: "Cell / WhatsApp", correo: "Email", direccion: "Address", horario: "Hours",
      nombre: "Full name", tuTel: "Phone / WhatsApp", mensaje: "Message (optional)", tipoConsulta: "Type of inquiry",
      c1: "Property showing", c2: "Selling my property", c3: "Investment / multifamily advice", c4: "Bank-owned guidance", c5: "Remodeling / handyman",
      fecha: "Preferred date", hora: "Preferred time",
      enviar: "Send request via WhatsApp", notaForm: "Sending opens WhatsApp with your request ready. We'll confirm your appointment there.",
      msgCita: "New web appointment - Fantastic Property:\nClient: {nombre}\nPhone: {tel}\nInquiry: {tipo}\nDate: {fecha} at {hora}\n{mensaje}",
      derechos: "All rights reserved.", navegacion: "Navigation", siguenos: "Follow us", contactoDirecto: "Direct contact",
      terminos: "Terms and conditions", especialistas: "Specialists in Puerto Rico's East and Metro areas (including Caguas).",
      corredoraResp: "Responsible broker",
      tc1: "The information published on this Fantastic Property (Lic. C-19844) website is for informational purposes and is subject to availability, price changes or withdrawal from the market without notice.",
      tc2: "Rent or investment projections are reference estimates and must be validated according to each buyer's financing and evaluation. In-person showings of bank-owned or residential properties require prior scheduling and proof of bank pre-qualification or available funds.",
    },
  };

  // ---------- Idioma ----------
  let idioma = localStorage.getItem("idioma") || "es";
  const t = (clave, vars = {}) => {
    let s = (TEXTOS[idioma] && TEXTOS[idioma][clave]) || TEXTOS.es[clave] || clave;
    for (const k in vars) s = s.split("{" + k + "}").join(vars[k]);
    return s;
  };
  // Texto bilingüe de los datos: { es, en } → el del idioma actual (o español si falta)
  const tx = (obj) => (obj == null ? "" : typeof obj === "string" ? obj : obj[idioma] || obj.es || "");

  function cambiarIdioma(nuevo) {
    idioma = nuevo;
    localStorage.setItem("idioma", nuevo);
    pintarTodo();
  }

  // ---------- Utilidades ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const dinero = (n) => new Intl.NumberFormat(idioma === "en" ? "en-US" : "es-PR", { style: "currency", currency: N.moneda || "USD", maximumFractionDigits: 0 }).format(n);
  const numero = (n) => new Intl.NumberFormat(idioma === "en" ? "en-US" : "es-PR").format(n);
  const precioTexto = (p) => (!p.precio ? t("consultar")
    : dinero(p.precio) + (p.operacion === "renta" ? t("mes") : "") + (p.precioNota ? " " + tx(p.precioNota) : ""));
  const precio = (p) => {
    if (!p.precio) return t("consultar");
    const nota = p.precioNota ? ` <small class="precio-nota">${esc(tx(p.precioNota))}</small>` : "";
    return (p.operacion === "renta" ? `${dinero(p.precio)} <small>${t("mes")}</small>` : dinero(p.precio)) + nota;
  };
  const enlaceWhatsApp = (texto) => `https://wa.me/${N.whatsapp}?text=${encodeURIComponent(texto)}`;
  const tel = (n) => "tel:" + String(n).replace(/[^\d+]/g, "");
  // Imagen de respaldo si una foto no carga
  const FOTO_RESPALDO = "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#eef4ef"/><path d="M200 95l-80 65v75h55v-50h50v50h55v-75z" fill="#c4d6c9"/></svg>'
  );
  const img = (src, alt, extra = "") => `<img src="${esc(src || FOTO_RESPALDO)}" alt="${esc(alt)}" loading="lazy" onerror="this.onerror=null;this.src='${FOTO_RESPALDO}'" ${extra}>`;

  // Terreno en las dos medidas: "2,000 m² (21,528 p²)"   (1 m² = 10.7639 p²)
  const terrenoTexto = (p) => (p.terrenoM2 ? `${numero(p.terrenoM2)} m² (${numero(Math.round(p.terrenoM2 * 10.7639))} p²)` : "");

  // Datos cortos de una propiedad (hab., baños, área...)
  function datosCortos(p) {
    const d = [];
    if (p.unidades) d.push(`<span><strong>${p.unidades}</strong> ${t("unid")}</span>`);
    if (p.habitaciones) d.push(`<span><strong>${p.habitaciones}</strong> ${t("hab")}</span>`);
    if (p.banos) d.push(`<span><strong>${p.banos}</strong> ${p.banos === 1 ? t("bano") : t("banos")}</span>`);
    if (p.area) d.push(`<span><strong>${numero(p.area)}</strong> ${N.unidadArea}</span>`);
    else if (p.terrenoM2) d.push(`<span><strong>${numero(p.terrenoM2)}</strong> m²</span>`);
    else if (p.estacionamientos) d.push(`<span><strong>${p.estacionamientos}</strong> ${t("estac")}</span>`);
    return d.join("");
  }

  function tarjeta(p) {
    const extra = p.reposeida ? `<span class="chip chip-extra reposeida">${t("reposeida")}</span>`
      : p.inversion ? `<span class="chip chip-extra inversion">${t("inversion")}</span>` : "";
    return `
      <a class="tarjeta" href="propiedad.html?id=${encodeURIComponent(p.id)}">
        <div class="tarjeta-foto">
          ${img(p.fotos && p.fotos[0], tx(p.titulo))}
          <span class="chip ${p.operacion}">${t(p.operacion)}</span>
          ${extra}
          <span class="chip chip-tipo">${t(p.tipo)}</span>
        </div>
        <div class="tarjeta-cuerpo">
          <div class="precio">${precio(p)}</div>
          <h3 style="margin:0">${esc(tx(p.titulo))}</h3>
          <div class="zona">📍 ${p.sector ? esc(p.sector) + ", " : ""}${esc(p.pueblo)}, PR</div>
          <div class="datos">${datosCortos(p)}</div>
          ${p.aviso ? `<div class="aviso-tarjeta">⚠️ ${esc(tx(p.aviso))}</div>` : ""}
        </div>
      </a>`;
  }

  // ---------- Encabezado y pie ----------
  const ICONO_WA = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-1-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.3 14.3 0 0 0 5.5 4.9c2 .9 2.9 1 3.9.8.6-.1 1.9-.8 2.2-1.5s.3-1.3.2-1.5-.3-.2-.6-.4z"/></svg>';

  function pintarEncabezado() {
    const el = document.getElementById("encabezado");
    if (!el) return;
    const actual = document.body.dataset.pagina;
    const enlaces = [["index.html", "inicio"], ["propiedades.html", "propiedades"], ["servicios.html", "servicios"], ["nosotros.html", "nosotros"], ["contacto.html", "contacto"]];
    el.innerHTML = `
      <div class="barra-sup">
        <div class="contenedor">
          <span>${t("corredoraResp")}: <strong>${esc(N.corredora)}, ${esc(N.licencia)}</strong></span>
          <span>${t("oficina")}: <a href="${tel(N.telefonoOficina)}">${esc(N.telefonoOficina)}</a> · Cel: <a href="${tel(N.telefonoCelular)}">${esc(N.telefonoCelular)}</a></span>
        </div>
      </div>
      <div class="encabezado">
        <div class="contenedor">
          <a class="logo" href="index.html" aria-label="${esc(N.nombre)}">${N.logo ? img(N.logo, N.nombre) : `<strong>${esc(N.nombre)}</strong>`}</a>
          <button class="menu-boton" aria-label="Menú">☰</button>
          <nav class="menu">
            ${enlaces.map(([href, k]) => `<a href="${href}" class="${actual === k ? "activo" : ""}">${t(k)}</a>`).join("")}
            <div class="idioma" role="group" aria-label="Idioma / Language">
              <button data-idioma="es" class="${idioma === "es" ? "activo" : ""}">ES</button>
              <button data-idioma="en" class="${idioma === "en" ? "activo" : ""}">EN</button>
            </div>
          </nav>
        </div>
      </div>`;
    el.querySelector(".menu-boton").onclick = () => el.querySelector(".menu").classList.toggle("abierto");
    el.querySelectorAll("[data-idioma]").forEach((b) => (b.onclick = () => cambiarIdioma(b.dataset.idioma)));
  }

  function pintarPie() {
    const el = document.getElementById("pie");
    if (!el) return;
    const redes = Object.entries(N.redes || {}).filter(([, url]) => url);
    el.className = "pie";
    el.innerHTML = `
      <div class="contenedor">
        <div class="pie-rejilla">
          <div>
            <h4>${esc(N.nombre)}</h4>
            <p>${esc(tx(N.lema))}</p>
            <p><strong style="color:#fff">${esc(N.corredora)} · ${esc(N.licencia)}</strong></p>
            <p>${t("especialistas")}</p>
          </div>
          <div>
            <h4>${t("contactoDirecto")}</h4>
            <ul>
              <li>${t("oficina")}: <a href="${tel(N.telefonoOficina)}">${esc(N.telefonoOficina)}</a></li>
              <li>${t("celular")}: <a href="${tel(N.telefonoCelular)}">${esc(N.telefonoCelular)}</a></li>
              ${N.email ? `<li><a href="mailto:${esc(N.email)}">${esc(N.email)}</a></li>` : ""}
              <li>${esc(N.direccion)}</li>
            </ul>
          </div>
          <div>
            <h4>${t("navegacion")}</h4>
            <ul>
              <li><a href="propiedades.html">${t("propiedades")}</a></li>
              <li><a href="servicios.html">${t("servicios")}</a></li>
              ${N.enlaceReposeidas ? `<li><a href="${esc(N.enlaceReposeidas)}" target="_blank" rel="noopener">${t("verReposeidas")}</a></li>` : ""}
              <li><a href="terminos.html">${t("terminos")}</a></li>
            </ul>
          </div>
          <div>
            <h4>${t("siguenos")}</h4>
            <ul>
              <li><a href="${enlaceWhatsApp(t("msgGeneral"))}" target="_blank" rel="noopener">WhatsApp</a></li>
              ${redes.map(([nombre, url]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener">${nombre[0].toUpperCase() + nombre.slice(1)}</a></li>`).join("")}
            </ul>
          </div>
        </div>
        <div class="pie-legal">© ${new Date().getFullYear()} ${esc(N.nombre)}. ${t("derechos")}</div>
      </div>`;
  }

  function pintarWhatsAppFlotante() {
    let a = document.querySelector(".wa-flotante");
    if (!a) {
      a = document.createElement("a");
      a.className = "wa-flotante";
      a.target = "_blank";
      a.rel = "noopener";
      a.setAttribute("aria-label", "WhatsApp");
      a.innerHTML = ICONO_WA;
      document.body.appendChild(a);
    }
    a.href = enlaceWhatsApp(t("msgGeneral"));
  }

  // Traduce los elementos fijos marcados con data-t="clave"
  function traducirFijos() {
    document.documentElement.lang = idioma;
    document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t(el.dataset.t)));
    document.querySelectorAll("[data-t-placeholder]").forEach((el) => (el.placeholder = t(el.dataset.tPlaceholder)));
  }

  function pintarTodo() {
    pintarEncabezado();
    pintarPie();
    pintarWhatsAppFlotante();
    traducirFijos();
    if (typeof window.pintarPagina === "function") window.pintarPagina();
  }

  // Lo que usan las páginas
  window.Sitio = { t, tx, esc, precio, precioTexto, numero, terrenoTexto, tarjeta, img, tel, enlaceWhatsApp, ICONO_WA, propiedades: P, negocio: N, idioma: () => idioma };

  document.addEventListener("DOMContentLoaded", pintarTodo);
})();
