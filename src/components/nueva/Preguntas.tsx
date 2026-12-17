'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import type { Pregunta } from './datos'
import { aparecer, Cierre, Seccion } from './Bloques'

// Preguntas frecuentes, sacadas de las objeciones reales. Cierra con los dos botones: formulario y WhatsApp.
export default function Preguntas({ preguntas, pagina }: { preguntas: Pregunta[]; pagina: string }) {
  const [abierta, setAbierta] = useState<number | null>(null)
  return (
    <Seccion id="preguntas" etiqueta="Preguntas frecuentes" titulo="Lo que más nos preguntan" ancho="max-w-3xl">
      <motion.div {...aparecer} className="tarjeta px-6">
        {preguntas.map((p, i) => {
          const abierto = abierta === i
          return (
            <div key={p.pregunta} className="border-b border-linea last:border-b-0">
              <button onClick={() => setAbierta(abierto ? null : i)} className="flex w-full items-center justify-between py-5 text-left">
                <span className="pr-4 text-[17px] font-medium text-text-heading">{p.pregunta}</span>
                <motion.span animate={{ rotate: abierto ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0">
                  <ChevronDown size={20} className="text-text-secondary" />
                </motion.span>
              </button>
              <motion.div
                initial={false}
                animate={{ height: abierto ? 'auto' : 0, opacity: abierto ? 1 : 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
                aria-hidden={!abierto}
              >
                <p className="pb-5 text-text-secondary">{p.respuesta}</p>
              </motion.div>
            </div>
          )
        })}
      </motion.div>
      <Cierre ubicacion="Preguntas" pagina={pagina} />
    </Seccion>
  )
}
