# Match de facturas con SQL (prueba)

Página sin login: **Registrar** abre un pop up para ingresar la factura, la tabla la muestra con su fecha de registro, y **Match** la envía al canal de Ably `sql-consultas`. La PC con acceso a Kplus (SQL) responde y la barra lateral derecha muestra el resultado: "Match correcto: documento en Kplus" o "Documento no encontrado en Kplus".

## Archivos
| Archivo | Qué hace |
|---|---|
| `index.html` | Botón Registrar, pop up, tabla y barra lateral |
| `css/estilos.css` | Estilo |
| `js/config.js` | URL del Apps Script y canal (sin claves) |
| `js/hoja.js` | Lee y escribe la hoja a través del Apps Script |
| `js/canal.js` | Ably: publica `consulta`, espera `respuesta` |
| `js/lateral.js` | Barra lateral con el resultado |
| `js/app.js` | Tabla, pop up y botón Match |

## Claves
Ninguna clave va en este repo. La página pide al Apps Script un token temporal de Ably; la clave de la app vive en las propiedades del script. El Apps Script y el script de la PC se mantienen fuera del repo.

## Configurar
Pega la URL de la aplicación web del Apps Script en `js/config.js` (`urlAppsScript`).

## Mensajes
- `consulta`: `{ "factura": "F011-3456", "pedido": "<id fila>" }`
- `respuesta`: `{ "pedido", "factura", "estado": "OK" | "No encontrada" | "Error", "buscado", "datos"? , "error"? }`
