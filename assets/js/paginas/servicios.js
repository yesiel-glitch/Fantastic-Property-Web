// Código de la página servicios.html
// (se carga después de datos/negocio.js, datos/propiedades.js y assets/js/app.js)

window.pintarPagina = function () {
  const { t, enlaceWhatsApp } = Sitio;
  const lista = [["🏡", "s1"], ["🔑", "s2"], ["📈", "s3"], ["🏦", "s4"], ["🛠️", "s5"], ["🔧", "s6"]];
  document.getElementById("servicios").innerHTML = lista.map(([icono, k]) => `
    <div class="ventaja" style="display:flex; flex-direction:column">
      <div class="icono">${icono}</div>
      <h3>${t(k + "t")}</h3>
      <p style="flex:1">${t(k)}</p>
      <a class="btn btn-secundario" style="margin-top:1.2rem; align-self:flex-start" target="_blank" rel="noopener"
         href="${enlaceWhatsApp(t("msgGeneral") + " (" + t(k + "t") + ")")}">${t("pedirServicio")}</a>
    </div>`).join("");
};
