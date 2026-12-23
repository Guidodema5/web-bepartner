import { NextResponse } from 'next/server'
import { TEXTO_CONSENTIMIENTO } from '@/lib/legal'
import { CAMPOS_NUEVOS, resumenRespuestas } from '@/lib/preguntas'
import { telefonoCompleto } from '@/lib/telefono'

// Recibe el formulario de contacto y lo guarda como fila en el Google Sheet de
// contactos, a través de un Apps Script publicado como app web. La dirección
// del script vive en la variable SHEET_WEBHOOK_URL de Vercel.
// Preguntas del closer (22/12/2026): van en columnas nuevas al final de la planilla (CAMPOS_NUEVOS) y, además, todas
// juntas en "desafio", que no se usaba, para que se lean aunque la planilla todavía no tenga las columnas nuevas.
const CAMPOS = ['nombre', 'email', 'telefono', 'url_tienda', 'facturacion', 'invierte_ads', 'desafio', 'pagina', ...CAMPOS_NUEVOS] as const

// El apóstrofo hace que la planilla guarde el valor como texto: así no pierde
// el + ni los ceros de un teléfono y no interpreta nada como fórmula.
function comoTexto(valor: string) {
  return /^[=+\-@0-9]/.test(valor) ? `'${valor}` : valor
}

// Link para escribirle por WhatsApp con un clic (Guido, 01/12/2026). Los números argentinos se pasan al formato de
// WhatsApp: 54 + 9 + código de área + número, sin el 0 del código ni el 15.
// Las columnas de la planilla quedaron de la oferta de tiendas; con la de servicios se reaprovechan (01/12/2026):
// "url_tienda" guarda el Instagram del negocio, "facturacion" guarda el tipo de negocio. "desafio" ya no se usa (02/12/2026).
function linkWhatsApp(telefono: string) {
  let n = telefono.replace(/\D/g, '')
  if (!n) return ''
  const esArgentino = !telefono.trim().startsWith('+') || n.startsWith('54')
  if (!esArgentino) return `https://wa.me/${n}`
  if (n.startsWith('54')) n = n.slice(2)
  if (n.startsWith('9') && n.length === 11) n = n.slice(1)
  if (n.startsWith('0')) n = n.slice(1)
  if (n.length === 12) {
    for (const area of [2, 3, 4]) {
      if (n.slice(area, area + 2) === '15') {
        n = n.slice(0, area) + n.slice(area + 2)
        break
      }
    }
  }
  return n.length === 10 ? `https://wa.me/549${n}` : `https://wa.me/54${n}`
}

export async function POST(req: Request) {
  const url = process.env.SHEET_WEBHOOK_URL
  if (!url) {
    console.error('Falta SHEET_WEBHOOK_URL: el contacto no se guardó')
    return NextResponse.json({ ok: false }, { status: 500 })
  }

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  const fecha = new Date().toLocaleString('es-AR', { timeZone: 'America/Argentina/Buenos_Aires', hour12: false })
  const fila: Record<string, string> = { fecha }
  for (const campo of CAMPOS) {
    fila[campo] = String(body[campo] ?? '').trim().slice(0, 2000)
  }
  if (!fila.email && !fila.telefono) {
    return NextResponse.json({ ok: false }, { status: 400 })
  }
  // El teléfono, prolijo con la misma regla del formulario (acepta números de otros países con +). Si no cierra, se
  // guarda como vino: el formulario ya lo controla y un contacto con mail no se pierde por eso.
  fila.telefono = telefonoCompleto(fila.telefono) ?? fila.telefono
  const resumen = resumenRespuestas(fila)
  if (resumen) fila.desafio = resumen
  // Aceptación de la política (Guido, 18/12/2026): dos columnas nuevas al final de la planilla, con el texto exacto
  // que se mostraba debajo del botón. El texto sale del servidor, no del navegador.
  const acepto = body.acepto_privacidad === true
  fila.acepto_privacidad = acepto ? 'si' : 'no'
  fila.texto_aceptado = acepto ? TEXTO_CONSENTIMIENTO : ''
  // Teléfono y WhatsApp en una sola columna (01/12/2026): el teléfono se guarda como link para escribirle.
  fila.telefono = linkWhatsApp(fila.telefono) || fila.telefono
  // Oferta para negocios de servicios (04/11/2026): calificado = ya invierte en anuncios.
  fila.calificado = fila.invierte_ads && fila.invierte_ads !== 'todavia_no' ? 'si' : 'no'

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(Object.fromEntries(Object.entries(fila).map(([k, v]) => [k, comoTexto(v)]))),
      redirect: 'follow',
      signal: AbortSignal.timeout(15000),
    })
    if (!res.ok) throw new Error(`Apps Script respondió ${res.status}`)
  } catch (e) {
    console.error('No se pudo guardar el contacto en el Sheet:', e)
    return NextResponse.json({ ok: false }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
