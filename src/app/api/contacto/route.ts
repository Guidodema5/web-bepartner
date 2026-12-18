import { NextResponse } from 'next/server'
import { armarEnvio, armarFila, cayoEnLaTrampa, CAMPO_TRAMPA, crearLimite, crmConfigurado, enviarAlCrm, huella, revisar, TAMANO_MAXIMO, type EstadoCrm } from '@/lib/contacto'

// Recibe el formulario de contacto. Cuidados (Guido, 18/12/2026):
//   · tamaño máximo, límite de envíos y trampa para robots;
//   · el teléfono se valida acá también (no alcanza con el navegador) y la aceptación de contacto es la que la
//     persona eligió en la casilla: se guarda eso y el texto exacto;
//   · se guarda como fila en el Google Sheet de contactos (Apps Script, variable SHEET_WEBHOOK_URL), como siempre;
//   · si el CRM está conectado (CRM_ENTRADAS_URL y CRM_ENTRADAS_SECRETO), además se le manda firmado. Si el CRM no
//     responde, la planilla guarda igual y el envío queda "pendiente": se reintenta solo (api/contacto/reintentar).
export const dynamic = 'force-dynamic'
export const maxDuration = 30

const pasaElLimite = crearLimite()
const responder = (estado: number, cuerpo: Record<string, unknown>) => NextResponse.json(cuerpo, { status: estado, headers: { 'Cache-Control': 'no-store' } })

async function guardarEnLaPlanilla(url: string, fila: Record<string, string>): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(fila),
      redirect: 'follow',
      signal: AbortSignal.timeout(15000),
    })
    if (!res.ok) throw new Error(`Apps Script respondió ${res.status}`)
    return true
  } catch (e) {
    console.error('No se pudo guardar el contacto en el Sheet:', e)
    return false
  }
}

export async function POST(req: Request) {
  const planilla = process.env.SHEET_WEBHOOK_URL
  const crm = crmConfigurado()
  if (!planilla && !crm) {
    console.error('Falta SHEET_WEBHOOK_URL: el contacto no se guardó')
    return responder(500, { ok: false })
  }

  if (Number(req.headers.get('content-length') ?? 0) > TAMANO_MAXIMO) return responder(413, { ok: false })
  const texto = await req.text()
  if (Buffer.byteLength(texto, 'utf8') > TAMANO_MAXIMO) return responder(413, { ok: false })
  let body: Record<string, unknown>
  try {
    const leido: unknown = JSON.parse(texto)
    if (!leido || typeof leido !== 'object' || Array.isArray(leido)) throw new Error('forma')
    body = leido as Record<string, unknown>
  } catch {
    return responder(400, { ok: false })
  }

  const ip = req.headers.get('x-real-ip')?.trim() || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'sin-ip'
  if (!pasaElLimite(ip)) return responder(429, { ok: false, error: 'limite' })
  const remitente = crm ? huella(crm.secreto, ip) : undefined

  // Robot: no va a la planilla. Se le contesta que sí, para que no aprenda. El CRM lo guarda aparte, sin avisar.
  if (cayoEnLaTrampa(body)) {
    if (crm) {
      const r = revisar({ ...body, acepto_contacto: true })
      if (r.ok) await enviarAlCrm(JSON.stringify(armarEnvio(r.contacto, { ahora: new Date(), remitente, trampa: String(body[CAMPO_TRAMPA]) })), { ...crm, intentos: 1 })
    }
    return responder(200, { ok: true })
  }

  const r = revisar(body)
  if (!r.ok) return responder(400, { ok: false, campos: r.campos })

  const ahora = new Date()
  const envio = JSON.stringify(armarEnvio(r.contacto, { ahora, remitente }))
  const estadoCrm: EstadoCrm | '' = crm ? await enviarAlCrm(envio, crm) : ''
  // Si pasó el límite del CRM, allá quedó guardado aparte (y el equipo recibe un aviso). Acá se guarda igual en la
  // planilla y a la persona se le dice que salió bien: nunca ve un error si su contacto quedó guardado.
  const enElCrm: EstadoCrm | '' = estadoCrm === 'limite' ? 'apartado' : estadoCrm
  const fecha = ahora.toLocaleString('es-AR', { timeZone: 'America/Argentina/Buenos_Aires', hour12: false })
  const enPlanilla = planilla ? await guardarEnLaPlanilla(planilla, armarFila(r.contacto, { fecha, crm: enElCrm, envio })) : false

  // Alcanza con que haya quedado en un lugar. Si no quedó en ninguno, la página le ofrece escribir por WhatsApp.
  if (enPlanilla || enElCrm === 'ok' || enElCrm === 'apartado') return responder(200, { ok: true })
  return responder(502, { ok: false })
}
