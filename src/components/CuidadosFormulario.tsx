import type { UseFormRegister } from 'react-hook-form'
import { ETIQUETA_TRAMPA, TRAMPA_EN_LA_PAGINA } from '@/lib/formulario'
import { TEXTO_CONTACTO } from '@/lib/legal'
import { llegadaParaEnviar } from '@/lib/llegada'

// Dos cuidados que comparten los formularios de contacto (Guido, 18/12/2026):
//   · la casilla para aceptar el contacto: nunca viene marcada, la tilda la persona. Sin tildar no se envía;
//   · la trampa para robots: un campo que una persona no ve ni alcanza con el teclado. Si llega completo, es un robot.
//     Nombre y etiqueta neutros, para que el autocompletado de una persona real no lo llene (ver lib/formulario).
export type CamposDeCuidado = { acepto_contacto: boolean; ref_interna: string }

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function CuidadosFormulario({ register, error }: { register: UseFormRegister<any>; error?: string }) {
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0">
        <label>
          {ETIQUETA_TRAMPA}
          <input type="text" tabIndex={-1} autoComplete="off" {...register(TRAMPA_EN_LA_PAGINA)} />
        </label>
      </div>
      <div>
        <label className="flex cursor-pointer items-start gap-2.5 text-left text-sm leading-snug text-text-secondary">
          <input
            type="checkbox"
            {...register('acepto_contacto', { required: 'Tildá la casilla para que podamos escribirte' })}
            className="mt-0.5 h-4 w-4 shrink-0 accent-violeta-500"
          />
          <span>{TEXTO_CONTACTO}</span>
        </label>
        {error && <span className="mt-1 block text-xs text-status-negative">{error}</span>}
      </div>
    </>
  )
}

/** Lo que cada formulario le suma a sus datos antes de enviar. */
export function datosDeLaPagina(idEnvio: string) {
  return { id_envio: idEnvio, pagina: window.location.href.slice(0, 2000), referente: document.referrer.slice(0, 2000), llegada: llegadaParaEnviar() }
}

/** Número único del envío: uno por formulario abierto. Si se reintenta, es el mismo y no se duplica. */
export const nuevoIdDeEnvio = () => (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `w-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`)
