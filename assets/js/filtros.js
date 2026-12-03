/* ==================================================================
   filtros.js — Filtros del listado de propiedades (propiedades.html)
   ------------------------------------------------------------------
   Cada tarjeta (<article class="tarjeta">) guarda sus datos en
   atributos data-*: data-operacion, data-tipo, data-pueblo, data-precio,
   data-habitaciones, data-reposeida, data-inversion y data-orden.
   Al cambiar un filtro, este archivo esconde las tarjetas que no
   cumplen (atributo hidden), las ordena y actualiza el contador.
   Sin JavaScript, simplemente se ven todas las propiedades.
   ================================================================== */

(function () {
  "use strict";

  var form = document.getElementById("form-filtros");
  if (!form) return;

  var rejilla = document.getElementById("lista");
  var tarjetas = Array.prototype.slice.call(rejilla.querySelectorAll("article.tarjeta"));
  var cuentaEs = document.getElementById("cuenta-es");
  var cuentaEn = document.getElementById("cuenta-en");
  var sinResultados = document.getElementById("sin-resultados");

  // ¿Esta tarjeta cumple todos los filtros elegidos?
  function cumple(t, f) {
    var precio = Number(t.dataset.precio);
    return (!f.operacion || t.dataset.operacion === f.operacion) &&
           (!f.tipo || t.dataset.tipo === f.tipo) &&
           (!f.pueblo || t.dataset.pueblo === f.pueblo) &&
           (!f.min || precio >= Number(f.min)) &&
           (!f.max || precio <= Number(f.max)) &&
           Number(t.dataset.habitaciones) >= Number(f.habitaciones || 0) &&
           (!f.reposeida || t.dataset.reposeida === "si") &&
           (!f.inversion || t.dataset.inversion === "si");
  }

  function aplicar() {
    var datos = new FormData(form);
    var f = {
      operacion: datos.get("operacion"),
      tipo: datos.get("tipo"),
      pueblo: datos.get("pueblo"),
      min: datos.get("min"),
      max: datos.get("max"),
      habitaciones: datos.get("habitaciones"),
      reposeida: datos.get("reposeida"),
      inversion: datos.get("inversion")
    };

    // 1. Mostrar u ocultar cada tarjeta
    var visibles = 0;
    tarjetas.forEach(function (t) {
      t.hidden = !cumple(t, f);
      if (!t.hidden) visibles++;
    });

    // 2. Ordenar según el menú "Ordenar"
    var orden = datos.get("orden");
    tarjetas.slice().sort(function (a, b) {
      if (orden === "asc") return a.dataset.precio - b.dataset.precio;
      if (orden === "desc") return b.dataset.precio - a.dataset.precio;
      return a.dataset.orden - b.dataset.orden;
    }).forEach(function (t) { rejilla.appendChild(t); });

    // 3. Contador en los dos idiomas y mensaje si no hay resultados
    cuentaEs.textContent = visibles === 1 ? "1 propiedad encontrada" : visibles + " propiedades encontradas";
    cuentaEn.textContent = visibles === 1 ? "1 property found" : visibles + " properties found";
    sinResultados.hidden = visibles > 0;
  }

  // Si se llega desde el buscador de la portada (?operacion=renta&...), rellena el formulario
  var parametros = new URLSearchParams(location.search);
  ["operacion", "tipo", "pueblo"].forEach(function (nombre) {
    var valor = parametros.get(nombre);
    if (!valor) return;
    var campo = form.elements[nombre];
    if (campo instanceof RadioNodeList) {
      campo.forEach(function (r) { r.checked = r.value === valor; });
    } else if (campo) {
      campo.value = valor;
    }
  });

  form.addEventListener("input", aplicar);
  form.addEventListener("change", aplicar);
  // "Limpiar filtros": el botón reset vacía el formulario; luego volvemos a filtrar
  form.addEventListener("reset", function () { setTimeout(aplicar, 0); });

  aplicar();
})();
