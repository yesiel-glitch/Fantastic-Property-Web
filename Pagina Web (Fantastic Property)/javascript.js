// Número oficial de WhatsApp de Fantastic Property.
const TELEFONO_WHATSAPP = "17874352631";
let categoriaActiva = "todas";

// Combina la categoría seleccionada y el texto de búsqueda para mostrar resultados.
function actualizarCatalogo() {
  const tarjetas = document.querySelectorAll(".card");
  const busqueda = document.getElementById("busquedaPropiedades").value.trim().toLocaleLowerCase();
  let visibles = 0;

  tarjetas.forEach((tarjeta) => {
    const coincideCategoria =
      categoriaActiva === "todas" || tarjeta.dataset.category === categoriaActiva;
    const coincideTexto = tarjeta.textContent.toLocaleLowerCase().includes(busqueda);
    const mostrar = coincideCategoria && coincideTexto;

    tarjeta.style.display = mostrar ? "" : "none";
    if (mostrar) visibles += 1;
  });

  const resultado = document.getElementById("resultadoBusqueda");
  resultado.textContent = visibles === 1
    ? "Se muestra 1 propiedad."
    : `Se muestran ${visibles} propiedades.`;
}

// Cambia la categoría activa sin borrar el término de búsqueda.
function filtrarPropiedades(categoria, botonActivo) {
  categoriaActiva = categoria;
  document.querySelectorAll(".filter-btn").forEach((boton) => {
    const activo = boton === botonActivo;
    boton.classList.toggle("active", activo);
    boton.setAttribute("aria-pressed", String(activo));
  });
  actualizarCatalogo();
}

// Actualiza los resultados mientras se escribe en el buscador.
function buscarPropiedades() {
  actualizarCatalogo();
}

// Abre WhatsApp con el nombre de la propiedad en el mensaje.
function contactarWhatsApp(propiedad) {
  const mensaje = `Hola Xiomara, me interesa recibir más información sobre: ${propiedad} que vi en la página de Fantastic Property.`;
  const url = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// Abre el portal externo con el inventario de propiedades reposeídas.
function abrirLinkReposeida() {
  window.open("https://fantasticproperty.deshow.com/", "_blank", "noopener,noreferrer");
}

// Guarda o quita una propiedad de la lista local de favoritos.
function guardarFavorito(boton, tituloPropiedad) {
  let favoritos = JSON.parse(localStorage.getItem("favoritos_fp") || "[]");
  const guardado = favoritos.includes(tituloPropiedad);

  favoritos = guardado
    ? favoritos.filter((titulo) => titulo !== tituloPropiedad)
    : [...favoritos, tituloPropiedad];

  localStorage.setItem("favoritos_fp", JSON.stringify(favoritos));
  actualizarBotonFavorito(boton, !guardado);
}

// Sincroniza el texto y el estado accesible de un botón de favorito.
function actualizarBotonFavorito(boton, guardado) {
  boton.textContent = guardado ? "★ Guardado" : "☆ Favorito";
  boton.setAttribute("aria-pressed", String(guardado));
}

// Envía la solicitud de cita por WhatsApp; la fecha queda pendiente de confirmación.
function agendarCita(evento) {
  evento.preventDefault();

  const formulario = document.getElementById("bookingForm");
  const nombre = document.getElementById("nombre").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const tipoConsulta = document.getElementById("tipoConsulta").value;
  const fecha = document.getElementById("fecha").value;
  const hora = document.getElementById("hora").value;
  const mensajeElemento = document.getElementById("mensajeCita");
  const fechaSeleccionada = new Date(`${fecha}T00:00:00`);
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  if (fechaSeleccionada < hoy) {
    mensajeElemento.style.color = "#D32F2F";
    mensajeElemento.textContent = "Selecciona una fecha de hoy en adelante.";
    return;
  }

  const textoWA = `Solicitud de cita - Fantastic Property:\nCliente: ${nombre}\nTeléfono: ${telefono}\nConsulta: ${tipoConsulta}\nFecha preferida: ${fecha} a las ${hora}\nFavor confirmar disponibilidad.`;
  const urlWA = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(textoWA)}`;
  window.open(urlWA, "_blank", "noopener,noreferrer");

  mensajeElemento.style.color = "#0B8043";
  mensajeElemento.textContent = "Se abrió WhatsApp para enviar tu solicitud. La cita queda pendiente de confirmación.";
  formulario.reset();
}

// Muestra el diálogo de términos y condiciones.
function mostrarTC(evento) {
  evento.preventDefault();
  const modal = document.getElementById("modalTC");
  modal.style.display = "block";
  document.querySelector(".close-btn").focus();
}

// Cierra el diálogo de términos y condiciones.
function cerrarTC() {
  document.getElementById("modalTC").style.display = "none";
}

// Inicializa fechas, favoritos guardados y controles del menú y del diálogo.
document.addEventListener("DOMContentLoaded", () => {
  const campoFecha = document.getElementById("fecha");
  const hoy = new Date();
  const fechaLocal = new Date(hoy.getTime() - hoy.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  campoFecha.min = fechaLocal;

  const favoritos = JSON.parse(localStorage.getItem("favoritos_fp") || "[]");
  document.querySelectorAll(".card-actions .btn-outline[onclick*='guardarFavorito']").forEach((boton) => {
    const coincidencia = boton.getAttribute("onclick").match(/guardarFavorito\(this,\s*'([^']+)'\)/);
    if (coincidencia) {
      actualizarBotonFavorito(boton, favoritos.includes(coincidencia[1]));
    }
  });

  actualizarCatalogo();

  const botonMenu = document.getElementById("menuToggle");
  const navegacion = document.getElementById("mainNav");
  botonMenu.addEventListener("click", () => {
    const abierto = botonMenu.getAttribute("aria-expanded") === "true";
    botonMenu.setAttribute("aria-expanded", String(!abierto));
    navegacion.classList.toggle("is-open", !abierto);
  });

  navegacion.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      botonMenu.setAttribute("aria-expanded", "false");
      navegacion.classList.remove("is-open");
    });
  });

  document.getElementById("modalTC").addEventListener("click", (evento) => {
    if (evento.target.id === "modalTC") cerrarTC();
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") cerrarTC();
  });
});
