'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight, BarChart3, Check, Cpu, Fuel, Gift, Megaphone, Minus, MonitorSmartphone, Sparkles, UserCheck, Users } from 'lucide-react'
import { aparecer, Cierre, LuzVioleta, Seccion } from './Bloques'

export type Paso = { titulo: string; texto: string }
export type Costo = { titulo: string; pasos: { numero: string; texto: string }[]; cierre: string; nota: string }

/**
 * Para que el cliente se sienta identificado (Guido, 17/12/2026): lo que le pasa, y abajo, grande, lo que le cuesta
 * seguir igual. Siempre en dos columnas y con una cantidad par de tarjetas, para que no quede un hueco.
 */
export function Identificacion({
  etiqueta,
  titulo,
  items,
  costo,
}: {
  etiqueta: string
  titulo: React.ReactNode
  items: string[]
  costo: Costo
}) {
  return (
    <Seccion id="identificacion" etiqueta={etiqueta} titulo={titulo}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {items.map((t, i) => (
          <motion.li
            key={t}
            {...aparecer}
            transition={{ ...aparecer.transition, delay: i * 0.05 }}
            className="tarjeta flex items-start gap-3 p-6 text-[17px] leading-relaxed text-text-primary"
          >
            <Minus size={20} className="mt-1 flex-shrink-0 text-violeta-400" />
            <span>{t}</span>
          </motion.li>
        ))}
      </ul>

      {/* El costo de oportunidad, con una cuenta concreta */}
      <motion.div {...aparecer} className="mt-14 overflow-hidden rounded-tarjeta bg-noche-fondo">
        <div className="relative px-6 py-10 sm:px-10 sm:py-12">
          <LuzVioleta />
          <div className="relative">
            <p className="section-label-noche text-center">Hacé la cuenta</p>
            <h3 className="mx-auto mt-3 max-w-2xl text-center font-display text-3xl font-semibold tracking-tight text-noche-texto sm:text-4xl">
              {costo.titulo}
            </h3>
            <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
              {costo.pasos.map((p, i) => (
                <Fragmento key={p.numero} flecha={i < costo.pasos.length - 1}>
                  <div
                    className={`rounded-2xl border p-6 text-center ${
                      i === costo.pasos.length - 1 ? 'border-violeta-400/40 bg-brand-violet/20' : 'border-noche-linea bg-white/[0.03]'
                    }`}
                  >
                    <p className="font-display text-4xl font-semibold tracking-tight text-violeta-200 sm:text-5xl">{p.numero}</p>
                    <p className="mt-3 text-[16px] leading-snug text-noche-suave">{p.texto}</p>
                  </div>
                </Fragmento>
              ))}
            </div>
            <p className="mx-auto mt-8 max-w-2xl text-center text-lg leading-relaxed text-noche-texto">{costo.cierre}</p>
            <p className="mt-3 text-center text-sm text-noche-suave">{costo.nota}</p>
          </div>
        </div>
      </motion.div>
    </Seccion>
  )
}

function Fragmento({ flecha, children }: { flecha: boolean; children: React.ReactNode }) {
  return (
    <>
      {children}
      {flecha && (
        <div className="flex items-center justify-center text-violeta-300">
          <ArrowRight size={22} className="rotate-90 lg:rotate-0" />
        </div>
      )}
    </>
  )
}

const ICONOS_PASOS = [Users, Gift, Megaphone, MonitorSmartphone]

/**
 * El sistema, como en la web anterior (Guido, 17/12/2026): qué ordenamos antes de prender la publicidad, la nafta, y
 * abajo qué cambia en tu negocio (antes era una sección suelta).
 */
export function Sistema({ pasos, cambia }: { pasos: Paso[]; cambia: string[] }) {
  return (
    <Seccion
      id="sistema"
      etiqueta="Nuestro sistema"
      titulo="El problema no son los anuncios. Es lo que falta antes de prender la publicidad."
      bajada="Antes de invertir un peso en publicidad, ordenamos lo que hace que te consulte el que te puede comprar:"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {pasos.map((p, i) => {
          const Icono = ICONOS_PASOS[i % ICONOS_PASOS.length]
          return (
            <motion.div
              key={p.titulo}
              {...aparecer}
              transition={{ ...aparecer.transition, delay: i * 0.06 }}
              className="tarjeta flex items-start gap-4 p-6"
            >
              <span className="icono h-11 w-11 flex-shrink-0">
                <Icono size={20} strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-text-heading">
                  {i + 1}. {p.titulo}
                </h3>
                <p className="mt-1 text-[16px] leading-relaxed text-text-secondary">{p.texto}</p>
              </div>
            </motion.div>
          )
        })}
      </div>

      <motion.div
        {...aparecer}
        className="mx-auto mt-6 flex max-w-3xl items-center justify-center gap-3 rounded-tarjeta border border-violeta-500/25 bg-white/60 px-6 py-4 text-center text-text-heading"
      >
        <Fuel size={20} strokeWidth={1.75} className="flex-shrink-0 text-violeta-600" />
        <p className="font-medium">
          La publicidad es la nafta: la prendemos cuando el sistema está armado. Y seguimos cada contacto con tu equipo hasta la venta.
        </p>
      </motion.div>

      <motion.div {...aparecer} className="tarjeta mt-12 p-7 sm:p-9">
        <p className="section-label text-center text-violeta-600">Qué cambia en tu negocio</p>
        <ul className={`mt-6 grid gap-4 ${cambia.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2'}`}>
          {cambia.map((c) => (
            <li key={c} className="flex items-start gap-3 text-[17px] leading-relaxed text-text-primary">
              <Check size={20} className="mt-1 flex-shrink-0 text-violeta-600" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </Seccion>
  )
}

const FUNCIONES_APP = [
  { icono: UserCheck, texto: 'El seguimiento de cada contacto, desde que consulta hasta que compra.' },
  { icono: BarChart3, texto: 'Tu tablero semanal: cuántos clientes calificados llegaron, cuánto costó cada uno y qué anuncio trae los mejores.' },
  { icono: Sparkles, texto: 'Sistemas con inteligencia artificial a medida de tu negocio.' },
]

/** La App de Bepartner con su propio espacio, oscura, como en la web anterior (Guido, 17/12/2026). */
export function AppBepartner({ pagina }: { pagina: string }) {
  return (
    <section id="app" className="relative overflow-hidden bg-noche-fondo px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <LuzVioleta />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-12">
          <div>
            <motion.div {...aparecer}>
              <div className="inline-flex items-center gap-2 rounded-full border border-noche-linea-fuerte px-3 py-1.5">
                <Cpu size={13} className="text-violeta-300" />
                <span className="section-label-noche">La App de Bepartner</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-noche-texto sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
                Cada contacto, de la consulta a la venta, en una sola app.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-noche-suave">
                No te mandamos un reporte de mensajes: ves cuántos se convierten en ventas y qué hacer para que sean más.
              </p>
            </motion.div>
            <div className="mt-8 space-y-4">
              {FUNCIONES_APP.map((f, i) => {
                const Icono = f.icono
                return (
                  <motion.div key={f.texto} {...aparecer} transition={{ ...aparecer.transition, delay: 0.1 + i * 0.05 }} className="flex gap-3">
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-noche-linea bg-noche-superficie-2 text-violeta-300">
                      <Icono size={17} strokeWidth={1.75} />
                    </span>
                    <p className="self-center font-medium text-noche-texto">{f.texto}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
          <motion.div {...aparecer} transition={{ ...aparecer.transition, delay: 0.15 }}>
            <Image
              src="/images/app-leads-ejemplo.png"
              alt="App de Bepartner con datos de ejemplo: inversión, clientes calificados y costo por contacto por campaña y por mes"
              width={2640}
              height={1280}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="h-auto w-full"
            />
          </motion.div>
        </div>
        <motion.p {...aparecer} className="mt-10 text-center text-noche-suave">
          La App viene incluida cuando trabajás con nosotros.
        </motion.p>
        <Cierre ubicacion="App" pagina={pagina} noche />
      </div>
    </section>
  )
}
