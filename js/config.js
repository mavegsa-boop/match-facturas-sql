// Configuración pública de la página. Aquí NO van claves.
// La clave de Ably de la app vive en las propiedades del Apps Script (ABLY_KEY_APP)
// y la página solo recibe un token temporal.
window.CONFIG = {
  // URL de la web app del Apps Script (Implementar > Nueva implementación > Aplicación web).
  urlAppsScript: "https://script.google.com/macros/s/AKfycbwFbAR6kZZ4N_oqAcMl4NPD8zsgcwHrLQRLvvUzq1C7QWxsZ0-OFU67Bt0xE9Uzg8MN/exec",
  canal: "sql-consultas"
};
