'use client'

import { useEffect, useState } from 'react'
import { IconoWhatsApp, medir, WHATSAPP_URL } from '../Llamado'

const DESDE: Record<string, string> = { Empresas: ' para mayoristas, distribuidores y fábricas', Inmobiliario: ' para inmobiliarias' }

/**
 * Logo de WhatsApp flotando abajo a la derecha, para consultas al número de la agencia (Guido, 30/12/2026). En el celular
 * se esconde mientras el formulario está en pantalla, para no tapar los campos ni el botón de enviar.
 */
export default function WhatsAppFlotante({ pagina }: { pagina: string }) {
  const [enFormulario, setEnFormulario] = useState(false)

  useEffect(() => {
    const formulario = document.getElementById('contacto')
    if (!formulario) return
    const observador = new IntersectionObserver(([e]) => setEnFormulario(e.isIntersecting), { rootMargin: '0px 0px -25% 0px' })
    observador.observe(formulario)
    return () => observador.disconnect()
  }, [])

  const mensaje = `Hola, vi la página de Bepartner${DESDE[pagina] ?? ''} y quiero hacer una consulta.`
  return (
    <a
      href={`${WHATSAPP_URL}?text=${encodeURIComponent(mensaje)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      onClick={() => medir('Contact', { ubicacion: 'WhatsApp flotante', pagina }, true)}
      className={`fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-8px_rgba(0,0,0,0.45)] transition duration-200 hover:scale-105 sm:bottom-6 sm:right-6 sm:h-[60px] sm:w-[60px] ${
        enFormulario ? 'max-sm:pointer-events-none max-sm:invisible max-sm:opacity-0' : ''
      }`}
    >
      <IconoWhatsApp className="h-7 w-7 sm:h-8 sm:w-8" />
    </a>
  )
}
