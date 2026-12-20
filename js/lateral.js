// Módulo Lateral: barra a la derecha con el resultado del match en Kplus.
window.Lateral = (() => {
  const el = document.getElementById("lateral");
  const cuerpo = document.getElementById("lateral-cuerpo");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;" }[c]));
  const ETIQUETAS = { DOCUMENTO: "Documento", FECHA: "Fecha", PERSONA: "Cliente", RUC: "RUC", DOC_RELACI: "Doc. relacionado" };

  function fila(k, v) { return `<dt>${esc(ETIQUETAS[k] || k)}</dt><dd>${esc(v)}</dd>`; }

  function mostrar(factura, r) {
    let html;
    if (r.estado === "OK") {
      const d = r.datos || {};
      html = `<div class="aviso aviso-ok">Match correcto: documento en Kplus</div>
        <dl class="datos">${fila("Factura ingresada", factura)}${Object.keys(d).map((k) => fila(k, d[k])).join("")}</dl>`;
    } else if (r.estado === "No encontrada") {
      html = `<div class="aviso aviso-no">Documento no encontrado en Kplus</div>
        <dl class="datos">${fila("Factura ingresada", factura)}${fila("Buscado como", r.buscado || "")}</dl>`;
    } else {
      html = `<div class="aviso aviso-no">${esc(r.estado || "Error")}</div>
        <dl class="datos">${fila("Factura ingresada", factura)}${fila("Detalle", r.error || "")}</dl>`;
    }
    cuerpo.innerHTML = html;
    el.classList.add("abierta");
    el.setAttribute("aria-hidden", "false");
  }

  function cerrar() { el.classList.remove("abierta"); el.setAttribute("aria-hidden", "true"); }
  document.getElementById("btn-cerrar-lateral").addEventListener("click", cerrar);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrar(); });

  return { mostrar, cerrar };
})();
