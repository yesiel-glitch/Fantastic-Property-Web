// Código de la página nosotros.html
// (se carga después de datos/negocio.js, datos/propiedades.js y assets/js/app.js)

window.pintarPagina = function () {
  const { tx, esc, negocio } = Sitio;
  document.getElementById("historia").textContent = tx(negocio.sobreNosotros);
  const logo = document.getElementById("logo-grande");
  if (negocio.logo) { logo.src = negocio.logo; logo.alt = negocio.nombre; } else logo.remove();
  document.getElementById("equipo").innerHTML = (negocio.equipo || []).map((m) => {
    const iniciales = m.nombre.split(/\s+/).slice(0, 2).map((w) => w[0]).join("");
    return `<div class="persona">
      <div class="avatar">${m.foto ? `<img src="${esc(m.foto)}" alt="${esc(m.nombre)}">` : esc(iniciales)}</div>
      <h3 style="margin-bottom:.2rem">${esc(m.nombre)}</h3>
      <span>${esc(tx(m.puesto))}</span>
    </div>`;
  }).join("");
};
