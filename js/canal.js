// Módulo Canal: conexión con Ably. La página pide un token al Apps Script,
// publica "consulta" y escucha "respuesta" en el canal sql-consultas.
window.Canal = (() => {
  let canal = null;
  const esperando = new Map(); // pedido -> callback

  function conectar(alCambiarEstado) {
    const cliente = new Ably.Realtime({
      authCallback: async (_params, listo) => {
        try { listo(null, await window.Hoja.tokenAbly()); }
        catch (e) { listo(e.message, null); }
      }
    });
    cliente.connection.on((c) => alCambiarEstado(c.current));
    canal = cliente.channels.get(window.CONFIG.canal);
    canal.subscribe("respuesta", (msg) => {
      const d = msg.data || {};
      const cb = esperando.get(d.pedido);
      if (cb) { esperando.delete(d.pedido); cb(d); }
    });
  }

  // Envía la factura y resuelve cuando llega la respuesta (o vence el plazo).
  function consultar(factura, pedido, plazoMs = 30000) {
    return new Promise((resolver) => {
      const t = setTimeout(() => {
        esperando.delete(pedido);
        resolver({ pedido, estado: "Sin respuesta", error: "La PC no respondió" });
      }, plazoMs);
      esperando.set(pedido, (d) => { clearTimeout(t); resolver(d); });
      canal.publish("consulta", { factura, pedido }).catch((e) => {
        clearTimeout(t); esperando.delete(pedido);
        resolver({ pedido, estado: "Error", error: e.message });
      });
    });
  }

  return { conectar, consultar };
})();
