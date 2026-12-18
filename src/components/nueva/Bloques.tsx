'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { medir, IconoWhatsApp, WHATSAPP_URL } from '../Llamado'
import Navbar from '../Navbar'
import Legales from '@/components/Legales'

// Piezas compartidas de las páginas nuevas (Booking Funnel): cada sección termina con los dos botones, y todos los
// botones llevan al formulario (#contacto) o a WhatsApp. Ninguno dice "gratis". Se vende una llamada para ver si
// podemos trabajar juntos, no un diagnóstico ni una auditoría (Guido, 17/12/2026).
// Colores (Guido, 17/12/2026): portada, casos de éxito y formulario en el violeta oscuro de siempre; el resto, un solo
// fondo lavanda liso.

export const aparecer = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.5, ease: 'easeOut' as const },
}

/** Botón al formulario + WhatsApp. `ubicacion` va al píxel para saber qué botón se tocó. */
export function Botones({
  ubicacion,
  pagina,
  texto = 'Quiero coordinar una llamada',
  grande = false,
  centrado = true,
  noche = false,
}: {
  ubicacion: string
  pagina: string
  texto?: string
  grande?: boolean
  centrado?: boolean
  noche?: boolean
}) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${centrado ? 'justify-center' : ''}`}>
      <a
        href="#contacto"
        onClick={() => medir('ClicAuditoria', { ubicacion, pagina })}
        className={`btn-primary gap-2 ${grande ? 'px-8 py-4 text-base' : 'text-[15px]'}`}
      >
        {texto} <ArrowRight size={18} />
      </a>
      <BotonWhatsApp ubicacion={ubicacion} pagina={pagina} grande={grande} noche={noche} />
    </div>
  )
}

export function BotonWhatsApp({ ubicacion, pagina, grande = false, noche = false }: { ubicacion: string; pagina: string; grande?: boolean; noche?: boolean }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => medir('Contact', { content_name: 'WhatsApp', ubicacion, pagina }, true)}
      className={`${noche ? 'btn-noche' : 'btn-secondary'} gap-2 ${grande ? 'px-6 py-4 text-base' : 'text-[15px]'}`}
    >
      <IconoWhatsApp className="h-[18px] w-[18px] text-[#25d366]" /> WhatsApp
    </a>
  )
}

/** Cierre de sección: los dos botones, con su animación. */
export function Cierre({ ubicacion, pagina, noche = false }: { ubicacion: string; pagina: string; noche?: boolean }) {
  return (
    <motion.div {...aparecer} className="mt-12">
      <Botones ubicacion={ubicacion} pagina={pagina} noche={noche} />
    </motion.div>
  )
}

/** Luz violeta de fondo de las secciones oscuras, la misma de la portada. */
export function LuzVioleta() {
  return <div className="pointer-events-none absolute bottom-[-320px] left-1/2 h-[640px] w-[1100px] -translate-x-1/2 rounded-full bg-brand-violet opacity-35 blur-[140px]" />
}

/**
 * Sección con su etiqueta y su título, que anuncian lo que viene. Fondo lavanda liso; `oscura` usa el violeta oscuro de
 * la portada (Guido, 17/12/2026: solo en casos de éxito y formulario).
 */
export function Seccion({
  id,
  oscura = false,
  etiqueta,
  titulo,
  bajada,
  ancho = 'max-w-5xl',
  children,
}: {
  id?: string
  oscura?: boolean
  etiqueta?: string
  titulo: React.ReactNode
  bajada?: React.ReactNode
  ancho?: string
  children?: React.ReactNode
}) {
  return (
    <section id={id} className={`relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24 ${oscura ? 'overflow-hidden bg-noche-fondo' : ''}`}>
      {oscura && <LuzVioleta />}
      <div className={`relative mx-auto ${ancho}`}>
        <motion.div {...aparecer} className="mx-auto mb-10 max-w-3xl text-center">
          {etiqueta && <span className={oscura ? 'section-label-noche' : 'section-label text-violeta-600'}>{etiqueta}</span>}
          <h2
            className={`mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[44px] lg:leading-[1.1] ${
              oscura ? 'text-noche-texto' : 'text-text-heading'
            }`}
          >
            {titulo}
          </h2>
          {bajada && <p className={`mt-4 text-lg leading-relaxed ${oscura ? 'text-noche-suave' : 'text-text-secondary'}`}>{bajada}</p>}
        </motion.div>
        {children}
      </div>
    </section>
  )
}

/** El deseo de la promesa, resaltado en violeta. */
export function Resaltado({ children }: { children: React.ReactNode }) {
  return <span className="bg-gradient-to-r from-violeta-500 via-violeta-600 to-violeta-700 bg-clip-text text-transparent">{children}</span>
}

function Logo({ claro = false }: { claro?: boolean }) {
  return (
    <div className="relative h-10 w-[150px] overflow-hidden sm:h-12 sm:w-[190px]">
      <Image src="/logo-white.png" alt="Bepartner" fill className={`scale-[2.2] object-contain ${claro ? '' : 'brightness-0'}`} priority />
    </div>
  )
}

/** Cabecera igual a la de la web publicada (Guido, 17/12/2026): logo, secciones, Instagram y Acceso clientes. */
export function Cabecera(_: { pagina: string }) {
  return (
    <Navbar
      inicio="#"
      links={[
        { label: 'Casos de éxito', href: '#casos' },
        { label: 'Contacto', href: '#contacto' },
      ]}
    />
  )
}

/** Pie sin links a otras páginas ni redes: en las páginas de los anuncios no hay por dónde irse. */
export function Pie() {
  return (
    <footer className="border-t border-linea px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <Logo />
        <p className="text-sm text-text-secondary">© {new Date().getFullYear()} Bepartner. Clientes calificados con publicidad digital.</p>
      </div>
      <Legales className="mx-auto mt-4 max-w-6xl text-center text-text-secondary sm:text-left" />
    </footer>
  )
}

/** WhatsApp flotante, medido como el resto de los botones. */
export function WhatsAppFlotante({ pagina }: { pagina: string }) {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => medir('Contact', { content_name: 'WhatsApp', ubicacion: 'Flotante', pagina }, true)}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg transition-shadow hover:shadow-xl"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Escribinos por WhatsApp"
    >
      <IconoWhatsApp className="h-7 w-7" />
    </motion.a>
  )
}
