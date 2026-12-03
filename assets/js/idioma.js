/* ==================================================================
   idioma.js — Botones ES / EN
   ------------------------------------------------------------------
   Todos los textos de la página están escritos dos veces en el HTML:
   uno con lang="es" y otro con lang="en". El CSS esconde el que no toca
   según el atributo lang de <html>. Este archivo solo:
     1. cambia el atributo lang de <html> al pulsar ES o EN;
     2. recuerda la elección (localStorage) para las demás páginas;
     3. traduce lo que el HTML no puede tener dos veces: las opciones
        de los <select> y los placeholder (usan data-en).
   ================================================================== */

(function () {
  "use strict";

  var raiz = document.documentElement;          // la etiqueta <html>
  var botones = document.querySelectorAll("[data-idioma]");

  // Cambia el texto de los elementos que tienen data-en (opciones y placeholders)
  function traducirExtras(idioma) {
    document.querySelectorAll("[data-en]").forEach(function (el) {
      if (!el.dataset.es) el.dataset.es = el.textContent;          // guarda el español
      el.textContent = idioma === "en" ? el.dataset.en : el.dataset.es;
    });
    document.querySelectorAll("[data-en-placeholder]").forEach(function (el) {
      if (!el.dataset.esPlaceholder) el.dataset.esPlaceholder = el.placeholder;
      el.placeholder = idioma === "en" ? el.dataset.enPlaceholder : el.dataset.esPlaceholder;
    });
  }

  function aplicarIdioma(idioma) {
    raiz.lang = idioma;
    botones.forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.idioma === idioma ? "true" : "false");
    });
    traducirExtras(idioma);
    localStorage.setItem("idioma", idioma);
  }

  botones.forEach(function (b) {
    b.addEventListener("click", function () { aplicarIdioma(b.dataset.idioma); });
  });

  // Al cargar la página, usa el idioma guardado (español si no hay ninguno)
  aplicarIdioma(localStorage.getItem("idioma") || "es");
})();
