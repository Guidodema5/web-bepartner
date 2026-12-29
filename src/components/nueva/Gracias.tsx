'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import { LuzVioleta, Pie, Seccion } from './Bloques'
import { TarjetaCaso } from './Casos'
import { CASOS_GRACIAS } from './datos'
import VideoPrevio, { type DatosVideo } from './VideoPrevio'

// Gracias (pedido del closer, 22/12/2026): "Listo, [nombre], tu reunión quedó para [día y hora]. En las próximas 48
// horas te escribimos por WhatsApp". El nombre y el horario llegan en la dirección (?nombre=…&inicio=…) desde la agenda.
// El horario se muestra en la hora de quien mira, la misma en la que lo eligió.
//
// Desde el 29/12/2026 hay una por landing (Guido): /gracias/empresas y /gracias/inmobiliarias, con casos para ese
// negocio. /gracias queda para la portada. Sin menú en las dos nuevas, igual que en las páginas de los anuncios.
//
// Arriba de todo va el video de Guido para ver antes de la reunión, y qué sigue después (29/12/2026).
// `casos` lleva el orden: los mismos en las dos páginas, primero los del rubro. 'charla' es la de Coldwell Banker.
export type RutaGracias = { casos: string[]; video: DatosVideo }

// Casos de éxito ocultos por el momento en las dos páginas (Guido, 29/12/2026). Para volver a mostrarlos: true.
const MOSTRAR_CASOS: boolean = false

const QUE_SIGUE = [
  { titulo: 'Mirá el video completo', texto: 'Así llegás a la reunión sabiendo cómo trabajamos y si es para vos.' },
  { titulo: 'Te escribimos por WhatsApp', texto: 'Diego, de nuestro equipo, te escribe para confirmar la reunión. Contale que ya viste el video.' },
  { titulo: 'Sumá a quien decide con vos', texto: 'Si las decisiones las tomás con un socio o un familiar, avisale a Diego para que entren los dos.' },
]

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

export default function Gracias({ ruta }: { ruta?: RutaGracias }) {
  const [datos, setDatos] = useState<{ nombre: string; horario: string | null }>({ nombre: '', horario: null })

  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    setDatos({ nombre: (q.get('nombre') ?? '').trim().slice(0, 40), horario: horarioLegible(q.get('inicio')) })
  }, [])

  const listo = datos.nombre ? `Listo, ${datos.nombre}` : 'Listo'
  const suave = ruta ? 'text-noche-suave' : 'text-text-secondary'
  const fuerte = ruta ? 'text-noche-texto' : 'text-text-heading'

  const mensaje = (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative mx-auto max-w-lg text-center"
    >
      <div
        className={`inline-flex items-center justify-center rounded-full ${ruta ? 'mb-4 h-14 w-14 bg-brand-violet/30' : 'mb-6 h-20 w-20 bg-brand-violet/10'}`}
      >
        <Check size={ruta ? 28 : 40} className={ruta ? 'text-violeta-200' : 'text-brand-violet'} />
      </div>
      <h1 className={`mb-4 font-display text-4xl font-semibold sm:text-5xl ${fuerte}`}>{listo}</h1>
      <p className={`text-lg ${suave}`}>
        {datos.horario ? (
          <>
            Tu reunión quedó para el <strong className={`font-semibold ${fuerte}`}>{datos.horario}</strong>.
            {!ruta && ' En las próximas 48 horas te escribimos por WhatsApp.'}
          </>
        ) : (
          'Recibimos tus datos. En las próximas 48 horas te escribimos por WhatsApp para coordinar la llamada y ver si podemos trabajar juntos.'
        )}
      </p>
      {!ruta && (
        <a href="/" className="btn-primary mt-8 inline-flex gap-2">
          Volver al inicio
        </a>
      )}
    </motion.div>
  )

  if (!ruta) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-screen items-center justify-center px-4 py-32">{mensaje}</main>
      </>
    )
  }

  return (
    <>
      <main>
        <section className="relative overflow-hidden bg-noche-fondo px-4 pb-20 pt-5 sm:px-6 lg:pb-24">
          <LuzVioleta />
          <div className="relative mx-auto mb-4 h-10 w-[150px] overflow-hidden sm:h-12 sm:w-[190px]">
            <Image src="/logo-white.png" alt="Bepartner" fill sizes="190px" className="scale-[2.2] object-contain" priority />
          </div>
          {mensaje}
          <VideoPrevio video={ruta.video} />
          <ol className="relative mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-3">
            {QUE_SIGUE.map((paso, i) => (
              <li key={paso.titulo} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <span className="font-display text-2xl font-semibold text-violeta-200">{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold text-noche-texto">{paso.titulo}</h3>
                <p className="mt-1 text-noche-suave">{paso.texto}</p>
              </li>
            ))}
          </ol>
          <p className="relative mt-10 text-center text-lg text-noche-suave">
            También podés ver más de nuestro trabajo en Instagram:{' '}
            <a
              href="https://www.instagram.com/bepartner.lat/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-violeta-200 underline underline-offset-4"
            >
              @bepartner.lat
            </a>
          </p>
        </section>
        {MOSTRAR_CASOS && (
          <Seccion etiqueta="Mientras tanto" titulo="Conocé un poco más de nuestro trabajo">
            <div className="space-y-6">
              {ruta.casos.map((id) => (id === 'charla' ? <Charla key={id} /> : <TarjetaCaso key={id} caso={CASOS_GRACIAS[id]} />))}
            </div>
          </Seccion>
        )}
      </main>
      <Pie />
    </>
  )
}

/** La charla para Coldwell Banker: la autoridad del rubro inmobiliario. */
function Charla() {
  return (
    <figure className="tarjeta grid items-center overflow-hidden md:grid-cols-[300px_1fr]">
      <div className="relative aspect-[4/3] w-full">
        <Image
          src="/images/guido-coldwell-banker.webp"
          alt="Guido Demaria, fundador de Bepartner, dando una charla al equipo de Coldwell Banker Wings"
          fill
          sizes="(min-width: 768px) 300px, 100vw"
          className="object-cover object-[75%_35%]"
        />
      </div>
      <figcaption className="p-6 sm:p-8">
        <p className="text-lg text-text-primary">Dimos una charla para el equipo de</p>
        <span className="relative mt-3 block h-8 w-56">
          <Image src="/images/logo-coldwell-banker.svg" alt="Coldwell Banker" fill sizes="224px" className="object-contain object-left brightness-0" />
        </span>
      </figcaption>
    </figure>
  )
}
