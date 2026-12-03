// Código de la página propiedad.html
// (se carga después de datos/negocio.js, datos/propiedades.js y assets/js/app.js)

const id = new URLSearchParams(location.search).get("id");
let fotoActual = 0;

function mostrarFoto(i) {
  const p = Sitio.propiedades.find((x) => x.id === id);
  const n = p.fotos.length;
  fotoActual = (i + n) % n;
  const principal = document.getElementById("foto-principal");
  principal.src = p.fotos[fotoActual];
  document.getElementById("contador").textContent = `${fotoActual + 1} / ${n}`;
  document.querySelectorAll(".miniaturas button").forEach((b, k) => b.classList.toggle("activo", k === fotoActual));
}

window.pintarPagina = function () {
  const { t, tx, esc, precio, precioTexto, numero, img, tarjeta, tel, enlaceWhatsApp, ICONO_WA, propiedades, negocio } = Sitio;
  const cont = document.getElementById("contenido");
  const p = propiedades.find((x) => x.id === id);
  if (!p) {
    cont.innerHTML = `<div class="vacio"><h2>${t("noEncontrada")}</h2><a class="btn btn-primario" href="propiedades.html">${t("volver")}</a></div>`;
    return;
  }
  document.title = `${tx(p.titulo)} | ${negocio.nombre}`;
  const fotos = p.fotos && p.fotos.length ? p.fotos : [""];
  p.fotos = fotos;

  const datos = [
    [t("unidadesL"), p.unidades],
    [t("habitacionesL"), p.habitaciones],
    [t("banosL"), p.banos],
    [t("estacionamientos"), p.estacionamientos],
    [t("areaL"), p.area ? `${numero(p.area)} ${negocio.unidadArea}` : 0],
    [t("terrenoL"), Sitio.terrenoTexto(p)],
    [t("hoaL"), p.hoa ? `$${numero(p.hoa)}${t("mes")}` : 0],
    [t("rentaEst"), p.rentaEstimada ? `$${numero(p.rentaEstimada)}${t("mes")}` : 0],
  ].filter(([, v]) => v);

  const mensaje = t("msgPropiedad", { titulo: tx(p.titulo), precio: precioTexto(p) }) + "\n" + location.href;
  const caracteristicas = tx(p.caracteristicas) || [];
  const incluye = tx(p.incluye) || [];
  const requisitos = tx(p.requisitos) || [];
  const nota = tx(p.nota);
  // Bloque de lista con título (se omite si la lista está vacía)
  const bloque = (titulo, lista, clase = "lista-check") => (lista.length
    ? `<h2 style="font-size:1.3rem; margin-top:1.5rem">${titulo}</h2><ul class="${clase}">${lista.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`
    : "");
  const similares = propiedades.filter((x) => x.id !== p.id && (x.operacion === p.operacion || x.tipo === p.tipo)).slice(0, 3);
  const mapa = encodeURIComponent(`${p.sector ? p.sector + ", " : ""}${p.pueblo}, Puerto Rico`);
  const etiquetas = [t(p.operacion), t(p.tipo), p.reposeida ? t("reposeida") : "", p.inversion ? t("inversion") : ""].filter(Boolean).join(" · ");

  cont.innerHTML = `
    <nav class="migas"><a href="index.html">${t("inicio")}</a> / <a href="propiedades.html">${t("propiedades")}</a> / ${esc(tx(p.titulo))}</nav>
    <div class="galeria">
      <div class="galeria-principal">
        ${img(fotos[0], tx(p.titulo), 'id="foto-principal"')}
        ${fotos.length > 1 ? `
          <button class="galeria-flecha izq" aria-label="Anterior" data-paso="-1">‹</button>
          <button class="galeria-flecha der" aria-label="Siguiente" data-paso="1">›</button>` : ""}
        <span class="galeria-contador" id="contador">1 / ${fotos.length}</span>
      </div>
      ${fotos.length > 1 ? `<div class="miniaturas">${fotos.map((f, i) => `<button data-foto="${i}" class="${i === 0 ? "activo" : ""}" aria-label="Foto ${i + 1}">${img(f, "")}</button>`).join("")}</div>` : ""}
    </div>

    ${p.avisoFotos ? `<p class="aviso-nota" style="margin-top:1rem">${esc(tx(p.avisoFotos))}</p>` : ""}

    <div class="ficha">
      <div>
        ${p.aviso ? `<div class="aviso-ficha">⚠️ ${esc(tx(p.aviso))}</div>` : ""}
        <span class="etiqueta-sup">${esc(etiquetas)}</span>
        <h1 style="font-size:clamp(1.6rem,3vw,2.3rem)">${esc(tx(p.titulo))}</h1>
        <div class="zona">📍 ${p.sector ? esc(p.sector) + ", " : ""}${esc(p.pueblo)}, Puerto Rico</div>
        <div class="ficha-datos">${datos.map(([k, v]) => `<div><small>${k}</small><strong>${esc(v)}</strong></div>`).join("")}</div>
        <h2 style="font-size:1.3rem">${t("descripcion")}</h2>
        <p>${esc(tx(p.descripcion))}</p>
        ${(p.unidadesDetalle || []).map((u) => bloque(esc(tx(u.titulo)), tx(u.lista) || [])).join("")}
        ${bloque(t("caracteristicas"), caracteristicas)}
        ${bloque(t("amenidades"), tx(p.amenidades) || [])}
        ${bloque(t("incluye"), incluye)}
        ${bloque(t("requisitos"), requisitos, "lista-check lista-requisitos")}
        ${nota ? `<p class="aviso-nota">${esc(nota)}</p>` : ""}
        <h2 style="font-size:1.3rem; margin-top:1.5rem">${t("ubicacion")}</h2>
        <iframe class="mapa" loading="lazy" title="${t("ubicacion")}" src="https://maps.google.com/maps?q=${mapa}&z=12&output=embed"></iframe>
      </div>
      <aside class="ficha-lateral">
        <div class="precio" style="font-size:1.8rem">${precio(p)}</div>
        ${nota ? `<p class="nota" style="margin:0">${esc(nota)}</p>` : ""}
        <p class="nota">${t("agendarTexto")}</p>
        <a class="btn btn-whatsapp btn-bloque" target="_blank" rel="noopener" href="${enlaceWhatsApp(mensaje)}">${ICONO_WA.replace("<svg", '<svg style="width:20px;height:20px;fill:#fff"')} ${t("meInteresa")}</a>
        <a class="btn btn-primario btn-bloque" href="contacto.html?propiedad=${encodeURIComponent(p.id)}">${t("agendarVisita")}</a>
        <a class="btn btn-secundario btn-bloque" href="${tel(negocio.telefonoOficina)}">📞 ${t("llamar")} · ${esc(negocio.telefonoOficina)}</a>
        <p class="nota" style="text-align:center">${esc(negocio.corredora)} · ${esc(negocio.licencia)}</p>
      </aside>
    </div>

    ${similares.length ? `<section style="margin-top:4rem"><h2>${t("similares")}</h2><div class="rejilla">${similares.map(tarjeta).join("")}</div></section>` : ""}
  `;
  fotoActual = 0;
};

// Clics de la galería: flechas (data-paso) y miniaturas (data-foto).
// Se escucha en el contenedor porque los botones se vuelven a crear al cambiar de idioma.
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("contenido").addEventListener("click", (e) => {
    const boton = e.target.closest("[data-paso], [data-foto]");
    if (!boton) return;
    if (boton.dataset.paso) mostrarFoto(fotoActual + Number(boton.dataset.paso));
    else mostrarFoto(Number(boton.dataset.foto));
  });
});
