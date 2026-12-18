import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'
import { describe, expect, it } from 'vitest'

// El script de la planilla, corrido acá con una planilla de mentira (en Google no se puede probar solo).
const codigo = readFileSync(fileURLToPath(new URL('./apps-script-contactos.gs', import.meta.url)), 'utf8')

const AHORA = Date.parse('2026-12-18T15:00:00.000Z')
const haceHoras = (h: number) => new Date(AHORA - h * 3600_000).toISOString()

function planilla(respuesta: (envio: string) => { estado?: string } | Error, propiedades: Record<string, string> = { REINTENTO_URL: 'https://bepartner.lat/api/contacto/reintentar', REINTENTO_SECRETO: 'r'.repeat(64) }) {
  const reloj = { ahora: AHORA }
  const mails: { para: string; asunto: string; cuerpo: string }[] = []
  // El script ve este reloj en lugar del de verdad.
  class Fecha extends Date {
    constructor(...a: unknown[]) {
      if (a.length) super(...(a as [string]))
      else super(reloj.ahora)
    }
  }
  const filas: string[][] = [Array(16).fill('titulo')]
  const pedidos: { url: string; secreto: string; envio: string }[] = []
  const hoja = {
    appendRow: (f: string[]) => filas.push(f),
    getLastRow: () => filas.length,
    getRange: (fila: number, col: number, alto = 1, ancho = 1) => ({
      getValues: () => filas.slice(fila - 1, fila - 1 + alto).map((f) => f.slice(col - 1, col - 1 + ancho)),
      setValue: (v: string) => (filas[fila - 1][col - 1] = v),
    }),
  }
  const mundo = vm.createContext({
    SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheets: () => [hoja] }) },
    ContentService: { createTextOutput: (t: string) => ({ setMimeType: () => t }), MimeType: { JSON: 'json' } },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k: string) => propiedades[k] ?? null, setProperty: (k: string, v: string) => (propiedades[k] = v) }) },
    Session: { getEffectiveUser: () => ({ getEmail: () => 'duenio@ejemplo.test' }) },
    MailApp: { sendEmail: (para: string, asunto: string, cuerpo: string) => mails.push({ para, asunto, cuerpo }) },
    Date: Fecha,
    UrlFetchApp: {
      fetch: (url: string, o: { headers: Record<string, string>; payload: string }) => {
        const envio = JSON.parse(o.payload).envio as string
        pedidos.push({ url, secreto: o.headers['x-reintento-secreto'], envio })
        const r = respuesta(envio)
        if (r instanceof Error) throw r
        return { getContentText: () => JSON.stringify(r) }
      },
    },
  })
  vm.runInContext(`${codigo}\nthis.doPost = doPost; this.reintentarPendientes = reintentarPendientes; this.COLUMNAS = COLUMNAS;`, mundo)
  const m = mundo as unknown as { doPost: (e: unknown) => unknown; reintentarPendientes: () => number; COLUMNAS: string[] }
  const guardar = (datos: Record<string, string>) => m.doPost({ postData: { contents: JSON.stringify(datos) } })
  const columna = (nombre: string) => filas.slice(1).map((f) => f[m.COLUMNAS.indexOf(nombre)])
  return { ...m, filas, pedidos, guardar, columna, mails, reloj, propiedades }
}

describe('script de la planilla', () => {
  it('guarda cada dato en su columna, con las cinco nuevas al final', () => {
    const p = planilla(() => ({ estado: 'ok' }))
    p.guardar({ fecha: 'hoy', nombre: 'Persona Inventada', acepto_contacto: 'si', texto_contacto: 'texto', id_envio: 'envio-1', crm: 'pendiente', envio_crm: '{"a":1}' })
    expect(p.COLUMNAS.slice(-5)).toEqual(['acepto_contacto', 'texto_contacto', 'id_envio', 'crm', 'envio_crm'])
    expect(p.filas[1]).toHaveLength(16)
    expect(p.filas[1].slice(-5)).toEqual(['si', 'texto', 'envio-1', 'pendiente', '{"a":1}'])
  })

  it('reintenta solo lo pendiente; cuando entra al CRM lo marca y vacía el envío guardado', () => {
    const p = planilla(() => ({ estado: 'ok' }))
    p.guardar({ nombre: 'Ya entró', crm: 'ok' })
    p.guardar({ nombre: 'Pendiente', crm: 'pendiente', envio_crm: '{"id_envio":"envio-2"}' })
    p.guardar({ nombre: 'Sin conectar' })
    expect(p.reintentarPendientes()).toBe(1)
    expect(p.pedidos).toEqual([{ url: 'https://bepartner.lat/api/contacto/reintentar', secreto: 'r'.repeat(64), envio: '{"id_envio":"envio-2"}' }])
    expect(p.columna('crm')).toEqual(['ok', 'ok', ''])
    expect(p.columna('envio_crm')).toEqual(['', '', ''])
    // En la vuelta siguiente ya no hay nada que mandar.
    expect(p.reintentarPendientes()).toBe(0)
  })

  it('si el CRM sigue sin responder, queda pendiente y se vuelve a probar en la próxima vuelta', () => {
    for (const respuesta of [() => ({ estado: 'pendiente' }), () => new Error('sin respuesta'), () => ({})]) {
      const p = planilla(respuesta)
      p.guardar({ crm: 'pendiente', envio_crm: JSON.stringify({ id_envio: 'envio-3', enviado_en: haceHoras(0.5) }) })
      p.reintentarPendientes()
      p.reintentarPendientes()
      expect(p.pedidos).toHaveLength(2)
      expect(p.columna('crm')).toEqual(['pendiente'])
      expect(JSON.parse(p.columna('envio_crm')[0]).id_envio).toBe('envio-3')
      expect(p.mails).toEqual([])
    }
  })

  it('lo que el CRM apartó o rechazó del todo no se reintenta más', () => {
    const estados = ['apartado', 'limite', 'fallo']
    const p = planilla((envio) => ({ estado: estados[Number(JSON.parse(envio).n)] }))
    for (const n of [0, 1, 2]) p.guardar({ crm: 'pendiente', envio_crm: JSON.stringify({ n }) })
    p.reintentarPendientes()
    expect(p.columna('crm')).toEqual(['apartado', 'apartado', 'fallo'])
    expect(p.columna('envio_crm')).toEqual(['', '', '{"n":2}'])
    expect(p.reintentarPendientes()).toBe(0)
  })

  it('de a 20 por vuelta, y sin configurar no hace nada', () => {
    const p = planilla(() => ({ estado: 'ok' }))
    for (let i = 0; i < 25; i++) p.guardar({ crm: 'pendiente', envio_crm: `{"n":${i}}` })
    expect(p.reintentarPendientes()).toBe(20)
    expect(p.reintentarPendientes()).toBe(5)
    const sin = planilla(() => ({ estado: 'ok' }), {})
    sin.guardar({ crm: 'pendiente', envio_crm: JSON.stringify({ enviado_en: haceHoras(0.5) }) })
    expect(sin.reintentarPendientes()).toBe(0)
    expect(sin.pedidos).toEqual([])
  })
})

describe('script de la planilla: aviso por mail si algo queda pendiente', () => {
  const caido = () => ({ estado: 'pendiente' })
  const pendiente = (horas: number, n = 1) => ({ nombre: 'Persona Inventada', email: 'persona@ejemplo.test', telefono: 'https://wa.me/5491155550142', crm: 'pendiente', envio_crm: JSON.stringify({ id_envio: `envio-${n}`, enviado_en: haceHoras(horas), contacto: { nombre: 'Persona Inventada', telefono: '+541155550142' } }) })

  it('más de 2 horas pendiente: llega un mail al dueño de la planilla, sin datos de nadie', () => {
    const p = planilla(caido)
    p.guardar(pendiente(3, 1))
    p.guardar(pendiente(5, 2))
    p.guardar(pendiente(1, 3))
    p.reintentarPendientes()
    expect(p.mails).toHaveLength(1)
    expect(p.mails[0].para).toBe('duenio@ejemplo.test')
    expect(p.mails[0].asunto).toBe('Bepartner: 2 contactos de la web no entraron al CRM')
    expect(p.mails[0].cuerpo).toContain('más de 2 horas')
    expect(p.mails[0].cuerpo).toContain('el más viejo, 5 horas')
    for (const dato of ['Persona Inventada', 'persona@ejemplo.test', '5550142', 'envio-1']) expect(p.mails[0].asunto + p.mails[0].cuerpo).not.toContain(dato)
  })

  it('menos de 2 horas: todavía no avisa', () => {
    const p = planilla(caido)
    p.guardar(pendiente(1.9))
    p.reintentarPendientes()
    expect(p.mails).toEqual([])
    // Pasa el tiempo y sigue sin entrar: ahora sí.
    p.reloj.ahora += 0.2 * 3600_000
    p.reintentarPendientes()
    expect(p.mails).toHaveLength(1)
    expect(p.mails[0].asunto).toBe('Bepartner: 1 contacto de la web no entró al CRM')
  })

  it('un mail por día como máximo, aunque la planilla pruebe cada 10 minutos', () => {
    const p = planilla(caido)
    p.guardar(pendiente(3))
    for (let i = 0; i < 143; i++) {
      p.reintentarPendientes()
      p.reloj.ahora += 10 * 60_000
    }
    // 143 vueltas = 23 h 50 min: un solo mail.
    expect(p.mails).toHaveLength(1)
    p.reintentarPendientes()
    p.reloj.ahora += 10 * 60_000
    p.reintentarPendientes()
    // Pasadas las 24 horas, si sigue pendiente, llega otro.
    expect(p.mails).toHaveLength(2)
    expect(p.mails[1].cuerpo).toContain('el más viejo, 27 horas')
  })

  it('si en esa vuelta entra al CRM, no hay mail', () => {
    const p = planilla(() => ({ estado: 'ok' }))
    p.guardar(pendiente(30))
    p.reintentarPendientes()
    expect(p.columna('crm')).toEqual(['ok'])
    expect(p.mails).toEqual([])
  })

  it('avisa también si el reintento no está configurado, si la web no responde o si el envío guardado no se puede leer', () => {
    const sinConfigurar = planilla(caido, {})
    sinConfigurar.guardar(pendiente(3))
    expect(sinConfigurar.reintentarPendientes()).toBe(0)
    expect(sinConfigurar.pedidos).toEqual([])
    expect(sinConfigurar.mails).toHaveLength(1)

    const webCaida = planilla(() => new Error('sin respuesta'))
    webCaida.guardar(pendiente(3))
    webCaida.reintentarPendientes()
    expect(webCaida.mails).toHaveLength(1)

    const ilegible = planilla(caido)
    ilegible.guardar({ crm: 'pendiente', envio_crm: 'roto' })
    ilegible.guardar({ crm: 'pendiente', envio_crm: '' })
    ilegible.reintentarPendientes()
    expect(ilegible.mails).toHaveLength(1)
    expect(ilegible.mails[0].asunto).toContain('2 contactos')
  })

  it('se puede elegir a qué dirección llega', () => {
    const p = planilla(caido, { REINTENTO_URL: 'https://bepartner.lat/api/contacto/reintentar', REINTENTO_SECRETO: 'r'.repeat(64), AVISO_MAIL: 'otra@ejemplo.test' })
    p.guardar(pendiente(3))
    p.reintentarPendientes()
    expect(p.mails[0].para).toBe('otra@ejemplo.test')
  })
})
