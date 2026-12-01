// Código de la página contacto.html
// (se carga después de datos/negocio.js, datos/propiedades.js y assets/js/app.js)

// Si vienes desde una propiedad ("Agendar visita"), el mensaje la menciona
const idProp = new URLSearchParams(location.search).get("propiedad");

window.pintarPagina = function () {
  const { t, tx, esc, tel, negocio, propiedades } = Sitio;
  const fila = (icono, titulo, valor) => `<div><span class="icono">${icono}</span><div><small>${titulo}</small>${valor}</div></div>`;
  document.getElementById("info").innerHTML = [
    fila("🏢", t("oficina"), `<a href="${tel(negocio.telefonoOficina)}"><strong>${esc(negocio.telefonoOficina)}</strong></a>`),
    fila("📱", t("celular"), `<a href="${tel(negocio.telefonoCelular)}"><strong>${esc(negocio.telefonoCelular)}</strong></a>`),
    negocio.email ? fila("✉️", t("correo"), `<a href="mailto:${esc(negocio.email)}"><strong>${esc(negocio.email)}</strong></a>`) : "",
    fila("📍", t("direccion"), `<strong>${esc(negocio.direccion)}</strong>`),
    fila("🕘", t("horario"), `<strong>${esc(tx(negocio.horario))}</strong>`),
    fila("🏅", t("corredoraResp"), `<strong>${esc(negocio.corredora)} · ${esc(negocio.licencia)}</strong>`),
  ].join("");

  const sel = document.getElementById("c-tipo");
  const antes = sel.value;
  sel.innerHTML = ["c1", "c2", "c3", "c4", "c5"].map((k) => `<option value="${k}">${t(k)}</option>`).join("");
  if (antes) sel.value = antes;

  const msj = document.getElementById("c-mensaje");
  const p = idProp && propiedades.find((x) => x.id === idProp);
  if (p && !msj.dataset.tocado) msj.value = tx(p.titulo) + " — " + location.origin + location.pathname.replace("contacto.html", "propiedad.html?id=" + p.id);
};

document.addEventListener("DOMContentLoaded", () => {
  const fecha = document.getElementById("c-fecha");
  fecha.min = new Date().toISOString().slice(0, 10);
  document.getElementById("c-mensaje").addEventListener("input", (e) => (e.target.dataset.tocado = "1"));
  document.getElementById("form-cita").addEventListener("submit", (e) => {
    e.preventDefault();
    const { t, enlaceWhatsApp } = Sitio;
    const v = (id) => document.getElementById(id).value.trim();
    const texto = t("msgCita", {
      nombre: v("c-nombre"), tel: v("c-tel"), tipo: t(v("c-tipo")),
      fecha: v("c-fecha"), hora: v("c-hora"), mensaje: v("c-mensaje"),
    }).trim();
    window.open(enlaceWhatsApp(texto), "_blank", "noopener");
  });
});
