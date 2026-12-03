/* ==================================================================
   galeria.js — Galería de fotos de cada propiedad (carrusel)
   ------------------------------------------------------------------
   En el HTML hay una foto grande y una lista de miniaturas; cada
   miniatura es un enlace a su foto. Sin JavaScript, el enlace abre la
   foto. Con JavaScript, la foto se cambia dentro de la página, sin
   recargar, y aparecen las flechas ‹ › para pasar de una a otra.
   ================================================================== */

(function () {
  "use strict";

  var principal = document.getElementById("foto-principal");
  if (!principal) return;

  var enlaces = Array.prototype.slice.call(document.querySelectorAll(".miniaturas a"));
  var contador = document.getElementById("contador-fotos");
  var actual = 0;

  function mostrar(indice) {
    actual = (indice + enlaces.length) % enlaces.length;   // da la vuelta al llegar al final
    var enlace = enlaces[actual];
    var miniatura = enlace.querySelector("img");
    principal.src = enlace.href;
    principal.alt = miniatura.alt;
    principal.title = miniatura.title;
    enlaces.forEach(function (a, i) { a.setAttribute("aria-current", i === actual ? "true" : "false"); });
    if (contador) contador.textContent = (actual + 1) + " / " + enlaces.length;
  }

  enlaces.forEach(function (a, i) {
    a.addEventListener("click", function (evento) {
      evento.preventDefault();          // no abrir la foto en otra página
      mostrar(i);
    });
  });

  // Las flechas vienen ocultas en el HTML; solo se muestran si hay JavaScript y más de una foto
  document.querySelectorAll(".galeria-flecha").forEach(function (flecha) {
    if (enlaces.length < 2) return;
    flecha.hidden = false;
    flecha.addEventListener("click", function () {
      mostrar(actual + Number(flecha.dataset.paso));
    });
  });
})();
