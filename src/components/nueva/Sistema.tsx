'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { BarChart3, Camera, Check, Cpu, Gift, Megaphone, Minus, MonitorSmartphone, Trophy, Users } from 'lucide-react'
import { aparecer, Cierre, LuzVioleta, Seccion } from './Bloques'

export type Paso = { titulo: string; texto: string }
/** Lo que se pierde cada mes que sigue igual. Sin cifras inventadas (Guido, 23/12/2026). */
export type Costo = { titulo: string; items: string[] }
export type Cambio = { hoy: string[]; con: string[] }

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

      {/* El costo de oportunidad: qué pierde cada mes que sigue igual */}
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
    </Seccion>
  )
}

const ICONOS_PASOS = [Users, Gift, Megaphone, MonitorSmartphone]

const DURANTE = ['Te damos los guiones para tus videos.', 'Editamos los videos que grabás.', 'Mejoramos los anuncios todos los días.']
const DESPUES = [
  'Le damos un manual de ventas a tu equipo.',
  'Cada semana vemos qué pasó con las consultas.',
  'Encontramos dónde se pierden ventas y lo corregimos con vos.',
]

/**
 * El sistema (Guido, 23/12/2026): que se vea que no hacemos solo publicidad. Trabajamos antes (los 4 pilares, propios
 * de cada página), durante y después de cada consulta. Tres columnas parejas, una al lado de la otra (Guido, 30/12/2026).
 */
export function Sistema({ pasos }: { pasos: Paso[] }) {
  return (
    <Seccion
      id="sistema"
      ancho="max-w-6xl"
      etiqueta="Nuestro sistema"
      titulo="No hacemos solo publicidad. Trabajamos antes, durante y después."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        <Etapa cuando="Antes" titulo="Preparamos tu negocio para vender por internet">
          {pasos.map((p, i) => {
            const Icono = ICONOS_PASOS[i % ICONOS_PASOS.length]
            return (
              <Fila key={p.titulo} icono={<Icono size={20} strokeWidth={1.75} className="mt-0.5 flex-shrink-0 text-violeta-600" />}>
                <h4 className="text-[17px] font-semibold text-text-heading">{p.titulo}</h4>
                <p className="mt-0.5 text-[16px] leading-relaxed text-text-secondary">{p.texto}</p>
              </Fila>
            )
          })}
        </Etapa>
        <Etapa cuando="Durante" titulo="Hacemos tu publicidad" retraso={0.08}>
          <Lista items={DURANTE} />
        </Etapa>
        <Etapa cuando="Después" titulo="Seguimos hasta la venta" retraso={0.16}>
          <Lista items={DESPUES} />
        </Etapa>
      </div>
    </Seccion>
  )
}

/** Una columna. Las filas se reparten el alto, así las tres terminan a la misma altura sin huecos. */
function Etapa({ cuando, titulo, retraso = 0, children }: { cuando: string; titulo: string; retraso?: number; children: React.ReactNode }) {
  return (
    <motion.div {...aparecer} transition={{ ...aparecer.transition, delay: retraso }} className="tarjeta flex flex-col p-6 sm:p-7">
      <span className="self-start rounded-full bg-violeta-600 px-3.5 py-1 text-sm font-semibold text-white">{cuando}</span>
      <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-text-heading lg:min-h-[90px] xl:min-h-[60px]">{titulo}</h3>
      <ul className="mt-5 flex flex-1 flex-col">{children}</ul>
    </motion.div>
  )
}

function Fila({ icono, children }: { icono: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="flex flex-1 items-center gap-3 border-t border-linea py-4">
      <div className="flex items-start gap-3">
        {icono}
        <div>{children}</div>
      </div>
    </li>
  )
}

function Lista({ items }: { items: string[] }) {
  return items.map((t) => (
    <Fila key={t} icono={<Check size={20} className="mt-1 flex-shrink-0 text-violeta-600" />}>
      <p className="text-[17px] leading-relaxed text-text-primary">{t}</p>
    </Fila>
  ))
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
                Tu publicidad, clara y en un solo lugar
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-noche-suave">
                Entrás cuando querés y ves cómo rinde tu inversión, sin esperar un reporte.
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
