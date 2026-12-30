'use client'

import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { Truck, Gem } from 'lucide-react'
import { CASOS, type Caso } from './datos'
import { aparecer, Cierre, Seccion } from './Bloques'

// Casos con el mismo formato que la web publicada (Guido, 17/12/2026: "dejalo como está"): tarjeta oscura con el logo
// a la izquierda, a qué se dedica y qué cambió a la derecha, y abajo los números grandes de antes y hoy.
// La charla para Coldwell Banker está en la portada de las 3 páginas, así que acá no se repite.

const ICONOS: Record<string, typeof Truck> = { repuestos: Truck, joyeria: Gem }

// Los mismos casos en las 3 páginas (Guido, 23/12/2026); deRentas siempre primero.
const CASOS_DE_EXITO = ['derentas', 'repuestos', 'joyeria', 'paracasa']

export default function Casos({
  ids = CASOS_DE_EXITO,
  pagina,
  titulo = 'Dependían de lo tradicional. Hoy sus clientes les llegan por internet.',
}: {
  ids?: string[]
  pagina: string
  titulo?: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const visto = useInView(ref, { once: true, amount: 0.2 })
  useEffect(() => {
    if (visto && typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'ViewContent', { content_name: 'Casos', pagina })
    }
  }, [visto, pagina])

  const casos = ids.map((id) => CASOS[id]).filter(Boolean)

  return (
    <Seccion id="casos" oscura etiqueta="Casos de éxito" titulo={titulo}>
      <div ref={ref} className="space-y-6">
        {casos.map((c, i) => (
          <TarjetaCaso key={`${c.id}-${i}`} caso={c} />
        ))}
      </div>
      <MasCasos />
      <Cierre ubicacion="Casos" pagina={pagina} noche />
    </Seccion>
  )
}

export function TarjetaCaso({ caso }: { caso: Caso }) {
  const Icono = ICONOS[caso.id]
  const n = caso.numeros
  const columnas = n ? [n.antes && { ...n.antes, rotulo: n.antes.cuando, cuando: 'Antes' }, n.hoy && { ...n.hoy, rotulo: n.hoy.cuando, cuando: 'Hoy' }, n.extra && { ...n.extra, rotulo: n.extra.cuando, cuando: 'Además' }].filter(Boolean) : []
  return (
    <motion.article {...aparecer} className="tarjeta-noche overflow-hidden">
      <div className="grid md:grid-cols-[300px_1fr]">
        <div className="flex items-center justify-center border-b border-noche-linea bg-noche-superficie-2 p-8 md:border-b-0 md:border-r">
          {caso.foto ? (
            <div className="relative h-36 w-36 overflow-hidden rounded-full">
              <Image src={caso.foto} alt={caso.nombre} fill sizes="144px" className="object-cover" />
            </div>
          ) : caso.logo ? (
            caso.logoPlaca ? (
              <div className="rounded-2xl bg-white p-4">
                <div className="relative h-28 w-44">
                  <Image src={caso.logo} alt={caso.nombre} fill sizes="176px" className="object-contain" />
                </div>
              </div>
            ) : (
              <div className="relative h-20 w-56">
                <Image src={caso.logo} alt={caso.nombre} fill sizes="224px" className={`object-contain ${caso.logoClase ?? ''}`} />
              </div>
            )
          ) : (
            <div className="flex flex-col items-center gap-3 text-center">
              {Icono && (
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-noche-linea-fuerte bg-noche-superficie-3 text-violeta-300">
                  <Icono size={26} strokeWidth={1.6} />
                </span>
              )}
              <p className="font-display text-lg font-semibold leading-snug text-noche-texto">{caso.nombre}</p>
            </div>
          )}
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-sm text-noche-suave">
            {caso.nombre} · {caso.rubro}
          </p>
          <p className="mt-3 text-lg leading-relaxed text-noche-texto">{caso.texto}</p>
          {caso.hicimos && (
            <p className="mt-4 text-[15px] text-noche-suave">
              <span className="font-medium text-violeta-200">Qué hicimos:</span> {caso.hicimos}
            </p>
          )}
          {caso.nota && <p className="mt-2 text-sm text-violeta-300">{caso.nota}</p>}
        </div>
      </div>

      {columnas.length > 0 && (
        <div className={`grid border-t border-noche-linea ${columnas.length === 3 ? 'sm:grid-cols-3' : columnas.length === 2 ? 'sm:grid-cols-2' : ''}`}>
          {columnas.map((x, i) =>
            x ? (
              <div
                key={x.cuando}
                className={`p-6 sm:p-8 ${x.cuando === 'Hoy' ? 'bg-brand-violet/15' : ''} ${
                  i < columnas.length - 1 ? 'border-b border-noche-linea sm:border-b-0 sm:border-r' : ''
                }`}
              >
                <p className="section-label-noche">{x.rotulo ?? x.cuando}</p>
                <p
                  className={`mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl ${
                    x.cuando === 'Antes' ? 'text-noche-suave' : 'text-violeta-200'
                  }`}
                >
                  {x.numero}
                </p>
                <p className="mt-1 text-[15px] text-noche-suave">{x.detalle}</p>
              </div>
            ) : null,
          )}
        </div>
      )}
    </motion.article>
  )
}

/** Debajo de los casos (Guido, 17/12/2026): que se vea que no son solo estos, sino más de 48 negocios. */
function MasCasos() {
  return (
    <motion.div
      {...aparecer}
      className="mt-6 flex flex-col items-center gap-4 rounded-tarjeta border border-dashed border-noche-linea-fuerte px-6 py-8 text-center sm:flex-row sm:gap-8 sm:px-10 sm:text-left"
    >
      <p className="font-display text-6xl font-semibold tracking-tight text-violeta-200 sm:text-7xl">+48</p>
      <div>
        <p className="font-display text-2xl font-semibold tracking-tight text-noche-texto">negocios más ya trabajaron con nosotros</p>
        <p className="mt-1 text-[17px] text-noche-suave">De distintos rubros y de todo el país, que hoy venden más con nuestro sistema.</p>
      </div>
    </motion.div>
  )
}
