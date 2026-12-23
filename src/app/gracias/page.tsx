'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Navbar from '@/components/Navbar'

// Gracias (pedido del closer, 22/12/2026): "Listo, [nombre], tu reunión quedó para [día y hora]. En las próximas 48
// horas te escribimos por WhatsApp". El nombre y el horario llegan en la dirección (?nombre=…&inicio=…) desde la agenda.
// El horario se muestra en la hora de quien mira, la misma en la que lo eligió.

/** "martes 23 de diciembre a las 15:00", o null si el horario no se entiende. */
function horarioLegible(inicio: string | null): string | null {
  if (!inicio) return null
  const f = new Date(inicio)
  if (Number.isNaN(f.getTime())) return null
  const parte = (o: Intl.DateTimeFormatOptions) => f.toLocaleDateString('es-AR', o)
  const dia = `${parte({ weekday: 'long' })} ${parte({ day: 'numeric' })} de ${parte({ month: 'long' })}`
  const hora = f.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false })
  return `${dia} a las ${hora}`
}

export default function GraciasPage() {
  const [datos, setDatos] = useState<{ nombre: string; horario: string | null }>({ nombre: '', horario: null })

  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    setDatos({ nombre: (q.get('nombre') ?? '').trim().slice(0, 40), horario: horarioLegible(q.get('inicio')) })
  }, [])

  const listo = datos.nombre ? `Listo, ${datos.nombre}` : 'Listo'

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen items-center justify-center px-4 py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto max-w-lg text-center"
        >
          <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-brand-violet/10">
            <Check size={40} className="text-brand-violet" />
          </div>

          <h1 className="mb-4 font-display text-4xl font-semibold text-text-heading sm:text-5xl">{listo}</h1>

          <p className="mb-8 text-lg text-text-secondary">
            {datos.horario ? (
              <>
                Tu reunión quedó para el <strong className="font-semibold text-text-heading">{datos.horario}</strong>. En las próximas 48 horas te
                escribimos por WhatsApp.
              </>
            ) : (
              'Recibimos tus datos. En las próximas 48 horas te escribimos por WhatsApp para coordinar la llamada y ver si podemos trabajar juntos.'
            )}
          </p>

          <a href="/" className="btn-primary inline-flex gap-2">
            Volver al inicio
          </a>
        </motion.div>
      </main>
    </>
  )
}
