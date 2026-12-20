// Configuración pública de la página. Aquí NO van claves.
// La clave de Ably de la app vive en las propiedades del Apps Script (ABLY_KEY_APP)
// y la página solo recibe un token temporal.
window.CONFIG = {
  // URL de la web app del Apps Script (Implementar > Nueva implementación > Aplicación web).
  urlAppsScript: "https://script.google.com/macros/s/AKfycbwFbAR6kZZ4N_oqAcMl4NPD8zsgcwHrLQRLvvUzq1C7QWxsZ0-OFU67Bt0xE9Uzg8MN/exec",
  // Clave simple de la página. Debe ser igual a PAGINA_KEY en Propiedades del Apps Script.
  // Nota: al estar en un repo público, cualquiera la ve. Solo frena el acceso casual.
  claveAccesoPagina: "bX11X8KSJq0t4RRXdFKvZMGxA8HVGpv1",
  canal: "sql-consultas"
};
