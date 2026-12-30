'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { CalendarX2, Clock, Hourglass, MapPin, MessageCircleQuestion, Search, UserMinus, UserX, Users, Wallet } from 'lucide-react'
import { aparecer, Seccion } from './Bloques'
import { Tarjetas } from './Secciones'

// Secciones que van en las 3 páginas con el texto adaptado a cada negocio (Guido, 30/12/2026).

const ICONOS = {
  red: Users,
  vendedor: UserMinus,
  mapa: MapPin,
  meses: CalendarX2,
  reloj: Clock,
  buscar: Search,
  plata: Wallet,
  mensajes: MessageCircleQuestion,
  particular: UserX,
  tiempo: Hourglass,
}

/** Solo ítems cortos con ícono, sin párrafos (Guido, 30/12/2026). */
export type DatosSituacion = { titulo: string; puntos: { icono: keyof typeof ICONOS; texto: string }[] }

export function Situacion({ situaciones, children }: { situaciones: DatosSituacion[]; children?: React.ReactNode }) {
  return (
    <Seccion id="situacion" etiqueta="Tu situación" titulo="Seguramente estás en una de estas dos">
      <div className="grid gap-5 md:grid-cols-2">
        {situaciones.map((s, i) => (
          // Las dos tarjetas comparten filas: así cada ítem queda a la altura del de al lado (Guido, 30/12/2026).
          <motion.div
            key={s.titulo}
            {...aparecer}
            style={{ gridRow: `span ${s.puntos.length + 2}` }}
            className="tarjeta grid gap-y-3 p-7 [grid-template-rows:subgrid] sm:p-8"
          >
            <span className="section-label text-violeta-600">Situación {i + 1}</span>
            <h3 className="mb-3 font-display text-2xl font-semibold tracking-tight text-text-heading">{s.titulo}</h3>
            <ul className="contents">
              {s.puntos.map((p, n) => {
                const Icono = ICONOS[p.icono]
                return (
                  <motion.li
                    key={p.texto}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.15 + n * 0.12 }}
                    className="flex items-center gap-4 rounded-xl bg-violeta-500/[0.07] p-3.5 text-[17px] font-medium leading-snug text-text-primary"
                  >
                    <span className="icono h-10 w-10 flex-shrink-0">
                      <Icono size={19} strokeWidth={1.75} />
                    </span>
                    {p.texto}
                  </motion.li>
                )
              })}
            </ul>
          </motion.div>
        ))}
      </div>
      {children}
    </Seccion>
  )
}

/** Lo más importante de la oferta, sin desglosar (Guido, 17/12/2026): el foco está en que tenemos un sistema. */
export function Diferencial({ items }: { items: string[] }) {
  return (
    <Seccion
      id="diferencial"
      etiqueta="Por qué Bepartner"
      titulo={
        <>
          Tenemos un sistema que se enfoca en <span className="text-violeta-600">tus ventas</span>, no en la cantidad de consultas
        </>
      }
    >
      <Tarjetas items={items} />
    </Seccion>
  )
}

/** Con quién no trabajamos, en un solo párrafo antes del formulario (Guido, 30/12/2026). */
export function NoTrabajamos({ con }: { con: string }) {
  return (
    <section id="no-trabajamos" className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
      <motion.p {...aparecer} className="mx-auto max-w-3xl text-center text-lg leading-relaxed text-text-secondary [text-wrap:balance] sm:text-xl">
        <strong className="font-semibold text-text-heading">Con quién no trabajamos:</strong> {con} que todavía no venden o que están recién
        arrancando.
      </motion.p>
    </section>
  )
}

/** Quiénes somos, con la foto de Guido hablando en la charla y sin su apellido (Guido, 30/12/2026). */
export function Historia() {
  return (
    <section id="historia" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <motion.div {...aparecer} className="tarjeta mx-auto grid max-w-5xl items-center gap-8 p-7 sm:p-10 md:grid-cols-[340px_1fr] md:gap-12">
        <div className="relative mx-auto aspect-square w-full max-w-[320px] overflow-hidden rounded-2xl md:max-w-none">
          <Image
            src="/images/guido-hablando.webp"
            alt="Guido, fundador de Bepartner, hablando en una charla sobre cómo conseguir clientes"
            fill
            sizes="340px"
            className="object-cover object-left"
          />
        </div>
        <div className="flex flex-col justify-center">
          <span className="section-label text-violeta-600">Quiénes somos</span>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-text-heading sm:text-4xl">
            No somos una agencia más
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-text-secondary">
            Hace 6 años arrancamos como cualquier agencia: packs de publicidad, muchas consultas y reportes de mensajes. Los
            mensajes llegaban, pero las ventas de nuestros clientes no crecían.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-text-secondary">
            Por eso reconstruimos Bepartner desde cero, con un sistema que se enfoca en lo único que importa: que vendas.
          </p>
          <blockquote className="mt-7 border-l-2 border-violeta-500 pl-5 text-lg font-medium leading-snug tracking-tight text-text-heading">
            “Creé Bepartner porque me cansé de ver agencias que cobran por prender campañas y no se involucran en si el
            negocio crece o no.”
          </blockquote>
          <p className="mt-3 pl-5 text-sm text-text-secondary">Guido, fundador</p>
        </div>
      </motion.div>
    </section>
  )
}
