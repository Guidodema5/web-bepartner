import type { UseFormRegister } from 'react-hook-form'
import { ETIQUETA_TRAMPA, TRAMPA_EN_LA_PAGINA } from '@/lib/formulario'
import { llegadaParaEnviar } from '@/lib/llegada'

// La trampa para robots que comparten los formularios de contacto (Guido, 18/12/2026): un campo que una persona no ve ni
// alcanza con el teclado. Si llega completo, es un robot. Nombre y etiqueta neutros, para que el autocompletado de una
// persona real no lo llene (ver lib/formulario).
// La casilla para aceptar el contacto se sacó el 29/12/2026 (Guido: genera fricción). La reemplaza el aviso que está
// debajo del botón (AvisoPrivacidad): el formulario manda `acepto_contacto: 'aviso'`, que quiere decir que lo mostró.
export type CamposDeCuidado = { ref_interna: string }

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function CuidadosFormulario({ register }: { register: UseFormRegister<any> }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0">
      <label>
        {ETIQUETA_TRAMPA}
        <input type="text" tabIndex={-1} autoComplete="off" {...register(TRAMPA_EN_LA_PAGINA)} />
      </label>
    </div>
  )
}

/** Lo que cada formulario le suma a sus datos antes de enviar. */
export function datosDeLaPagina(idEnvio: string) {
  return { id_envio: idEnvio, acepto_contacto: 'aviso', pagina: window.location.href.slice(0, 2000), referente: document.referrer.slice(0, 2000), llegada: llegadaParaEnviar() }
}

/** Número único del envío: uno por formulario abierto. Si se reintenta, es el mismo y no se duplica. */
export const nuevoIdDeEnvio = () => (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `w-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`)
