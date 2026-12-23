// Lo que comparten los formularios de contacto en el navegador. Sin nada del servidor: se puede usar en la página.

/**
 * Campo trampa para robots. En la página lleva un nombre y una etiqueta neutros a propósito: si se llamara "sitio web"
 * o parecido, el autocompletado del navegador de una persona real podría llenarlo y la tomaríamos por un robot.
 * Recién al enviar se pasa al nombre que esperan el servidor y el CRM ("sitio_web").
 */
export const TRAMPA_EN_LA_PAGINA = 'ref_interna'
export const TRAMPA_AL_ENVIAR = 'sitio_web'
export const ETIQUETA_TRAMPA = 'No completar'

/** Arma lo que se manda al servidor: los datos del formulario, con la trampa bajo su nombre de envío. */
export function paraEnviar<T extends Record<string, unknown>>(datos: T, extra: Record<string, unknown> = {}): Record<string, unknown> {
  const { [TRAMPA_EN_LA_PAGINA]: trampa, ...resto } = datos
  return { ...resto, ...extra, [TRAMPA_AL_ENVIAR]: typeof trampa === 'string' ? trampa : '' }
}
