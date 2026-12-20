// Módulo Hoja: lectura y escritura en Google Sheets a través del Apps Script.
// Se envía text/plain para evitar la consulta previa CORS que Apps Script no responde.
window.Hoja = (() => {
  const url = () => window.CONFIG.urlAppsScript;

  async function get(accion) {
    const r = await fetch(`${url()}?accion=${encodeURIComponent(accion)}&k=${encodeURIComponent(window.CONFIG.claveAccesoPagina)}`);
    const j = await r.json();
    if (!j.ok) throw new Error(j.error || "Error en Apps Script");
    return j;
  }

  async function post(cuerpo) {
    const r = await fetch(url(), {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...cuerpo, k: window.CONFIG.claveAccesoPagina })
    });
    const j = await r.json();
    if (!j.ok) throw new Error(j.error || "Error en Apps Script");
    return j;
  }

  return {
    listar: async () => (await get("listar")).filas,
    tokenAbly: async () => (await get("tokenAbly")).tokenRequest,
    registrar: (factura) => post({ accion: "registrar", factura }),
    guardarResultado: (id, estado, detalle) => post({ accion: "resultado", id, estado, detalle })
  };
})();
