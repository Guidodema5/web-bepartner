'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Check, X, Minus } from 'lucide-react'
import { aparecer, Botones } from './Bloques'

const entrar = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const, delay },
})

/**
 * Arriba de todo, igual en las 3 páginas: a la izquierda a quién le habla, la promesa con el deseo resaltado, los
 * botones y los logos; a la derecha, la foto grande de Guido exponiendo con los números de Bepartner (Guido,
 * 30/12/2026). `video`: lugar previsto para el video de ventas; mientras no haya, no se muestra nada.
 */
export function Portada({
  aQuien,
  titulo,
  bajada,
  pagina,
  video,
  charla,
}: {
  aQuien: string
  titulo: React.ReactNode
  bajada: string
  pagina: string
  video?: string
  /** Nombra la charla para Coldwell Banker debajo de la foto: solo en inmobiliarias (Guido, 30/12/2026). */
  charla?: boolean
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

      <div className="relative mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_500px]">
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

        <FotoConNumeros charla={charla} />
      </div>
    </section>
  )
}

const NUMEROS = [
  { numero: '+100K', texto: 'USD en pauta publicitaria' },
  { numero: '+6 años', texto: 'de experiencia como agencia' },
]

/** Guido exponiendo, con la inversión y los años sobre la foto. */
function FotoConNumeros({ charla }: { charla?: boolean }) {
  return (
    <motion.div {...entrar(0.3)} className="relative mx-auto w-full max-w-[520px]">
      <div className="pointer-events-none absolute -inset-6 rounded-[40px] bg-brand-violet/40 blur-3xl" />
      <div className="relative aspect-square overflow-hidden rounded-[28px] ring-1 ring-white/15">
        <Image
          src="/images/guido-coldwell-banker.webp"
          alt={`Guido Demaria, fundador de Bepartner, ${charla ? 'dando una charla al equipo de Coldwell Banker Wings' : 'exponiendo ante un equipo comercial'}`}
          fill
          priority
          sizes="(min-width: 1280px) 500px, (min-width: 1024px) 420px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-noche-fondo/70 to-transparent" />
      </div>
      {/* La charla en su propia placa, separada de los números (Guido, 30/12/2026) */}
      {charla && (
        <div className="relative mx-auto -mt-9 flex w-fit max-w-[92%] flex-wrap items-center justify-center gap-x-4 gap-y-1.5 rounded-2xl bg-white px-5 py-4 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)]">
          <p className="text-sm text-text-secondary sm:text-[15px]">Charla para el equipo de</p>
          <span className="relative block h-6 w-44">
            <Image src="/images/logo-coldwell-banker.svg" alt="Coldwell Banker" fill sizes="176px" className="object-contain brightness-0" />
          </span>
        </div>
      )}
      <div
        className={`relative mx-4 rounded-2xl border border-noche-linea-fuerte bg-noche-superficie shadow-[0_24px_50px_-16px_rgba(0,0,0,0.9)] sm:mx-8 ${charla ? 'mt-5' : '-mt-14'}`}
      >
        <dl className="grid grid-cols-2 divide-x divide-noche-linea-fuerte py-5">
          {NUMEROS.map((n) => (
            <div key={n.texto} className="flex flex-col-reverse justify-end px-3 text-center">
              <dt className="mt-1 text-sm leading-snug text-noche-suave sm:text-[15px]">{n.texto}</dt>
              <dd className="whitespace-nowrap font-display text-3xl font-semibold tracking-tight text-violeta-200 sm:text-[40px] sm:leading-tight">{n.numero}</dd>
            </div>
          ))}
        </dl>
      </div>
    </motion.div>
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
