import { describe, expect, it } from 'vitest'
import { anotar, armarLlegada, leerMemoria, peso, type Llegada } from './llegada'

const web = 'https://www.bepartner.lat'
const anuncio = `${web}/?utm_source=meta&utm_medium=paid_social&utm_campaign=Leads&utm_content=Imagen%206&fbclid=Ab_1`
const bio = `${web}/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=Zz`
const en = (dia: number, href: string, ref = ''): Llegada => armarLlegada(href, ref, new Date(Date.UTC(2026, 11, dia)))

describe('de dónde llegó', () => {
  it('distingue un anuncio de la bio de Instagram, de Google y de entrar directo', () => {
    expect(peso(en(1, anuncio))).toBe(2)
    expect(peso(en(1, `${web}/?gclid=G`))).toBe(2)
    expect(peso(en(1, bio))).toBe(1)
    expect(peso(en(1, `${web}/?fbclid=Zz`))).toBe(1)
    expect(peso(en(1, `${web}/`, 'https://www.google.com/'))).toBe(1)
    expect(peso(en(1, `${web}/`))).toBe(0)
  })

  it('pasar a otra página de la web, volver directo o recargar no borra el anuncio', () => {
    let m = anotar(null, en(1, anuncio, 'https://l.instagram.com/'))
    m = anotar(m, en(1, `${web}/empresas`, `${web}/`))
    m = anotar(m, en(9, `${web}/#contacto`))
    m = anotar(m, en(9, anuncio))
    expect(m.vale).toEqual(en(1, anuncio, 'https://l.instagram.com/'))
    expect(m.vale.pagina).toContain('utm_content=Imagen')
  })

  it('vale el último anuncio que tocó, y queda cómo entró la primera vez', () => {
    const otro = anuncio.replace('Imagen%206', 'Imagen%209')
    let m = anotar(null, en(1, bio))
    m = anotar(m, en(3, anuncio))
    m = anotar(m, en(5, otro))
    m = anotar(m, en(7, bio))
    expect(m.vale).toEqual(en(5, otro))
    expect(m.primera).toEqual(en(1, bio))
  })

  it('a los 90 días se olvida', () => {
    const m = anotar(anotar(null, en(1, anuncio)), en(95, `${web}/`))
    expect(peso(m.vale)).toBe(0)
    expect(m.primera).toEqual(m.vale)
  })

  it('guarda solo lo que dice de dónde vino; una memoria rota no rompe nada', () => {
    expect(en(1, `${web}/empresas?mail=persona@ejemplo.test&utm_source=x#algo`, 'https://otro.test/a?clave=1')).toMatchObject({ pagina: `${web}/empresas?utm_source=x`, referente: 'https://otro.test/a' })
    for (const t of [null, '', '{', '{}', '{"vale":{"pagina":1}}']) expect(leerMemoria(t)).toBeNull()
  })
})
