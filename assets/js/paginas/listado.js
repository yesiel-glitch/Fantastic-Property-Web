// Código de la página propiedades.html
// (se carga después de datos/negocio.js, datos/propiedades.js y assets/js/app.js)

// Estado de los filtros (se toma de la dirección si vienes del buscador de inicio)
const url = new URLSearchParams(location.search);
const F = { op: url.get("op") || "", tipo: url.get("tipo") || "", pueblo: url.get("pueblo") || "", min: "", max: "", hab: "0", repo: false, inv: false, orden: "destacadas" };

function filtrar() {
  const { propiedades } = Sitio;
  let r = propiedades.filter((p) =>
    (!F.op || p.operacion === F.op) &&
    (!F.tipo || p.tipo === F.tipo) &&
    (!F.pueblo || p.pueblo === F.pueblo) &&
    (!F.min || p.precio >= +F.min) &&
    (!F.max || p.precio <= +F.max) &&
    ((p.habitaciones || 0) >= +F.hab) &&
    (!F.repo || p.reposeida) &&
    (!F.inv || p.inversion)
  );
  if (F.orden === "asc") r.sort((a, b) => a.precio - b.precio);
  else if (F.orden === "desc") r.sort((a, b) => b.precio - a.precio);
  else r.sort((a, b) => (b.destacada ? 1 : 0) - (a.destacada ? 1 : 0));
  return r;
}

function pintarLista() {
  const { t, tarjeta } = Sitio;
  const r = filtrar();
  document.getElementById("cuenta").textContent = r.length === 1 ? t("resultado1") : t("resultados").replace("{n}", r.length);
  document.getElementById("lista").innerHTML = r.length ? r.map(tarjeta).join("") : `<div class="vacio" style="grid-column:1/-1">${t("sinResultados")}</div>`;
}

window.pintarPagina = function () {
  const { t, propiedades, negocio, esc } = Sitio;
  const opciones = (id, lista, valor) => {
    const el = document.getElementById(id);
    el.innerHTML = lista.map(([v, txt]) => `<option value="${esc(v)}">${esc(txt)}</option>`).join("");
    el.value = valor;
  };
  // Operación (botones)
  const seg = document.getElementById("f-op");
  seg.innerHTML = [["", t("todas")], ["venta", t("venta")], ["renta", t("renta")]]
    .map(([v, txt]) => `<button type="button" data-v="${v}" class="${F.op === v ? "activo" : ""}">${txt}</button>`).join("");
  seg.querySelectorAll("button").forEach((b) => (b.onclick = () => { F.op = b.dataset.v; pintarPagina(); }));

  opciones("f-tipo", [["", t("cualquiera")], ...[...new Set(propiedades.map((p) => p.tipo))].map((x) => [x, t(x)])], F.tipo);
  opciones("f-pueblo", [["", t("cualquiera")], ...[...new Set(propiedades.map((p) => p.pueblo))].sort().map((x) => [x, x])], F.pueblo);
  opciones("f-orden", [["destacadas", t("recientes")], ["asc", t("precioAsc")], ["desc", t("precioDesc")]], F.orden);
  document.querySelector("#f-hab option[value='0']").textContent = t("cualquiera");

  document.getElementById("aviso-repo").innerHTML = negocio.enlaceReposeidas
    ? `<span>${t("reposeidasTexto")}</span><a class="btn btn-dorado" href="${esc(negocio.enlaceReposeidas)}" target="_blank" rel="noopener">${t("verReposeidas")}</a>`
    : "";
  if (!negocio.enlaceReposeidas) document.getElementById("aviso-repo").style.display = "none";
  pintarLista();
};

// Conectar los filtros una sola vez
document.addEventListener("DOMContentLoaded", () => {
  const conectar = (id, clave, prop = "value", evento = "input") =>
    document.getElementById(id).addEventListener(evento, (e) => { F[clave] = e.target[prop]; pintarLista(); });
  conectar("f-tipo", "tipo", "value", "change");
  conectar("f-pueblo", "pueblo", "value", "change");
  conectar("f-min", "min");
  conectar("f-max", "max");
  conectar("f-hab", "hab", "value", "change");
  conectar("f-repo", "repo", "checked", "change");
  conectar("f-inv", "inv", "checked", "change");
  conectar("f-orden", "orden", "value", "change");
  document.getElementById("f-limpiar").onclick = () => {
    Object.assign(F, { op: "", tipo: "", pueblo: "", min: "", max: "", hab: "0", repo: false, inv: false });
    ["f-min", "f-max"].forEach((id) => (document.getElementById(id).value = ""));
    document.getElementById("f-hab").value = "0";
    document.getElementById("f-repo").checked = false;
    document.getElementById("f-inv").checked = false;
    history.replaceState(null, "", "propiedades.html");
    pintarPagina();
  };
});
