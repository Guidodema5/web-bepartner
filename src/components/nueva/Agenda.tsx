'use client'

import { useEffect, useRef } from 'react'

// Agenda de Cal.com (Guido, 22/12/2026): después del formulario la persona elige día y horario. El evento es
// "Llamada con Bepartner" de la cuenta de Cal.com de la agencia (cal.com/guido-dy6jgp/llamada, 60 minutos, Google Meet,
// lunes a viernes, próximos 4 días hábiles). Se puede cambiar con NEXT_PUBLIC_CALCOM_LINK. Cuando confirma, Cal.com avisa con "bookingSuccessfulV2" (trae startTime) y pasamos a /gracias.
export const CALCOM_LINK = (process.env.NEXT_PUBLIC_CALCOM_LINK || 'guido-dy6jgp/llamada').trim().replace(/^https?:\/\/(app\.)?cal\.com\//, '')

type Cal = ((...args: unknown[]) => void) & { loaded?: boolean; ns?: Record<string, unknown>; q?: unknown[] }
declare global {
  interface Window {
    Cal?: Cal
  }
}

/** El código de inserción oficial de Cal.com: crea window.Cal y carga su script una sola vez. */
function cargarCal(): Cal {
  if (window.Cal) return window.Cal
  const w = window as unknown as Record<string, unknown>
  const d = document
  const p = (a: { q: unknown[] }, ar: unknown) => a.q.push(ar)
  const cal = function (...ar: unknown[]) {
    const c = w.Cal as Cal & { q: unknown[]; ns: Record<string, unknown> }
    if (!c.loaded) {
      c.ns = {}
      c.q = c.q || []
      const s = d.createElement('script')
      s.src = 'https://app.cal.com/embed/embed.js'
      s.async = true
      d.head.appendChild(s)
      c.loaded = true
    }
    p(c, ar)
  } as Cal
  w.Cal = cal
  return cal
}

export default function Agenda({ nombre, email, telefono, alAgendar }: { nombre: string; email: string; telefono: string; alAgendar: (inicio?: string) => void }) {
  const caja = useRef<HTMLDivElement>(null)
  const listo = useRef(false)

  useEffect(() => {
    if (!caja.current || listo.current || !CALCOM_LINK) return
    listo.current = true
    const Cal = cargarCal()
    Cal('init', { origin: 'https://cal.com' })
    Cal('inline', {
      elementOrSelector: '#agenda-calcom',
      calLink: CALCOM_LINK,
      layout: 'month_view',
      // El WhatsApp va en los datos extra de la reserva, para que el CRM encuentre al contacto cuando llegue el aviso.
      // `attendeePhoneNumber` completa la pregunta «Teléfono» de Cal.com, así nadie lo escribe dos veces.
      config: { name: nombre, email, 'metadata[telefono]': telefono, attendeePhoneNumber: telefono, layout: 'month_view' },
    })
    Cal('ui', { hideEventTypeDetails: false, layout: 'month_view' })
    Cal('on', {
      action: 'bookingSuccessfulV2',
      callback: (e: { detail?: { data?: { startTime?: string } } }) => alAgendar(e.detail?.data?.startTime),
    })
  }, [nombre, email, telefono, alAgendar])

  return <div id="agenda-calcom" ref={caja} className="min-h-[560px] w-full overflow-auto rounded-tarjeta" />
}
