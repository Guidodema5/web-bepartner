'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { BarChart3, Camera, Check, Cpu, Minus, Trophy } from 'lucide-react'
import { aparecer, Cierre, LuzVioleta, Seccion } from './Bloques'

/** Lo que se pierde cada mes que sigue igual. Sin cifras inventadas (Guido, 23/12/2026). */
export type Costo = { titulo: string; items: string[] }
export type Cambio = { hoy: string[]; con: string[] }

/** Lo que pierde cada mes que sigue igual. Va debajo de las dos situaciones (Guido, 30/12/2026). */
export function CostoDeSeguirIgual({ costo }: { costo: Costo }) {
  return (
    <motion.div {...aparecer} className="mt-14 overflow-hidden rounded-tarjeta bg-noche-fondo">
      <div className="relative px-6 py-10 sm:px-10 sm:py-14">
        <LuzVioleta />
        <div className="relative">
          <p className="section-label-noche text-center">Lo que te cuesta no hacerlo</p>
          <h3 className="mx-auto mt-3 max-w-3xl text-center font-display text-3xl font-semibold leading-tight tracking-tight text-noche-texto sm:text-4xl">
            {costo.titulo}
          </h3>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {costo.items.map((t) => (
              <li key={t} className="border-t-2 border-violeta-400 pt-5 text-lg leading-relaxed text-noche-texto">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  )
}

const DURANTE = ['Te damos los guiones para tus videos.', 'Editamos los videos que grabás.', 'Publicamos tus anuncios.', 'Los mejoramos todos los días.']
const DESPUES = ['Le damos un manual de ventas a tu equipo.', 'Cada semana vemos qué pasó con las consultas.', 'Encontramos dónde se pierden ventas.', 'Lo corregimos con vos.']

/**
 * El sistema (Guido, 23/12/2026): que se vea que no hacemos solo publicidad. Las tres etapas tienen la misma estructura:
 * cuatro ítems cortos, sin descripciones y con las filas a la misma altura (Guido, 30/12/2026). `antes` es propio de cada página.
 */
export function Sistema({ antes }: { antes: string[] }) {
  const etapas = [
    { cuando: 'Antes', titulo: 'Preparamos tu negocio', items: antes },
    { cuando: 'Durante', titulo: 'Hacemos tu publicidad', items: DURANTE },
    { cuando: 'Después', titulo: 'Seguimos hasta la venta', items: DESPUES },
  ]
  return (
    <Seccion
      id="sistema"
      ancho="max-w-6xl"
      etiqueta="Nuestro sistema"
      titulo="No hacemos solo publicidad. Trabajamos antes, durante y después."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {etapas.map((e, n) => (
          <motion.div key={e.cuando} {...aparecer} transition={{ ...aparecer.transition, delay: n * 0.08 }} className="tarjeta p-6 sm:p-7">
            <span className="inline-block rounded-full bg-violeta-600 px-3.5 py-1 text-sm font-semibold text-white">{e.cuando}</span>
            <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-text-heading">{e.titulo}</h3>
            <ul className="mt-5 divide-y divide-linea border-t border-linea">
              {e.items.map((t) => (
                <li key={t} className="flex items-center gap-3 py-3 text-[17px] leading-snug text-text-primary lg:min-h-[72px]">
                  <Check size={20} className="flex-shrink-0 text-violeta-600" />
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Seccion>
  )
}

/** Qué cambia en tu negocio (Guido, 23/12/2026): la situación de hoy al lado de la situación con Bepartner. */
export function QueCambia({ cambio }: { cambio: Cambio }) {
  return (
    <Seccion id="que-cambia" etiqueta="El resultado" titulo="Qué cambia en tu negocio">
      <div className="grid gap-5 md:grid-cols-2">
        <motion.div {...aparecer} className="rounded-tarjeta border border-linea-fuerte p-7 sm:p-9">
          <h3 className="font-display text-2xl font-semibold tracking-tight text-text-secondary">Hoy</h3>
          <ul className="mt-6 space-y-5">
            {cambio.hoy.map((t) => (
              <li key={t} className="flex items-start gap-3 text-lg leading-snug text-text-secondary md:min-h-[52px]">
                <Minus size={20} className="mt-0.5 flex-shrink-0" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div {...aparecer} className="relative overflow-hidden rounded-tarjeta bg-noche-fondo p-7 sm:p-9">
          <LuzVioleta />
          <div className="relative">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-noche-texto">Con Bepartner</h3>
            <ul className="mt-6 space-y-5">
              {cambio.con.map((t) => (
                <li key={t} className="flex items-start gap-3 text-lg font-medium leading-snug text-noche-texto md:min-h-[52px]">
                  <Check size={20} className="mt-0.5 flex-shrink-0 text-violeta-300" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </Seccion>
  )
}

// Solo lo que la App hace hoy. El seguimiento de cada contacto va cuando esté el CRM (Guido, 23/12/2026).
const FUNCIONES_APP = [
  { icono: BarChart3, texto: 'Cuánto invertiste, cuántas consultas llegaron y cuánto costó cada una.' },
  { icono: Trophy, texto: 'Qué campañas funcionan mejor, por semana y por mes.' },
  { icono: Camera, texto: 'Qué grabar para tus redes cada semana.' },
]

/** La App de Bepartner con su propio espacio, sobre el fondo claro: lo oscuro queda en portada, casos y formulario (Guido, 30/12/2026). */
export function AppBepartner({ pagina }: { pagina: string }) {
  return (
    <section id="app" className="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-12">
          <div>
            <motion.div {...aparecer}>
              <div className="inline-flex items-center gap-2 rounded-full border border-linea-fuerte bg-surface-card px-3 py-1.5">
                <Cpu size={13} className="text-violeta-600" />
                <span className="section-label">La App de Bepartner</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-text-heading sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
                Tu publicidad, clara y en un solo lugar
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-text-secondary">
                Entrás cuando querés y ves cómo rinde tu inversión, sin esperar un reporte.
              </p>
            </motion.div>
            <div className="mt-8 space-y-4">
              {FUNCIONES_APP.map((f, i) => {
                const Icono = f.icono
                return (
                  <motion.div key={f.texto} {...aparecer} transition={{ ...aparecer.transition, delay: 0.1 + i * 0.05 }} className="flex gap-3">
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-linea bg-surface-card text-violeta-600">
                      <Icono size={17} strokeWidth={1.75} />
                    </span>
                    <p className="self-center font-medium text-text-primary">{f.texto}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
          <motion.div {...aparecer} transition={{ ...aparecer.transition, delay: 0.15 }} className="overflow-hidden rounded-tarjeta border border-noche-linea bg-noche-fondo shadow-[0_40px_80px_-40px_rgba(94,47,120,0.6)]">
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
        <motion.p {...aparecer} className="mt-10 text-center text-text-secondary">
          La App viene incluida cuando trabajás con nosotros.
        </motion.p>
        <Cierre ubicacion="App" pagina={pagina} />
      </div>
    </section>
  )
}
