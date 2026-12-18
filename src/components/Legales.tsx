import { TITULAR, CUIT } from '@/lib/legal'

/** Línea chica del pie con el titular y los links a las páginas legales (Guido, 18/12/2026). */
export default function Legales({ className = '' }: { className?: string }) {
  return (
    <p className={`text-xs leading-relaxed opacity-80 ${className}`}>
      Bepartner es un nombre comercial de {TITULAR} · CUIT {CUIT} ·{' '}
      <a href="/privacidad" className="underline-offset-2 hover:underline">Política de privacidad</a> ·{' '}
      <a href="/terminos" className="underline-offset-2 hover:underline">Términos</a>
    </p>
  )
}
