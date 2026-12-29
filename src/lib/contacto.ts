// Lo que hace el servidor con cada envío del formulario de contacto (app/api/contacto). Acá está la parte que decide,
// sin tocar la planilla ni la red, para poder probarla:
//   · revisar lo que llegó (teléfono completo, mail, aceptación de contacto elegida por la persona);
//   · la trampa para robots y el límite de envíos;
//   · armar el envío para el CRM, firmarlo y entender qué contestó.
import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto'
import { telefonoCompleto } from './telefono'
import { TEXTO_CONSENTIMIENTO, TEXTO_CONTACTO } from './legal'
import {
  AGENCIA_ANTES,
  CAMPOS_NUEVOS,
  CAPITAL,
  DECISOR,
  FACTURACION_HOY,
  FACTURACION_META,
  IMPEDIMENTO,
  INVERSION_ADS,
  INVERSION_ADS_EN_PESOS,
  OBJETIVO,
  PREGUNTA_DECISOR_QUIEN,
  PREGUNTA_PUNTUALIDAD,
  resumenRespuestas,
  SIN_TIPO,
  URGENCIA,
} from './preguntas'

/** Tamaño máximo de un envío. Es el mismo tope que pone el CRM. */
export const TAMANO_MAXIMO = 16 * 1024
/** Campo trampa: una persona no lo ve. Si viene con algo, lo completó un robot. Mismo nombre que espera el CRM. */
export const CAMPO_TRAMPA = 'sitio_web'

/** Las preguntas tal como las ve la persona. Así viajan al CRM, cada una con su respuesta. */
type Campo = 'facturacion' | 'url_tienda' | 'invierte_ads' | (typeof CAMPOS_NUEVOS)[number]
export const PREGUNTAS: { clave: Campo; pregunta: string }[] = [
  { clave: 'facturacion', pregunta: '¿Qué tipo de negocio tenés?' },
  { clave: 'url_tienda', pregunta: 'Instagram de tu negocio' },
  ...[OBJETIVO, FACTURACION_HOY].map((p) => ({ clave: p.id as Campo, pregunta: p.pregunta })),
  { clave: 'invierte_ads', pregunta: INVERSION_ADS.pregunta },
  ...[AGENCIA_ANTES, FACTURACION_META, IMPEDIMENTO, URGENCIA, CAPITAL].map((p) => ({ clave: p.id as Campo, pregunta: p.pregunta })),
  { clave: 'decisor', pregunta: DECISOR.pregunta },
  { clave: 'decisor_quien', pregunta: PREGUNTA_DECISOR_QUIEN },
  { clave: 'puntualidad', pregunta: PREGUNTA_PUNTUALIDAD },
]
export const INVERSION: Record<string, string> = {
  ...INVERSION_ADS_EN_PESOS,
  ...Object.fromEntries(INVERSION_ADS.opciones.map((o) => [o.valor, o.texto])),
}

const texto = (v: unknown, max = 2000) => (typeof v === 'string' || typeof v === 'number' ? String(v).trim().slice(0, max) : '')

export type Contacto = {
  idEnvio: string
  nombre: string
  email: string
  telefono: string
  url_tienda: string
  facturacion: string
  invierte_ads: string
  /** Las preguntas del closer (lib/preguntas). Vacía = no la contestó. */
  respuestas: Record<(typeof CAMPOS_NUEVOS)[number], string>
  /** El nombre corto de la página, para la planilla. */
  seccion: string
  /**
   * Si aceptó que la contactemos, y el texto exacto que vio: el aviso debajo del botón ('aviso') o la casilla que hubo
   * hasta el 29/12/2026 (true). Si no llega ninguno de los dos, no aceptó: nunca se da por hecho.
   */
  aceptoContacto: boolean
  textoContacto: string
  pagina: string
  referente: string
  /** Cómo llegó al sitio: el anuncio que tocó, aunque haya sido días antes (lib/llegada). */
  llegada: LlegadaRecibida | null
}
type Paso = { en: string; pagina: string; referente: string }
export type LlegadaRecibida = Paso & { primera?: Paso; fbc?: string; fbp?: string }

export type Revision = { ok: true; contacto: Contacto } | { ok: false; campos: string[] }

export function cayoEnLaTrampa(cuerpo: Record<string, unknown>): boolean {
  const v = cuerpo[CAMPO_TRAMPA]
  return typeof v === 'string' ? v.trim().length > 0 : v != null && v !== false
}

/** El número único del envío. Lo arma el navegador una vez por formulario: reintentar no duplica. */
export function numeroDeEnvio(v: unknown): string {
  const t = texto(v, 100)
  return /^[A-Za-z0-9_.:-]{8,100}$/.test(t) ? t : randomUUID()
}

/** Es un dato de más: si llega mal, el contacto se guarda igual y sin él. */
export function leerLlegada(v: unknown): LlegadaRecibida | null {
  const paso = (x: unknown): Paso | null => {
    const o = (x ?? {}) as Record<string, unknown>
    const p = { en: texto(o.en, 40), pagina: texto(o.pagina, 1200), referente: texto(o.referente, 300) }
    return p.pagina && !Number.isNaN(Date.parse(p.en)) ? p : null
  }
  const vale = paso(v)
  if (!vale) return null
  const o = v as Record<string, unknown>
  const primera = paso(o.primera)
  const fbc = texto(o.fbc, 700)
  const fbp = texto(o.fbp, 100)
  return { ...vale, ...(primera ? { primera } : {}), ...(fbc ? { fbc } : {}), ...(fbp ? { fbp } : {}) }
}

const textoAceptado = (v: unknown) => (v === 'aviso' ? TEXTO_CONSENTIMIENTO : v === true ? TEXTO_CONTACTO : '')

export function revisar(cuerpo: Record<string, unknown>): Revision {
  const campos: string[] = []
  const nombre = texto(cuerpo.nombre, 120)
  const email = texto(cuerpo.email, 200).toLowerCase()
  const telefono = telefonoCompleto(texto(cuerpo.telefono, 40))
  if (!nombre) campos.push('nombre')
  if (!telefono) campos.push('telefono')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) campos.push('email')
  if (campos.length) return { ok: false, campos }
  return {
    ok: true,
    contacto: {
      idEnvio: numeroDeEnvio(cuerpo.id_envio),
      nombre,
      email,
      telefono: telefono!,
      url_tienda: texto(cuerpo.url_tienda, 300),
      facturacion: texto(cuerpo.facturacion, 120),
      invierte_ads: texto(cuerpo.invierte_ads, 40),
      respuestas: Object.fromEntries(CAMPOS_NUEVOS.map((k) => [k, texto(cuerpo[k], 500)])) as Contacto['respuestas'],
      seccion: texto(cuerpo.seccion, 120),
      aceptoContacto: !!textoAceptado(cuerpo.acepto_contacto),
      textoContacto: textoAceptado(cuerpo.acepto_contacto),
      pagina: texto(cuerpo.pagina),
      referente: texto(cuerpo.referente),
      llegada: leerLlegada(cuerpo.llegada),
    },
  }
}

// ───────────────────────── Límite de envíos ─────────────────────────

/**
 * Límite de envíos en la memoria del servidor: por quien envía y en total. Frena a quien manda muchos seguidos.
 * No es el límite fuerte: Vercel puede tener varias copias del servidor, cada una con su cuenta. El fuerte lo pone
 * el CRM, que cuenta en su base (por formulario y por quien envía).
 */
export function crearLimite(o = { porRemitente: 5, total: 120, ventanaMs: 10 * 60_000, maxRemitentes: 5000 }) {
  const porQuien = new Map<string, number[]>()
  let todos: number[] = []
  return function pasa(quien: string, ahora = Date.now()): boolean {
    const desde = ahora - o.ventanaMs
    todos = todos.filter((t) => t > desde)
    if (porQuien.size > o.maxRemitentes) {
      porQuien.forEach((v, k) => {
        if (!v.some((t) => t > desde)) porQuien.delete(k)
      })
      if (porQuien.size > o.maxRemitentes) porQuien.clear()
    }
    const suyos = (porQuien.get(quien) ?? []).filter((t) => t > desde)
    if (suyos.length >= o.porRemitente || todos.length >= o.total) {
      porQuien.set(quien, suyos)
      return false
    }
    suyos.push(ahora)
    todos.push(ahora)
    porQuien.set(quien, suyos)
    return true
  }
}

// ───────────────────────── Envío al CRM ─────────────────────────

const hmac = (clave: string, t: string) => createHmac('sha256', clave).update(t).digest('hex')

/** Huella de quien envía, para que el CRM pueda contar. La dirección IP no sale nunca de acá. */
export const huella = (secreto: string, ip: string) => hmac(secreto, `remitente:${ip}`).slice(0, 32)

/** La firma que espera el CRM: la hora (en segundos) y el cuerpo exacto, con el secreto de este formulario. */
export function firmar(secreto: string, hora: number, cuerpo: string): string {
  return hmac(secreto, `${hora}.${cuerpo}`)
}

/** El envío con la forma que lee el CRM (crm-bepartner, src/domain/entrada.ts). */
export function armarEnvio(c: Contacto, o: { ahora: Date; remitente?: string; trampa?: string }): Record<string, unknown> {
  const valor = (clave: Campo) => (clave === 'invierte_ads' ? (INVERSION[c.invierte_ads] ?? c.invierte_ads) : clave === 'facturacion' || clave === 'url_tienda' ? c[clave] : c.respuestas[clave])
  const respuestas = PREGUNTAS.map((p) => ({ ...p, respuesta: valor(p.clave) })).filter((r) => r.respuesta && r.respuesta !== SIN_TIPO)
  const fecha = o.ahora.toISOString()
  return {
    id_envio: c.idEnvio,
    enviado_en: fecha,
    formulario: 'contacto',
    ...(c.pagina ? { pagina: c.pagina } : {}),
    ...(c.referente ? { referente: c.referente } : {}),
    ...(c.llegada ? { llegada: c.llegada } : {}),
    contacto: { nombre: c.nombre, telefono: c.telefono, email: c.email },
    respuestas,
    consentimiento: { acepto: c.aceptoContacto, texto: c.textoContacto, fecha },
    ...(o.remitente ? { remitente: o.remitente } : {}),
    ...(o.trampa ? { [CAMPO_TRAMPA]: o.trampa.slice(0, 200) } : {}),
  }
}

/**
 * Qué pasó con el envío en el CRM:
 *   ok          entró (o ya había entrado: repetido no duplica).
 *   apartado    el CRM lo guardó aparte para que el equipo lo revise. No se reintenta.
 *   limite      pasó el límite de envíos del CRM. Quedó guardado aparte allá. No se reintenta.
 *   pendiente   el CRM no respondió o respondió con un error pasajero: se reintenta más tarde.
 *   fallo       el CRM lo rechazó y reintentar no lo arregla (por ejemplo, demasiado grande).
 */
export type EstadoCrm = 'ok' | 'apartado' | 'limite' | 'pendiente' | 'fallo'

export function leerRespuesta(estado: number, cuerpo: { ok?: unknown; apartado?: unknown } | null): EstadoCrm {
  if (estado === 200 && cuerpo?.ok === true) return 'ok'
  if (cuerpo?.apartado === true) return estado === 429 ? 'limite' : 'apartado'
  if (estado === 400 || estado === 413) return 'fallo'
  // 403 (firma), 404 (formulario), 429 sin guardar, 5xx: algo de configuración o pasajero. Se reintenta.
  return 'pendiente'
}

export type Pedir = (url: string, init: { method: 'POST'; headers: Record<string, string>; body: string; signal: AbortSignal }) => Promise<{ status: number; json: () => Promise<unknown> }>

/** Manda un envío al CRM, firmado. Un segundo intento corto si el primero no llegó. Nunca tira error. */
export async function enviarAlCrm(
  cuerpo: string,
  o: { url: string; secreto: string; pedir?: Pedir; ahora?: () => number; intentos?: number; esperaMs?: number },
): Promise<EstadoCrm> {
  const pedir = o.pedir ?? (fetch as unknown as Pedir)
  let estado: EstadoCrm = 'pendiente'
  for (let i = 0; i < (o.intentos ?? 2); i++) {
    const hora = Math.floor((o.ahora?.() ?? Date.now()) / 1000)
    try {
      const r = await pedir(o.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-bepartner-hora': String(hora), 'x-bepartner-firma': firmar(o.secreto, hora, cuerpo) },
        body: cuerpo,
        signal: AbortSignal.timeout(o.esperaMs ?? 4000),
      })
      estado = leerRespuesta(r.status, (await r.json().catch(() => null)) as { ok?: unknown; apartado?: unknown } | null)
    } catch {
      estado = 'pendiente'
    }
    if (estado !== 'pendiente') return estado
  }
  return estado
}

/** Dónde está el CRM. Sin estas dos variables la web sigue como siempre: guarda en la planilla y nada más. */
export function crmConfigurado(env: Record<string, string | undefined> = process.env): { url: string; secreto: string } | null {
  const url = env.CRM_ENTRADAS_URL?.trim() ?? ''
  const secreto = env.CRM_ENTRADAS_SECRETO?.trim() ?? ''
  // https siempre; http solo para probar en la propia compu.
  return /^(https:\/\/[^\s/]+|http:\/\/localhost:\d+)\/api\/entradas\/[A-Za-z0-9_-]{16,100}$/.test(url) && secreto.length >= 32 ? { url, secreto } : null
}

/** Compara dos secretos sin dar pistas por el tiempo que tarda. */
export function mismoSecreto(a: string, b: string): boolean {
  const x = createHmac('sha256', 'comparar').update(a).digest()
  const y = createHmac('sha256', 'comparar').update(b).digest()
  return a.length >= 32 && timingSafeEqual(x, y)
}

// ───────────────────────── Fila de la planilla ─────────────────────────

/** Link para escribirle por WhatsApp con un clic. Los celulares argentinos llevan el 9 después del 54. */
export function linkWhatsApp(telefono: string): string {
  const n = telefono.replace(/\D/g, '')
  return n.startsWith('54') && n.length === 12 ? `https://wa.me/549${n.slice(2)}` : `https://wa.me/${n}`
}

// El apóstrofo hace que la planilla guarde el valor como texto: no pierde el + ni los ceros y no interpreta fórmulas.
export const comoTexto = (valor: string) => (/^[=+\-@0-9]/.test(valor) ? `'${valor}` : valor)

export function armarFila(c: Contacto, o: { fecha: string; crm: EstadoCrm | ''; envio: string }): Record<string, string> {
  const fila: Record<string, string> = {
    fecha: o.fecha,
    nombre: c.nombre,
    email: c.email,
    telefono: linkWhatsApp(c.telefono),
    url_tienda: c.url_tienda,
    facturacion: c.facturacion,
    invierte_ads: c.invierte_ads,
    // Todas juntas, para leerlas de un vistazo, y además cada una en su columna.
    desafio: resumenRespuestas(c.respuestas),
    pagina: c.seccion,
    ...c.respuestas,
    // Calificado = ya invierte en anuncios.
    calificado: c.invierte_ads && c.invierte_ads !== 'todavia_no' ? 'si' : 'no',
    acepto_privacidad: 'si',
    texto_aceptado: TEXTO_CONSENTIMIENTO,
    acepto_contacto: c.aceptoContacto ? 'si' : 'no',
    texto_contacto: c.textoContacto,
    id_envio: c.idEnvio,
    crm: o.crm,
    // El envío exacto se guarda solo mientras está pendiente: es lo que se vuelve a mandar al CRM.
    envio_crm: o.crm === 'pendiente' ? o.envio : '',
  }
  return Object.fromEntries(Object.entries(fila).map(([k, v]) => [k, comoTexto(v)]))
}
