// Módulo App: tabla, pop up de registro y botón Match.
(() => {
  const $ = (id) => document.getElementById(id);
  const filasEl = $("filas");
  const popup = $("popup-registrar");
  let filas = [];

  const fmtFecha = (iso) => iso ? new Date(iso).toLocaleString("es-PE", { dateStyle: "short", timeStyle: "short" }) : "";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;" }[c]));

  function claseResultado(estado) {
    if (estado === "OK") return "res-ok";
    if (!estado || estado === "Consultando…") return "res-espera";
    return "res-no";
  }

  function pintar() {
    if (!filas.length) { filasEl.innerHTML = '<tr><td colspan="4" class="vacio">Sin facturas registradas</td></tr>'; return; }
    filasEl.innerHTML = filas.map((f) => `
      <tr>
        <td>${esc(f.factura)}</td>
        <td>${esc(fmtFecha(f.fechaRegistro))}</td>
        <td class="${claseResultado(f.estado)}" title="${esc(f.detalle)}">${esc(f.estado || "—")}</td>
        <td><button class="btn" data-id="${esc(f.id)}" ${f.estado === "Consultando…" ? "disabled" : ""}>Match</button></td>
      </tr>`).join("");
  }

  async function cargar() {
    try { filas = await window.Hoja.listar(); pintar(); }
    catch (e) { filasEl.innerHTML = `<tr><td colspan="4" class="vacio">No se pudo leer la hoja: ${esc(e.message)}</td></tr>`; }
  }

  async function hacerMatch(id) {
    const fila = filas.find((f) => f.id === id);
    if (!fila) return;
    fila.estado = "Consultando…"; fila.detalle = ""; pintar();
    const r = await window.Canal.consultar(fila.factura, id);
    fila.estado = r.estado === "OK" ? "OK" : (r.estado === "No encontrada" ? "No encontrada" : r.estado);
    fila.detalle = r.error || (r.datos ? JSON.stringify(r.datos) : "");
    pintar();
    window.Lateral.mostrar(fila.factura, r);
    window.Hoja.guardarResultado(id, fila.estado, fila.detalle).catch((e) => console.warn("No se guardó el resultado", e));
  }

  $("btn-registrar").addEventListener("click", () => { $("campo-factura").value = ""; popup.showModal(); });
  $("btn-cancelar").addEventListener("click", () => popup.close());
  $("form-registrar").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const factura = $("campo-factura").value.trim();
    if (!factura) return;
    const boton = ev.submitter; boton.disabled = true;
    try { await window.Hoja.registrar(factura); popup.close(); await cargar(); }
    catch (e) { alert("No se pudo registrar: " + e.message); }
    finally { boton.disabled = false; }
  });
  filasEl.addEventListener("click", (ev) => {
    const b = ev.target.closest("button[data-id]");
    if (b) hacerMatch(b.dataset.id);
  });

  window.Canal.conectar((estado) => {
    const textos = { connected: "Conectado", connecting: "Conectando…", disconnected: "Sin conexión", failed: "Error de conexión", suspended: "Sin conexión" };
    $("estado-conexion").textContent = textos[estado] || estado;
  });
  cargar();
})();
