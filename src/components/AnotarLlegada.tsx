'use client'

import { useEffect } from 'react'
import { registrarLlegada } from '@/lib/llegada'

/** Anota de dónde llegó la persona (lib/llegada). No muestra nada. */
export default function AnotarLlegada() {
  useEffect(() => {
    registrarLlegada()
  }, [])
  return null
}
