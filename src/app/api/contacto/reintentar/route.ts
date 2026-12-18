import { NextResponse } from 'next/server'
import { crmConfigurado, enviarAlCrm, mismoSecreto, TAMANO_MAXIMO } from '@/lib/contacto'

// Reintento de un envío que quedó "pendiente" porque el CRM no respondió. Lo llama la planilla cada 10 minutos
// (docs/apps-script-contactos.gs) con el envío exacto que guardó. Acá se lo vuelve a firmar y se lo manda al CRM.
// Mandarlo dos veces no duplica: el CRM reconoce el número del envío.
// Solo lo puede llamar quien tiene REINTENTO_SECRETO. No devuelve datos de nadie: solo cómo quedó.
export const dynamic = 'force-dynamic'
export const maxDuration = 30

export async function POST(req: Request) {
  const secreto = process.env.REINTENTO_SECRETO?.trim() ?? ''
  if (secreto.length < 32 || !mismoSecreto(secreto, req.headers.get('x-reintento-secreto') ?? '')) {
    return NextResponse.json({ ok: false }, { status: 401 })
  }
  const crm = crmConfigurado()
  if (!crm) return NextResponse.json({ ok: false, estado: 'pendiente' }, { status: 503 })

  let envio: string
  try {
    const cuerpo = (await req.json()) as { envio?: unknown }
    envio = typeof cuerpo.envio === 'string' ? cuerpo.envio : ''
    const leido: unknown = JSON.parse(envio)
    if (!leido || typeof leido !== 'object' || Array.isArray(leido) || Buffer.byteLength(envio, 'utf8') > TAMANO_MAXIMO) throw new Error('forma')
  } catch {
    // Lo que no se puede leer no se va a arreglar reintentando.
    return NextResponse.json({ ok: false, estado: 'fallo' }, { status: 400 })
  }
  const estado = await enviarAlCrm(envio, crm)
  return NextResponse.json({ ok: estado === 'ok', estado }, { headers: { 'Cache-Control': 'no-store' } })
}
