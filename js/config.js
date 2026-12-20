// Configuración pública de la página. Aquí NO van claves.
// La clave de Ably de la app vive en las propiedades del Apps Script (ABLY_KEY_APP)
// y la página solo recibe un token temporal.
window.CONFIG = {
  // URL de la web app del Apps Script (Implementar > Nueva implementación > Aplicación web).
  urlAppsScript: "PEGA_AQUI_LA_URL_DE_LA_WEB_APP",
  canal: "sql-consultas"
};
