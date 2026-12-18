/** Aviso chico debajo del botón de los formularios, con link a la política (el texto es TEXTO_CONSENTIMIENTO). */
export default function AvisoPrivacidad() {
  return (
    <p className="text-center text-xs leading-relaxed text-text-secondary">
      Al enviar, aceptás nuestra{' '}
      <a href="/privacidad" target="_blank" className="underline underline-offset-2 hover:text-text-heading">
        Política de privacidad
      </a>{' '}
      y que te contactemos por WhatsApp o mail.
    </p>
  )
}
