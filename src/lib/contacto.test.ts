import { describe, expect, it } from 'vitest'
import { armarEnvio, armarFila, cayoEnLaTrampa, crearLimite, crmConfigurado, enviarAlCrm, firmar, leerRespuesta, mismoSecreto, revisar, type Pedir } from './contacto'
import { TEXTO_CONSENTIMIENTO, TEXTO_CONTACTO } from './legal'

// Todos los datos son inventados.
const bueno = {
  nombre: 'Persona Inventada',
  telefono: '+54 11 5555 0142',
  email: 'Persona@Ejemplo.test',
  url_tienda: '@negocio.inventado',
  facturacion: 'Mayorista o distribuidora',
  invierte_ads: 'menos_300usd',
  objetivo: 'Conseguir más clientes',
  facturacion_mes: 'De USD 5.000 a 30.000',
  agencia_antes: 'No',
  facturacion_meta: 'De USD 30.000 a 100.000',
  impedimento: 'No sé cómo crecer',
  urgencia: 'Ya mismo',
  capital: 'Más de USD 3.000',
  decisor: 'Sí',
  decisor_quien: 'Mi socia inventada',
  puntualidad: 'no',
  seccion: 'empresas',
  acepto_contacto: true,
  sitio_web: '',
  id_envio: 'envio-inventado-0001',
  pagina: 'https://bepartner.lat/empresas?utm_source=meta&utm_campaign=prueba&fbclid=abc',
  referente: 'https://l.instagram.com/',
}
const secreto = 's'.repeat(64)
const crm = { url: 'https://crm.ejemplo.test/api/entradas/clave_inventada_0123456789', secreto }

describe('lo que llega del formulario', () => {
  it('con todo bien, queda listo para guardar', () => {
    const r = revisar(bueno)
    expect(r.ok && r.contacto).toMatchObject({ nombre: 'Persona Inventada', telefono: '+541155550142', email: 'persona@ejemplo.test', aceptoContacto: true, idEnvio: 'envio-inventado-0001' })
  })

  it('el teléfono se controla en el servidor, aunque el navegador lo haya dejado pasar', () => {
    for (const telefono of ['abc', '+54 5555', '', '+54 11 1111 1111']) expect(revisar({ ...bueno, telefono })).toEqual({ ok: false, campos: ['telefono'] })
  })

  it('si no llega que vio el aviso, se guarda igual, pero la aceptación nunca se da por hecha', () => {
    for (const acepto_contacto of [false, undefined, 'true', 'si', 1]) {
      const r = revisar({ ...bueno, acepto_contacto, acepto_privacidad: true })
      expect(r.ok && r.contacto.aceptoContacto).toBe(false)
      if (!r.ok) throw new Error('no se guardó')
      expect(armarEnvio(r.contacto, { ahora: new Date() }).consentimiento).toMatchObject({ acepto: false, texto: '' })
      expect(armarFila(r.contacto, { fecha: '', crm: 'ok', envio: '' })).toMatchObject({ acepto_contacto: 'no', texto_contacto: '' })
    }
  })

  it('con el aviso debajo del botón, queda la aceptación con el texto exacto', () => {
    const r = revisar({ ...bueno, acepto_contacto: 'aviso' })
    if (!r.ok) throw new Error('no se guardó')
    expect(armarEnvio(r.contacto, { ahora: new Date() }).consentimiento).toMatchObject({ acepto: true, texto: TEXTO_CONSENTIMIENTO })
    expect(armarFila(r.contacto, { fecha: '', crm: 'ok', envio: '' })).toMatchObject({ acepto_contacto: 'si', texto_contacto: TEXTO_CONSENTIMIENTO })
  })

  it('dice todos los campos que están mal', () => {
    expect(revisar({})).toEqual({ ok: false, campos: ['nombre', 'telefono', 'email'] })
    expect(revisar({ ...bueno, email: 'sin-arroba' })).toEqual({ ok: false, campos: ['email'] })
  })

  it('si el envío no trae su número, se le pone uno', () => {
    const r = revisar({ ...bueno, id_envio: 'x y' })
    expect(r.ok && r.contacto.idEnvio).toMatch(/^[0-9a-f-]{36}$/)
  })
})

describe('trampa para robots', () => {
  it('el campo que una persona no ve, completo = robot', () => {
    expect(cayoEnLaTrampa({ ...bueno, sitio_web: 'http://spam.test' })).toBe(true)
    expect(cayoEnLaTrampa({ ...bueno, sitio_web: '  ' })).toBe(false)
    expect(cayoEnLaTrampa(bueno)).toBe(false)
    expect(cayoEnLaTrampa({ nombre: 'x' })).toBe(false)
  })
})

describe('límite de envíos', () => {
  it('frena al que manda muchos seguidos, sin frenar a los demás', () => {
    const pasa = crearLimite({ porRemitente: 3, total: 100, ventanaMs: 60_000, maxRemitentes: 100 })
    expect([1, 2, 3, 4, 5].map(() => pasa('uno', 1000))).toEqual([true, true, true, false, false])
    expect(pasa('otro', 1000)).toBe(true)
  })

  it('pasado el tiempo, vuelve a dejar pasar', () => {
    const pasa = crearLimite({ porRemitente: 1, total: 100, ventanaMs: 60_000, maxRemitentes: 100 })
    expect(pasa('uno', 1000)).toBe(true)
    expect(pasa('uno', 30_000)).toBe(false)
    expect(pasa('uno', 62_000)).toBe(true)
  })

  it('también hay un tope total, por si llegan de muchos lados a la vez', () => {
    const pasa = crearLimite({ porRemitente: 5, total: 10, ventanaMs: 60_000, maxRemitentes: 100 })
    const r = Array.from({ length: 300 }, (_, i) => pasa(`robot-${i}`, 1000))
    expect(r.filter(Boolean)).toHaveLength(10)
  })
})

describe('envío al CRM', () => {
  const contacto = (() => {
    const r = revisar(bueno)
    if (!r.ok) throw new Error('datos de prueba mal')
    return r.contacto
  })()
  const ahora = new Date('2026-12-18T15:04:05.000Z')

  it('lleva cada pregunta como la vio la persona, la página y lo que eligió en la casilla con su texto', () => {
    expect(armarEnvio(contacto, { ahora, remitente: 'huella' })).toEqual({
      id_envio: 'envio-inventado-0001',
      enviado_en: '2026-12-18T15:04:05.000Z',
      formulario: 'contacto',
      pagina: bueno.pagina,
      referente: bueno.referente,
      contacto: { nombre: 'Persona Inventada', telefono: '+541155550142', email: 'persona@ejemplo.test' },
      respuestas: [
        { clave: 'facturacion', pregunta: '¿Qué tipo de negocio tenés?', respuesta: 'Mayorista o distribuidora' },
        { clave: 'url_tienda', pregunta: 'Instagram de tu negocio', respuesta: '@negocio.inventado' },
        { clave: 'objetivo', pregunta: '¿Cuál es tu objetivo principal hoy?', respuesta: 'Conseguir más clientes' },
        { clave: 'facturacion_mes', pregunta: '¿Cuánto factura tu negocio por mes?', respuesta: 'De USD 5.000 a 30.000' },
        { clave: 'invierte_ads', pregunta: '¿Cuánto invertís hoy por mes en anuncios?', respuesta: 'Menos de USD 300' },
        { clave: 'agencia_antes', pregunta: '¿Trabajaste antes con una agencia?', respuesta: 'No' },
        { clave: 'facturacion_meta', pregunta: '¿Cuánto querés facturar por mes de acá a tres meses?', respuesta: 'De USD 30.000 a 100.000' },
        { clave: 'impedimento', pregunta: '¿Qué te impide hoy llegar a ese objetivo?', respuesta: 'No sé cómo crecer' },
        { clave: 'urgencia', pregunta: '¿Qué tan pronto lo querés resolver?', respuesta: 'Ya mismo' },
        { clave: 'capital', pregunta: '¿Cuánto capital tenés disponible para invertir si te podemos ayudar a crecer?', respuesta: 'Más de USD 3.000' },
        { clave: 'decisor', pregunta: 'Si decidís empezar a trabajar con nosotros, ¿hay alguien más que tenga que estar para tomar la decisión?', respuesta: 'Sí' },
        { clave: 'decisor_quien', pregunta: '¿Quién?', respuesta: 'Mi socia inventada' },
        { clave: 'puntualidad', pregunta: '¿Hay algo que te impida estar puntual en la reunión?', respuesta: 'no' },
      ],
      consentimiento: { acepto: true, texto: TEXTO_CONTACTO, fecha: '2026-12-18T15:04:05.000Z' },
      remitente: 'huella',
    })
  })

  it('lleva el anuncio que tocó aunque haya sido otro día y en otra página; si ese dato llega mal, el contacto entra igual', () => {
    const paso = { en: '2026-12-16T10:00:00.000Z', pagina: 'https://bepartner.lat/?utm_source=meta&utm_campaign=x', referente: 'https://l.instagram.com/' }
    const con = (llegada: unknown) => {
      const r = revisar({ ...bueno, llegada })
      if (!r.ok) throw new Error('datos de prueba mal')
      return armarEnvio(r.contacto, { ahora })
    }
    expect(con({ ...paso, primera: paso, fbc: 'fb.1.1797000000000.abc', fbp: 'fb.1.1797000000000.123', otra: 'cosa' }).llegada).toEqual({ ...paso, primera: paso, fbc: 'fb.1.1797000000000.abc', fbp: 'fb.1.1797000000000.123' })
    for (const mal of [undefined, null, 'x', 7, {}, { ...paso, en: 'ayer' }]) expect(con(mal)).not.toHaveProperty('llegada')
  })

  it('si entró por la portada, no manda un tipo de negocio que nadie eligió', () => {
    const envio = armarEnvio({ ...contacto, facturacion: 'Sin especificar (entró por la portada)' }, { ahora }) as { respuestas: { clave: string }[] }
    expect(envio.respuestas.map((r) => r.clave)).not.toContain('facturacion')
  })

  it('la firma es la que espera el CRM (mismo resultado que crm-bepartner, tests/contrato-web.test.ts)', () => {
    expect(firmar(secreto, 1797600000, '{"id_envio":"contrato-0001"}')).toBe('3824b5c7b118b88a3bde90d4be8efe7a24a194eb8d8c9595ae109e2906c699ff')
  })

  it('entiende lo que contesta el CRM', () => {
    expect(leerRespuesta(200, { ok: true })).toBe('ok')
    expect(leerRespuesta(200, { ok: true, repetido: true } as never)).toBe('ok')
    expect(leerRespuesta(429, { ok: false, apartado: true })).toBe('limite')
    expect(leerRespuesta(422, { ok: false, apartado: true })).toBe('apartado')
    expect(leerRespuesta(409, { ok: false, apartado: true })).toBe('apartado')
    expect(leerRespuesta(413, { ok: false })).toBe('fallo')
    for (const e of [403, 404, 429, 500, 502, 503]) expect(leerRespuesta(e, { ok: false }), String(e)).toBe('pendiente')
    expect(leerRespuesta(200, null)).toBe('pendiente')
  })

  it('manda firmado, con la hora, y el cuerpo exacto', async () => {
    const pedidos: { url: string; headers: Record<string, string>; body: string }[] = []
    const pedir: Pedir = async (url, init) => {
      pedidos.push({ url, headers: init.headers, body: init.body })
      return { status: 200, json: async () => ({ ok: true }) }
    }
    expect(await enviarAlCrm('{"a":1}', { ...crm, pedir, ahora: () => 1797600000_000 })).toBe('ok')
    expect(pedidos).toHaveLength(1)
    expect(pedidos[0].url).toBe(crm.url)
    expect(pedidos[0].headers['x-bepartner-hora']).toBe('1797600000')
    expect(pedidos[0].headers['x-bepartner-firma']).toBe(firmar(secreto, 1797600000, '{"a":1}'))
    expect(pedidos[0].body).toBe('{"a":1}')
  })

  it('si el CRM no responde, prueba una vez más y después lo deja pendiente, sin romper', async () => {
    let veces = 0
    const caido: Pedir = async () => {
      veces++
      throw new Error('sin respuesta')
    }
    expect(await enviarAlCrm('{}', { ...crm, pedir: caido })).toBe('pendiente')
    expect(veces).toBe(2)

    let n = 0
    const seLevanta: Pedir = async () => (++n === 1 ? { status: 503, json: async () => ({ ok: false }) } : { status: 200, json: async () => ({ ok: true }) })
    expect(await enviarAlCrm('{}', { ...crm, pedir: seLevanta })).toBe('ok')
  })

  it('lo que el CRM guardó aparte no se vuelve a mandar', async () => {
    let veces = 0
    const pedir: Pedir = async () => {
      veces++
      return { status: 422, json: async () => ({ ok: false, apartado: true }) }
    }
    expect(await enviarAlCrm('{}', { ...crm, pedir })).toBe('apartado')
    expect(veces).toBe(1)
  })

  it('sin las dos variables bien cargadas, el CRM no está conectado', () => {
    expect(crmConfigurado({})).toBeNull()
    expect(crmConfigurado({ CRM_ENTRADAS_URL: crm.url })).toBeNull()
    expect(crmConfigurado({ CRM_ENTRADAS_URL: crm.url, CRM_ENTRADAS_SECRETO: 'corto' })).toBeNull()
    expect(crmConfigurado({ CRM_ENTRADAS_URL: 'http://crm.ejemplo.test/api/entradas/clave_inventada_0123456789', CRM_ENTRADAS_SECRETO: secreto })).toBeNull()
    expect(crmConfigurado({ CRM_ENTRADAS_URL: crm.url, CRM_ENTRADAS_SECRETO: secreto })).toEqual(crm)
  })

  it('compara secretos sin aceptar vacíos ni parecidos', () => {
    expect(mismoSecreto(secreto, secreto)).toBe(true)
    expect(mismoSecreto(secreto, secreto.slice(1) + 'x')).toBe(false)
    expect(mismoSecreto('', '')).toBe(false)
  })
})

describe('fila de la planilla', () => {
  const r = revisar(bueno)
  if (!r.ok) throw new Error('datos de prueba mal')
  it('guarda lo que la persona eligió, el texto exacto y cómo quedó en el CRM', () => {
    const fila = armarFila(r.contacto, { fecha: '18/12/2026, 12:04:05', crm: 'ok', envio: '{"x":1}' })
    expect(fila).toMatchObject({ acepto_contacto: 'si', texto_contacto: TEXTO_CONTACTO, crm: 'ok', envio_crm: '', id_envio: 'envio-inventado-0001', calificado: 'si' })
    expect(fila.telefono).toBe('https://wa.me/5491155550142')
  })
  it('el envío queda guardado solo mientras está pendiente', () => {
    expect(armarFila(r.contacto, { fecha: 'x', crm: 'pendiente', envio: '{"x":1}' }).envio_crm).toBe('{"x":1}')
    expect(armarFila(r.contacto, { fecha: 'x', crm: '', envio: '{"x":1}' })).toMatchObject({ crm: '', envio_crm: '' })
  })
  it('nada se interpreta como fórmula', () => {
    const malo = revisar({ ...bueno, nombre: '=IMPORTXML("http://malo.test")' })
    expect(malo.ok && armarFila(malo.contacto, { fecha: 'x', crm: '', envio: '' }).nombre.startsWith("'=")).toBe(true)
  })
})
