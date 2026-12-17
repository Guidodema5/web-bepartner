'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Check, X, Minus } from 'lucide-react'
import { aparecer, Botones, Cierre, Seccion } from './Bloques'

const entrar = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const, delay },
})

/**
 * Arriba de todo, igual en las 3 páginas (Guido, 17/12/2026, con la referencia de la página de BYF): a la izquierda a
 * quién le habla, la promesa con el deseo resaltado, los botones y los logos; a la derecha, chica y como una pegatina,
 * la foto de la charla para Coldwell Banker. `video`: lugar previsto para el video de ventas; mientras no haya, no se
 * muestra nada.
 */
export function Portada({
  aQuien,
  titulo,
  bajada,
  pagina,
  video,
}: {
  aQuien: string
  titulo: React.ReactNode
  bajada: string
  pagina: string
  video?: string
}) {
  return (
    <section className="relative overflow-hidden bg-noche-fondo px-4 pb-16 pt-32 sm:px-6 lg:px-8 lg:pb-24 lg:pt-40">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 45%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 45%, black, transparent)',
        }}
      />
      <div className="pointer-events-none absolute bottom-[-320px] left-1/2 h-[640px] w-[1100px] -translate-x-1/2 rounded-full bg-brand-violet opacity-40 blur-[140px]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_320px] lg:gap-16">
        <div className="min-w-0">
          <motion.p
            {...entrar(0)}
            className="inline-flex items-center gap-2 rounded-full border border-noche-linea-fuerte bg-white/[0.03] px-4 py-2 text-[15px] font-medium text-noche-texto"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-violeta-300" />
            {aQuien}
          </motion.p>

          <motion.h1
            {...entrar(0.08)}
            className="mt-8 font-display text-[40px] font-semibold leading-[1.04] tracking-[-0.035em] text-noche-texto sm:text-[58px] lg:text-[68px]"
          >
            {titulo}
          </motion.h1>

          <motion.p {...entrar(0.16)} className="mt-6 max-w-xl text-lg leading-relaxed text-noche-suave sm:text-xl">
            {bajada}
          </motion.p>

          {video && (
            <motion.div {...entrar(0.2)} className="mt-9 aspect-video max-w-2xl overflow-hidden rounded-tarjeta border border-noche-linea-fuerte">
              <video src={video} controls playsInline className="h-full w-full object-cover" />
            </motion.div>
          )}

          <motion.div {...entrar(0.24)} className="mt-9">
            <Botones ubicacion="Portada" pagina={pagina} grande centrado={false} noche />
          </motion.div>

          <motion.div {...entrar(0.36)} className="mt-12">
            <p className="section-label-noche">Trabajamos con</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-4 sm:gap-x-10">
              <span className="relative h-8 w-32 sm:h-9 sm:w-36">
                <Image src="/images/logo-derentas.svg" alt="deRentas" fill sizes="144px" className="object-contain object-left" priority />
              </span>
              <span className="relative h-10 w-32 sm:h-11 sm:w-40">
                <Image src="/images/logo-paracasa.png" alt="Para Casa" fill sizes="160px" className="object-contain object-left" priority />
              </span>
            </div>
          </motion.div>
        </div>

        {/* La charla para Coldwell Banker, chica, como una pegatina */}
        <motion.figure
          initial={{ opacity: 0, y: 20, rotate: 0 }}
          animate={{ opacity: 1, y: 0, rotate: 3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="mx-auto w-full max-w-[280px] rounded-2xl bg-white p-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] lg:max-w-none"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src="/images/guido-coldwell-banker.webp"
              alt="Guido Demaria, fundador de Bepartner, dando una charla al equipo de Coldwell Banker Wings"
              fill
              priority
              sizes="320px"
              className="object-cover object-[75%_35%]"
            />
          </div>
          <figcaption className="px-2 pb-2 pt-4">
            <p className="text-sm text-text-secondary">Charla para el equipo de</p>
            <span className="relative mt-2 block h-6 w-44">
              <Image src="/images/logo-coldwell-banker.svg" alt="Coldwell Banker" fill sizes="176px" className="object-contain object-left brightness-0" />
            </span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  )
}

/** Tarjetas con una frase cada una. `icono`: check (lo bueno), x (lo que no), guion (dolores). */
export function Tarjetas({ items, icono = 'check', columnas = 2 }: { items: string[]; icono?: 'check' | 'x' | 'guion'; columnas?: 2 | 3 | 4 }) {
  const Icono = icono === 'check' ? Check : icono === 'x' ? X : Minus
  const color = icono === 'check' ? 'text-violeta-600' : icono === 'x' ? 'text-status-negative' : 'text-violeta-400'
  const cols = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' }[columnas]
  return (
    <ul className={`grid gap-4 ${cols}`}>
      {items.map((t, i) => (
        <motion.li
          key={t}
          {...aparecer}
          transition={{ ...aparecer.transition, delay: i * 0.05 }}
          className="tarjeta flex items-start gap-3 p-6 text-[17px] leading-relaxed text-text-primary"
        >
          <Icono size={20} className={`mt-1 flex-shrink-0 ${color}`} />
          <span>{t}</span>
        </motion.li>
      ))}
    </ul>
  )
}

/** "Así funciona nuestro sistema" (Guido, 17/12/2026): cuatro líneas por su beneficio, con la App al lado. */
export function QueHacemos({ titulo, pasos, pagina }: { titulo: string; pasos: string[]; pagina: string }) {
  return (
    <Seccion id="que-hacemos" etiqueta="Nuestro sistema" titulo={titulo} ancho="max-w-6xl">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
        <ol className="space-y-4">
          {pasos.map((p, i) => (
            <motion.li key={p} {...aparecer} transition={{ ...aparecer.transition, delay: i * 0.06 }} className="tarjeta flex items-start gap-4 p-5">
              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-brand-violet font-mono text-sm font-semibold text-white">
                {i + 1}
              </span>
              <span className="self-center text-[17px] leading-relaxed text-text-primary">{p}</span>
            </motion.li>
          ))}
        </ol>
        <motion.figure {...aparecer} className="tarjeta overflow-hidden p-3 sm:p-4">
          <Image
            src="/images/app-leads-ejemplo.png"
            alt="App de Bepartner con datos de ejemplo: inversión, clientes calificados y costo por contacto por campaña y por mes"
            width={2640}
            height={1280}
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="h-auto w-full rounded-xl"
          />
          <figcaption className="mt-3 text-center text-sm text-text-secondary">La App de Bepartner: tus números, de la consulta a la venta.</figcaption>
        </motion.figure>
      </div>
      <Cierre ubicacion="Que hacemos" pagina={pagina} />
    </Seccion>
  )
}

/** Una frase grande que cierra la sección de dolores: lo que se pierde por no hacer nada. */
export function LoQuePerdes({ texto, pagina }: { texto: string; pagina: string }) {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <motion.div {...aparecer} className="mx-auto max-w-3xl text-center">
        <span className="section-label text-violeta-600">Lo que te estás perdiendo</span>
        <p className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight text-text-heading sm:text-3xl lg:text-4xl">{texto}</p>
      </motion.div>
      <Cierre ubicacion="Lo que te perdes" pagina={pagina} />
    </section>
  )
}
