// Código de la página index.html
// (se carga después de datos/negocio.js, datos/propiedades.js y assets/js/app.js)

window.pintarPagina = function () {
  const { t, tarjeta, propiedades, negocio, enlaceWhatsApp, esc } = Sitio;
  if (negocio.fondo) document.getElementById("hero").style.backgroundImage = `url('${negocio.fondo}')`;

  const opciones = (sel, lista) => {
    const el = document.getElementById(sel);
    el.innerHTML = `<option value="">${t("cualquiera")}</option>` + lista.map(([v, txt]) => `<option value="${esc(v)}">${esc(txt)}</option>`).join("");
  };
  opciones("b-op", [["venta", t("venta")], ["renta", t("renta")]]);
  const tipos = [...new Set(propiedades.map((p) => p.tipo))];
  opciones("b-tipo", tipos.map((x) => [x, t(x)]));
  const pueblos = [...new Set(propiedades.map((p) => p.pueblo))].sort();
  opciones("b-pueblo", pueblos.map((x) => [x, x]));

  let dest = propiedades.filter((p) => p.destacada);
  if (!dest.length) dest = propiedades.slice(0, 3);
  document.getElementById("destacadas").innerHTML = dest.map(tarjeta).join("");
  document.getElementById("franja-wa").href = enlaceWhatsApp(t("msgGeneral"));
};
