/* ==================================================================
   contacto.js — Validación del formulario de citas (contacto.html)
   ------------------------------------------------------------------
   1. Revisa que los campos estén bien llenos y muestra un mensaje de
      error debajo de cada campo que esté mal.
   2. Si todo está bien, abre WhatsApp con la solicitud ya escrita
      para la corredora. El sitio no guarda ningún dato.
   ================================================================== */

(function () {
  "use strict";

  var form = document.getElementById("form-cita");
  if (!form) return;

  var WHATSAPP = "17874352631";   // número de Fantastic Property (código de país 1)

  // Muestra (o borra) el mensaje de error de un campo, en español e inglés
  function marcarError(campo, mensajeEs, mensajeEn) {
    var caja = document.getElementById("error-" + campo.name);
    var hayError = Boolean(mensajeEs);
    campo.classList.toggle("campo-invalido", hayError);
    if (!caja) return;
    caja.hidden = !hayError;
    caja.innerHTML = hayError
      ? '<span lang="es">' + mensajeEs + '</span><span lang="en">' + mensajeEn + "</span>"
      : "";
  }

  function validar() {
    var ok = true;
    var c = form.elements;

    if (c.nombre.value.trim().length < 3) {
      marcarError(c.nombre, "Escribe tu nombre completo.", "Please enter your full name."); ok = false;
    } else marcarError(c.nombre);

    // Teléfono: 10 dígitos (ej. 787-000-0000); se ignoran guiones y espacios
    if (c.telefono.value.replace(/\D/g, "").length < 10) {
      marcarError(c.telefono, "Escribe un teléfono de 10 dígitos.", "Enter a 10-digit phone number."); ok = false;
    } else marcarError(c.telefono);

    // Correo: opcional, pero si se escribe debe tener formato válido
    if (c.correo.value && !c.correo.checkValidity()) {
      marcarError(c.correo, "El correo no es válido.", "The email address is not valid."); ok = false;
    } else marcarError(c.correo);

    // Fecha: no puede ser en el pasado
    var hoy = new Date().toISOString().slice(0, 10);
    if (!c.fecha.value || c.fecha.value < hoy) {
      marcarError(c.fecha, "Elige una fecha de hoy en adelante.", "Choose today or a later date."); ok = false;
    } else marcarError(c.fecha);

    if (!c.acepto.checked) {
      marcarError(c.acepto, "Debes aceptar los términos para continuar.", "You must accept the terms to continue."); ok = false;
    } else marcarError(c.acepto);

    return ok;
  }

  // La fecha mínima del calendario es hoy
  form.elements.fecha.min = new Date().toISOString().slice(0, 10);

  form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    if (!validar()) return;

    var c = form.elements;
    var texto =
      "Nueva cita web - Fantastic Property\n" +
      "Cliente: " + c.nombre.value.trim() + "\n" +
      "Teléfono: " + c.telefono.value.trim() + "\n" +
      (c.correo.value ? "Correo: " + c.correo.value.trim() + "\n" : "") +
      "Consulta: " + c.tipo.value + "\n" +
      "Prefiere que le contacten por: " + c.medio.value + "\n" +
      "Fecha: " + c.fecha.value + " a las " + c.hora.value + "\n" +
      (c.mensaje.value.trim() ? "Mensaje: " + c.mensaje.value.trim() : "");

    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
  });
})();
