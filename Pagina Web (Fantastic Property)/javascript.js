// Número oficial de WhatsApp de Fantastic Property
const TELEFONO_WHATSAPP = "17874352631";

// 1. Filtrar propiedades por categoría (Comprar, Invertir, Multifamiliar, Reposeídas)
function filtrarPropiedades(categoria, botonActivo) {
  const tarjetas = document.querySelectorAll(".card");
  const botones = document.querySelectorAll(".filter-btn");

  botones.forEach((btn) => btn.classList.remove("active"));
  botonActivo.classList.add("active");

  tarjetas.forEach((tarjeta) => {
    const catTarjeta = tarjeta.getAttribute("data-category");
    if (categoria === "todas" || catTarjeta === categoria) {
      tarjeta.style.display = "block";
    } else {
      tarjeta.style.display = "none";
    }
  });
}

// 2. Contacto directo por WhatsApp con referencia automática a la propiedad
function contactarWhatsApp(propiedad) {
  const mensaje = `Hola Xiomara, me interesa recibir más información sobre: ${propiedad} que vi en la página de Fantastic Property.`;
  const url = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}

// 3. Función para abrir link de propiedades reposeídas en una nueva pestaña
function abrirLinkReposeida() {
  const url = "https://fantasticproperty.deshow.com/";
  window.open(url, "_blank");
}

// 4. Gestión de Favoritos guardados localmente en el dispositivo
function guardarFavorito(boton, tituloPropiedad) {
  let favoritos = JSON.parse(localStorage.getItem("favoritos_fp")) || [];

  if (!favoritos.includes(tituloPropiedad)) {
    favoritos.push(tituloPropiedad);
    localStorage.setItem("favoritos_fp", JSON.stringify(favoritos));
    boton.textContent = "★ Guardado";
    boton.style.backgroundColor = "#1976D2";
    boton.style.color = "#FFFFFF";
  } else {
    favoritos = favoritos.filter((item) => item !== tituloPropiedad);
    localStorage.setItem("favoritos_fp", JSON.stringify(favoritos));
    boton.textContent = "☆ Favorito";
    boton.style.backgroundColor = "transparent";
    boton.style.color = "#1976D2";
  }
}

// 5. Coordinación de Citas con validación básica de horario ocupado
function agendarCita(evento) {
  evento.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const telefono = document.getElementById("telefono").value;
  const tipoConsulta = document.getElementById("tipoConsulta").value;
  const fecha = document.getElementById("fecha").value;
  const hora = document.getElementById("hora").value;
  const mensajeElemento = document.getElementById("mensajeCita");

  const claveHorario = `${fecha}_${hora}`;
  let citasReservadas = JSON.parse(localStorage.getItem("citas_fp")) || [];

  if (citasReservadas.includes(claveHorario)) {
    mensajeElemento.style.color = "#D32F2F";
    mensajeElemento.textContent = "Ese horario ya está ocupado para esa fecha. Por favor selecciona otra hora.";
    return;
  }

  citasReservadas.push(claveHorario);
  localStorage.setItem("citas_fp", JSON.stringify(citasReservadas));

  mensajeElemento.style.color = "#0B8043";
  mensajeElemento.textContent = `¡Solicitud confirmada para ${nombre}! Te esperamos el ${fecha} a las ${hora} (${tipoConsulta}).`;

  // Opción de enviar confirmación por WhatsApp a la corredora
  const textoWA = `Nueva Cita Web - Fantastic Property:\nCliente: ${nombre}\nTel: ${telefono}\nServicio: ${tipoConsulta}\nFecha: ${fecha} a las ${hora}`;
  const urlWA = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(textoWA)}`;
  window.open(urlWA, "_blank");

  document.getElementById("bookingForm").reset();
}

// 6. Funciones para abrir y cerrar Términos y Condiciones
function mostrarTC(evento) {
  evento.preventDefault();
  document.getElementById("modalTC").style.display = "block";
}

function cerrarTC() {
  document.getElementById("modalTC").style.display = "none";
}