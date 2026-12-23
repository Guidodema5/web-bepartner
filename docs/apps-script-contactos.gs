// Apps Script del Google Sheet "Contactos web Bepartner".
// Se pega en Extensiones > Apps Script y se publica como app web
// (Ejecutar como: yo · Quién tiene acceso: cualquier usuario).
// La dirección que da al publicar va en la variable SHEET_WEBHOOK_URL de Vercel.
// Desde el 22/12/2026 (preguntas del closer): columnas nuevas al final, en este orden. Antes de pegar esta versión,
// sumá en la fila 1 de la planilla, después de "texto_aceptado", estos títulos: pagina, objetivo, facturacion_mes,
// agencia_antes, facturacion_meta, impedimento, urgencia, capital, decisor, decisor_quien, puntualidad.
// Mientras tanto, todas las respuestas nuevas llegan juntas en la columna "desafio".
const COLUMNAS = ['fecha', 'nombre', 'email', 'telefono', 'url_tienda', 'facturacion', 'invierte_ads', 'desafio', 'calificado', 'acepto_privacidad', 'texto_aceptado',
  'pagina', 'objetivo', 'facturacion_mes', 'agencia_antes', 'facturacion_meta', 'impedimento', 'urgencia', 'capital', 'decisor', 'decisor_quien', 'puntualidad']

function doPost(e) {
  const datos = JSON.parse(e.postData.contents)
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
  hoja.appendRow(COLUMNAS.map((c) => datos[c] || ''))
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON)
}
