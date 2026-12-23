// Apps Script del Google Sheet "Contactos web Bepartner".
// Se pega en Extensiones > Apps Script y se publica como app web
// (Ejecutar como: yo · Quién tiene acceso: cualquier usuario).
// La dirección que da al publicar va en la variable SHEET_WEBHOOK_URL de Vercel.
// Columnas, en este orden (son los títulos de la fila 1). Antes de pegar esta versión, sumá al final las que falten:
//   pagina a puntualidad: las preguntas del closer (22/12/2026). También llegan todas juntas en "desafio".
//   acepto_contacto / texto_contacto: lo que la persona eligió en la casilla y el texto exacto que tildó.
//   id_envio: número único del envío.   crm: cómo quedó en el CRM (ok, apartado, pendiente, fallo; vacío = sin conectar).
//   envio_crm: el envío guardado mientras está "pendiente". Se vacía solo cuando entra al CRM. No tocarlo.
const COLUMNAS = ['fecha', 'nombre', 'email', 'telefono', 'url_tienda', 'facturacion', 'invierte_ads', 'desafio', 'calificado', 'acepto_privacidad', 'texto_aceptado',
  'pagina', 'objetivo', 'facturacion_mes', 'agencia_antes', 'facturacion_meta', 'impedimento', 'urgencia', 'capital', 'decisor', 'decisor_quien', 'puntualidad',
  'acepto_contacto', 'texto_contacto', 'id_envio', 'crm', 'envio_crm']

function doPost(e) {
  const datos = JSON.parse(e.postData.contents)
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
  hoja.appendRow(COLUMNAS.map((c) => datos[c] || ''))
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON)
}

// Reintento de lo que quedó "pendiente" porque el CRM no respondió. Se programa una sola vez:
// Activadores > Agregar activador > función "reintentarPendientes" · según tiempo · cada 10 minutos.
// Necesita dos datos en Configuración del proyecto > Propiedades de la secuencia de comandos:
//   REINTENTO_URL      https://www.bepartner.lat/api/contacto/reintentar
//   REINTENTO_SECRETO  el mismo valor que la variable REINTENTO_SECRETO de Vercel
// Mandar dos veces el mismo envío no duplica el contacto: el CRM reconoce su número.
// La primera vez que corre, Google pide permiso para mandar mails en tu nombre: es para el aviso de pendientes.
const MAXIMO_POR_VUELTA = 20
// Si un envío lleva más de 2 horas pendiente, llega un mail: uno por día como máximo. Va a la cuenta dueña de la
// planilla, o a la dirección que diga la propiedad AVISO_MAIL (opcional). El mail no lleva datos de nadie.
const HORAS_PARA_AVISAR = 2
const HORAS_ENTRE_AVISOS = 24

function reintentarPendientes() {
  const propiedades = PropertiesService.getScriptProperties()
  const url = propiedades.getProperty('REINTENTO_URL')
  const secreto = propiedades.getProperty('REINTENTO_SECRETO')
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
  const ultima = hoja.getLastRow()
  if (ultima < 2) return 0
  const colCrm = COLUMNAS.indexOf('crm') + 1
  const colEnvio = COLUMNAS.indexOf('envio_crm') + 1
  const filas = hoja.getRange(2, colCrm, ultima - 1, 2).getValues()

  let hechos = 0
  const siguenPendientes = []
  for (let i = 0; i < filas.length; i++) {
    const estado = String(filas[i][0]).trim()
    const envio = String(filas[i][1])
    if (estado !== 'pendiente') continue
    // Sin configurar, sin envío guardado o pasado el máximo de esta vuelta: no se manda, pero sigue pendiente y cuenta para el aviso.
    if (!url || !secreto || !envio || hechos >= MAXIMO_POR_VUELTA) {
      siguenPendientes.push(envio)
      continue
    }
    hechos++
    let nuevo = 'pendiente'
    try {
      const r = UrlFetchApp.fetch(url, {
        method: 'post',
        contentType: 'application/json',
        headers: { 'x-reintento-secreto': secreto },
        payload: JSON.stringify({ envio: envio }),
        muteHttpExceptions: true,
      })
      const leido = JSON.parse(r.getContentText())
      if (['ok', 'apartado', 'limite', 'fallo'].indexOf(leido.estado) >= 0) nuevo = leido.estado
    } catch (e) {
      // La web o el CRM no respondieron: sigue pendiente y se prueba en la próxima vuelta.
    }
    if (nuevo === 'pendiente') {
      siguenPendientes.push(envio)
      continue
    }
    // "limite" quedó guardado aparte en el CRM: para la planilla es lo mismo que "apartado".
    hoja.getRange(i + 2, colCrm).setValue(nuevo === 'limite' ? 'apartado' : nuevo)
    // El envío se conserva solo si falló del todo, para poder mirarlo.
    if (nuevo !== 'fallo') hoja.getRange(i + 2, colEnvio).setValue('')
  }
  avisarPendientesViejos(siguenPendientes, propiedades)
  return hechos
}

// Cuántas horas lleva esperando un envío. La hora sale del propio envío guardado; si no se puede leer, cuenta como viejo.
function horasPendiente(envio, ahora) {
  try {
    const enviado = new Date(JSON.parse(envio).enviado_en).getTime()
    return isNaN(enviado) ? Infinity : (ahora - enviado) / 3600000
  } catch (e) {
    return Infinity
  }
}

function avisarPendientesViejos(pendientes, propiedades) {
  const ahora = new Date().getTime()
  const horas = pendientes.map((envio) => horasPendiente(envio, ahora))
  const viejos = horas.filter((h) => h > HORAS_PARA_AVISAR)
  if (!viejos.length) return false
  const ultimo = Number(propiedades.getProperty('AVISO_PENDIENTES_EN') || 0)
  if (ahora - ultimo < HORAS_ENTRE_AVISOS * 3600000) return false

  const conHora = viejos.filter((h) => h !== Infinity)
  const masViejo = conHora.length ? Math.floor(Math.max.apply(null, conHora)) : null
  const para = propiedades.getProperty('AVISO_MAIL') || Session.getEffectiveUser().getEmail()
  MailApp.sendEmail(
    para,
    'Bepartner: ' + viejos.length + (viejos.length === 1 ? ' contacto de la web no entró al CRM' : ' contactos de la web no entraron al CRM'),
    'Hay ' + viejos.length + (viejos.length === 1 ? ' envío' : ' envíos') + ' del formulario de la web que llevan más de ' + HORAS_PARA_AVISAR + ' horas sin entrar al CRM' +
      (masViejo === null ? '' : ' (el más viejo, ' + masViejo + ' horas)') + '.\n\n' +
      'Los contactos NO se perdieron: están en la planilla "Contactos web Bepartner", con la columna "crm" en "pendiente". Se pueden atender desde ahí.\n\n' +
      'La planilla sigue probando sola cada 10 minutos. Si esto se repite, hay que revisar que el CRM esté funcionando y que las claves de la conexión sigan siendo las mismas.\n\n' +
      'Este aviso llega una vez por día como máximo.'
  )
  propiedades.setProperty('AVISO_PENDIENTES_EN', String(ahora))
  return true
}
