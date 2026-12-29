'use client'

import { useRef, useState } from 'react'
import { Play } from 'lucide-react'

// Video de Guido para ver antes de la reunión (29/12/2026). Está en el propio sitio, sin YouTube ni otro servicio de
// terceros: por eso la política de privacidad no cambia. No se descarga nada hasta que la persona toca el botón.
export type DatosVideo = { archivo: string; portada: string; titulo: string; duracion: string }

export default function VideoPrevio({ video }: { video: DatosVideo }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [empezo, setEmpezo] = useState(false)

  return (
    <div className="relative mx-auto mt-8 max-w-4xl text-center">
      <span className="section-label-noche">Falta un paso</span>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-noche-texto sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
        {video.titulo}
      </h2>
      <div className="relative mt-8 aspect-[1920/1206] overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-white/15">
        <video
          ref={ref}
          src={video.archivo}
          poster={video.portada}
          controls={empezo}
          preload="none"
          playsInline
          onPlay={() => setEmpezo(true)}
          className="h-full w-full"
        />
        {!empezo && (
          <button
            type="button"
            onClick={() => {
              setEmpezo(true)
              ref.current?.play().catch(() => {})
            }}
            aria-label={`Ver el video (${video.duracion})`}
            className="group absolute inset-0 flex items-end justify-center pb-[6%]"
          >
            <span className="inline-flex items-center gap-3 rounded-full bg-brand-violet px-6 py-3 text-base font-semibold text-white shadow-xl transition-transform group-hover:scale-105 sm:px-8 sm:py-4 sm:text-lg">
              <Play size={22} fill="currentColor" />
              Ver el video ({video.duracion})
            </span>
          </button>
        )}
      </div>
    </div>
  )
}
