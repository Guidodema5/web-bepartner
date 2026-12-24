import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { firmar } from '@/lib/contacto'
import { TEXTO_CONTACTO } from '@/lib/legal'

// La ruta entera, con la planilla y el CRM de mentira. Datos inventados.
const PLANILLA = 'https://script.ejemplo.test/planilla'
const CRM = 'https://crm.ejemplo.test/api/entradas/clave_inventada_0123456789'
const SECRETO = 's'.repeat(64)
const REINTENTO = 'r'.repeat(64)

const bueno = {
  nombre: 'Persona Inventada',
  telefono: '+54 11 5555 0142',
  email: 'persona@ejemplo.test',
  url_tienda: '@negocio.inventado',
  facturacion: 'Mayorista o distribuidora',
  invierte_ads: 'menos_300usd',
  acepto_contacto: true,
  sitio_web: '',
  id_envio: 'envio-inventado-0001',
  pagina: 'https://bepartner.lat/empresas?utm_source=meta',
}

type Pedido = { url: string; headers: Record<string, string>; body: string }
let pedidos: Pedido[] = []
let crmResponde: () => Response | Promise<Response> = () => Response.json({ ok: true })
let planillaResponde: () => Response | Promise<Response> = () => Response.json({ ok: true })
let ip = 0

async function enviar(cuerpo: unknown, otraIp = true) {
  if (otraIp) ip++
  const { POST } = await import('./route')
  const r = await POST(new Request('https://bepartner.lat/api/contacto', { method: 'POST', headers: { 'content-type': 'application/json', 'x-real-ip': `203.0.113.${ip}` }, body: typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo) }))
  return { estado: r.status, cuerpo: (await r.json()) as Record<string, unknown> }
}
const aLaPlanilla = () => pedidos.filter((p) => p.url === PLANILLA).map((p) => JSON.parse(p.body) as Record<string, string>)
const alCrm = () => pedidos.filter((p) => p.url === CRM)

beforeEach(() => {
  vi.resetModules()
  pedidos = []
  crmResponde = () => Response.json({ ok: true })
  planillaResponde = () => Response.json({ ok: true })
  vi.stubEnv('SHEET_WEBHOOK_URL', PLANILLA)
  vi.stubEnv('CRM_ENTRADAS_URL', CRM)
  vi.stubEnv('CRM_ENTRADAS_SECRETO', SECRETO)
  vi.stubEnv('REINTENTO_SECRETO', REINTENTO)
  vi.spyOn(console, 'error').mockImplementation(() => {})
  vi.stubGlobal('fetch', async (url: string, init: { headers: Record<string, string>; body: string }) => {
    pedidos.push({ url: String(url), headers: init.headers, body: init.body })
    return String(url) === CRM ? crmResponde() : planillaResponde()
  })
})
afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('formulario de contacto: lo que guarda', () => {
  it('con todo bien: va firmado al CRM y a la planilla, con lo que la persona eligió y el texto', async () => {
    expect(await enviar(bueno)).toEqual({ estado: 200, cuerpo: { ok: true } })
    const [crm] = alCrm()
    expect(crm.headers['x-bepartner-firma']).toBe(firmar(SECRETO, Number(crm.headers['x-bepartner-hora']), crm.body))
    const envio = JSON.parse(crm.body)
    expect(envio).toMatchObject({ id_envio: 'envio-inventado-0001', contacto: { telefono: '+541155550142' }, consentimiento: { acepto: true, texto: TEXTO_CONTACTO }, pagina: bueno.pagina })
    expect(envio.remitente).toMatch(/^[0-9a-f]{32}$/)
    expect(crm.body).not.toContain('203.0.113')
    expect(aLaPlanilla()).toHaveLength(1)
    expect(aLaPlanilla()[0]).toMatchObject({ acepto_contacto: 'si', texto_contacto: TEXTO_CONTACTO, crm: 'ok', envio_crm: '', id_envio: 'envio-inventado-0001' })
  })

  it('las preguntas del closer van cada una a su columna y todas juntas en "desafio"; los números de otros países entran', async () => {
    expect((await enviar({ ...bueno, telefono: '+598 99 123 456', objetivo: 'Conseguir más clientes', capital: 'Más de USD 3.000', seccion: 'empresas' })).estado).toBe(200)
    expect(aLaPlanilla()[0]).toMatchObject({ telefono: 'https://wa.me/59899123456', objetivo: 'Conseguir más clientes', capital: 'Más de USD 3.000', pagina: 'empresas', urgencia: '' })
    expect(aLaPlanilla()[0].desafio).toContain('Conseguir más clientes')
    expect(JSON.parse(alCrm()[0].body).respuestas.map((r: { clave: string }) => r.clave)).toEqual(['facturacion', 'url_tienda', 'objetivo', 'invierte_ads', 'capital'])
  })

  it('teléfono incompleto: no se guarda en ningún lado y dice qué campo está mal', async () => {
    for (const telefono of ['+54 abc', '+54 5555 0142', '+54 11 5555']) {
      expect(await enviar({ ...bueno, telefono })).toEqual({ estado: 400, cuerpo: { ok: false, campos: ['telefono'] } })
    }
    expect(pedidos).toEqual([])
  })

  it('sin tildar la casilla: no se guarda en ningún lado', async () => {
    expect(await enviar({ ...bueno, acepto_contacto: false })).toEqual({ estado: 400, cuerpo: { ok: false, campos: ['acepto_contacto'] } })
    expect(await enviar({ ...bueno, acepto_contacto: undefined, acepto_privacidad: true })).toMatchObject({ estado: 400 })
    expect(pedidos).toEqual([])
  })

  it('robot (campo trampa completo): se le dice que sí, no va a la planilla y el CRM lo recibe marcado', async () => {
    expect(await enviar({ ...bueno, sitio_web: 'http://spam.test' })).toEqual({ estado: 200, cuerpo: { ok: true } })
    expect(aLaPlanilla()).toEqual([])
    expect(JSON.parse(alCrm()[0].body).sitio_web).toBe('http://spam.test')
  })

  it('demasiado grande o ilegible: se rechaza sin guardar', async () => {
    expect((await enviar({ ...bueno, nombre: 'x'.repeat(17_000) })).estado).toBe(413)
    expect((await enviar('esto no es un formulario')).estado).toBe(400)
    expect((await enviar('[1,2]')).estado).toBe(400)
    expect(pedidos).toEqual([])
  })

  it('límite de envíos: el sexto seguido del mismo lugar no pasa, y otro lugar sí', async () => {
    const estados: number[] = []
    ip++
    for (let i = 0; i < 7; i++) estados.push((await enviar({ ...bueno, id_envio: `envio-inventado-1${i}00` }, false)).estado)
    expect(estados).toEqual([200, 200, 200, 200, 200, 429, 429])
    expect(aLaPlanilla()).toHaveLength(5)
    expect((await enviar({ ...bueno, id_envio: 'envio-inventado-2000' })).estado).toBe(200)
  })
})

describe('formulario de contacto: si el CRM no responde', () => {
  it('la planilla guarda igual, y el envío queda pendiente con todo lo necesario para reintentar', async () => {
    crmResponde = () => {
      throw new Error('el CRM no responde')
    }
    expect(await enviar(bueno)).toEqual({ estado: 200, cuerpo: { ok: true } })
    expect(alCrm()).toHaveLength(2)
    const [fila] = aLaPlanilla()
    expect(fila.crm).toBe('pendiente')
    expect(JSON.parse(fila.envio_crm)).toMatchObject({ id_envio: 'envio-inventado-0001', contacto: { nombre: 'Persona Inventada' } })
  })

  it('lo mismo si el CRM contesta con un error pasajero o rechaza la firma', async () => {
    for (const estado of [500, 503, 403, 404]) {
      pedidos = []
      crmResponde = () => Response.json({ ok: false }, { status: estado })
      expect((await enviar({ ...bueno, id_envio: `envio-inventado-e${estado}` })).estado).toBe(200)
      expect(aLaPlanilla()[0].crm, String(estado)).toBe('pendiente')
    }
  })

  it('el reintento manda ese mismo envío, firmado de nuevo, y cuenta cómo quedó', async () => {
    crmResponde = () => Response.json({ ok: false }, { status: 503 })
    await enviar(bueno)
    const guardado = aLaPlanilla()[0].envio_crm
    pedidos = []
    crmResponde = () => Response.json({ ok: true, repetido: true })
    const { POST } = await import('./reintentar/route')
    const pedir = (secreto: string, envio: unknown) => POST(new Request('https://bepartner.lat/api/contacto/reintentar', { method: 'POST', headers: { 'content-type': 'application/json', 'x-reintento-secreto': secreto }, body: JSON.stringify({ envio }) }))

    const r = await pedir(REINTENTO, guardado)
    expect(await r.json()).toEqual({ ok: true, estado: 'ok' })
    expect(alCrm()).toHaveLength(1)
    expect(alCrm()[0].body).toBe(guardado)
    expect(alCrm()[0].headers['x-bepartner-firma']).toBe(firmar(SECRETO, Number(alCrm()[0].headers['x-bepartner-hora']), guardado))

    // Sin el secreto, nadie puede usar esa puerta para mandar cosas al CRM.
    pedidos = []
    expect((await pedir('otro'.repeat(16), guardado)).status).toBe(401)
    expect((await pedir('', guardado)).status).toBe(401)
    expect(pedidos).toEqual([])
    // Lo que no se puede leer no se reintenta más.
    expect(await (await pedir(REINTENTO, 'roto')).json()).toEqual({ ok: false, estado: 'fallo' })
  })

  it('si el CRM sigue caído, el reintento contesta "pendiente" para probar más tarde', async () => {
    crmResponde = () => Response.json({ ok: false }, { status: 503 })
    const { POST } = await import('./reintentar/route')
    const r = await POST(new Request('https://bepartner.lat/api/contacto/reintentar', { method: 'POST', headers: { 'x-reintento-secreto': REINTENTO }, body: JSON.stringify({ envio: '{"id_envio":"envio-inventado-0001"}' }) }))
    expect(await r.json()).toEqual({ ok: false, estado: 'pendiente' })
  })

  it('si falla la planilla pero el CRM lo tomó, el contacto no se pierde', async () => {
    planillaResponde = () => new Response('error', { status: 500 })
    expect(await enviar(bueno)).toEqual({ estado: 200, cuerpo: { ok: true } })
  })

  it('si no quedó en ningún lado, se avisa: la página ofrece escribir por WhatsApp', async () => {
    planillaResponde = () => new Response('error', { status: 500 })
    crmResponde = () => Response.json({ ok: false }, { status: 503 })
    expect((await enviar(bueno)).estado).toBe(502)
  })

  it('si el CRM dice que pasó su límite, se guarda igual en la planilla y la persona ve que salió bien', async () => {
    crmResponde = () => Response.json({ ok: false, apartado: true, error: 'Demasiados envíos. Quedó guardado para revisar' }, { status: 429 })
    expect(await enviar(bueno)).toEqual({ estado: 200, cuerpo: { ok: true } })
    // Una sola vez al CRM (allá ya quedó guardado aparte) y la fila en la planilla, sin nada para reintentar.
    expect(alCrm()).toHaveLength(1)
    expect(aLaPlanilla()).toHaveLength(1)
    expect(aLaPlanilla()[0]).toMatchObject({ nombre: 'Persona Inventada', crm: 'apartado', envio_crm: '', acepto_contacto: 'si' })
    // Y si justo falla la planilla, tampoco ve un error: el contacto quedó guardado en el CRM.
    planillaResponde = () => new Response('error', { status: 500 })
    expect(await enviar({ ...bueno, id_envio: 'envio-inventado-0009' })).toEqual({ estado: 200, cuerpo: { ok: true } })
  })
})

describe('formulario de contacto: con el CRM sin conectar', () => {
  it('sigue como siempre: guarda en la planilla y no le manda nada a nadie más', async () => {
    vi.stubEnv('CRM_ENTRADAS_URL', '')
    vi.stubEnv('CRM_ENTRADAS_SECRETO', '')
    expect(await enviar(bueno)).toEqual({ estado: 200, cuerpo: { ok: true } })
    expect(pedidos.map((p) => p.url)).toEqual([PLANILLA])
    expect(aLaPlanilla()[0]).toMatchObject({ crm: '', envio_crm: '', acepto_contacto: 'si' })
    // Y la trampa y la validación funcionan igual.
    pedidos = []
    expect((await enviar({ ...bueno, sitio_web: 'x' })).estado).toBe(200)
    expect((await enviar({ ...bueno, telefono: '+54 1' })).estado).toBe(400)
    expect(pedidos).toEqual([])
  })
})
