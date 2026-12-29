import { AVISO_CONTACTO } from '@/lib/legal'

/** Aviso debajo del botón de los formularios, con link a la política (el texto completo es TEXTO_CONSENTIMIENTO). */
export default function AvisoPrivacidad() {
  return (
    <p className="text-center text-xs leading-relaxed text-text-secondary">
      {AVISO_CONTACTO}
      <a href="/privacidad" target="_blank" className="underline underline-offset-2 hover:text-text-heading">
        Política de privacidad
      </a>
      .
    </p>
  )
}
