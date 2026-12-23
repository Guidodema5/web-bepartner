// De dónde llegó cada persona al sitio (Guido, 23/12/2026). Antes se leía la dirección al momento de enviar el
// formulario: si la persona tocaba un anuncio y después pasaba a otra página, o volvía a los días, se perdía el anuncio.
// Ahora se anota en su navegador la primera llegada y la que vale, y viajan con el formulario. No sale nada de acá hasta
// que la persona lo envía.
export type Llegada = { en: string; pagina: string; referente: string }
export type Memoria = { primera: Llegada; vale: Llegada }

export const CLAVE = 'bp_llegada'
/** Lo mismo que duran las cookies del píxel. */
export const DIAS = 90
const PARAMETROS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id', 'fbclid', 'gclid', 'gbraid', 'wbraid', 'campaign_id', 'adset_id', 'ad_id']
const NO_PAGO = /^(social|organic|organico|bio|link_in_bio|story|stories|historia|email|mail|referral|whatsapp|qr)$/i

const direccion = (t: string) => {
  try {
    return new URL(t)
  } catch {
    return null
  }
}
const sinWww = (h: string) => h.replace(/^www\./, '')

/** Se guarda solo lo que dice de dónde vino: el resto de la dirección no hace falta. */
export function armarLlegada(href: string, referente: string, ahora: Date): Llegada {
  const u = direccion(href)
  const limpia = u ? new URL(u.origin + u.pathname) : null
  if (u && limpia) PARAMETROS.forEach((k) => u.searchParams.get(k) && limpia.searchParams.set(k, u.searchParams.get(k)!.slice(0, 300)))
  const r = direccion(referente)
  return { en: ahora.toISOString(), pagina: (limpia?.href ?? '').slice(0, 1200), referente: r && u && sinWww(r.hostname) !== sinWww(u.hostname) ? (r.origin + r.pathname).slice(0, 300) : '' }
}

/** 2 = tocó un anuncio · 1 = vino de otro lado (Instagram, Google, un link) · 0 = entró directo o pasó de página. */
export function peso(l: Llegada): 0 | 1 | 2 {
  const p = direccion(l.pagina)?.searchParams
  const hay = (k: string) => Boolean(p?.get(k))
  const medio = p?.get('utm_medium') ?? ''
  if (['gclid', 'gbraid', 'wbraid', 'ad_id', 'adset_id', 'campaign_id'].some(hay) || /paid|^(cpc|ppc|cpm|ads?|display)$/i.test(medio)) return 2
  if (hay('utm_campaign') && hay('utm_source') && !NO_PAGO.test(medio)) return 2
  return PARAMETROS.some(hay) || l.referente ? 1 : 0
}

/** Vale el último anuncio que tocó. Sin anuncio, lo último que lo trajo. Entrar directo nunca borra lo anterior. */
export function anotar(antes: Memoria | null, nueva: Llegada): Memoria {
  const viva = (l: Llegada | undefined) => (l && Date.parse(nueva.en) - Date.parse(l.en) < DIAS * 86_400_000 ? l : null)
  const vale = viva(antes?.vale)
  const primera = viva(antes?.primera) ?? vale ?? nueva
  if (!vale) return { primera, vale: nueva }
  // Recargar la página del anuncio no es tocarlo otra vez.
  if (nueva.pagina === vale.pagina && !nueva.referente) return { primera, vale }
  return { primera, vale: peso(nueva) > 0 && peso(nueva) >= peso(vale) ? nueva : vale }
}

export function leerMemoria(t: string | null): Memoria | null {
  try {
    const m = JSON.parse(t ?? '') as Memoria
    const bien = (l?: Llegada) => typeof l?.pagina === 'string' && typeof l.referente === 'string' && !Number.isNaN(Date.parse(l.en))
    return bien(m?.primera) && bien(m?.vale) ? { primera: m.primera, vale: m.vale } : null
  } catch {
    return null
  }
}

let enMemoria: Memoria | null = null
let anotada = ''
/** Anota esta llegada (una vez por página abierta) y devuelve lo que se sabe. Si el navegador no deja guardar, sirve igual. */
export function registrarLlegada(): Memoria {
  let guardada = enMemoria
  try {
    guardada = leerMemoria(window.localStorage.getItem(CLAVE)) ?? enMemoria
  } catch {}
  if (guardada && anotada === window.location.href) return guardada
  anotada = window.location.href
  enMemoria = anotar(guardada, armarLlegada(window.location.href, document.referrer, new Date()))
  try {
    window.localStorage.setItem(CLAVE, JSON.stringify(enMemoria))
  } catch {}
  return enMemoria
}

const cookie = (n: string) => document.cookie.split('; ').find((c) => c.startsWith(`${n}=`))?.slice(n.length + 1)

/** Lo que viaja con el formulario. `fbc` y `fbp` los deja el píxel de Meta: con eso reconoce qué clic terminó en venta. */
export function llegadaParaEnviar() {
  const m = registrarLlegada()
  return { ...m.vale, ...(m.primera.en !== m.vale.en ? { primera: m.primera } : {}), fbc: cookie('_fbc'), fbp: cookie('_fbp') }
}
