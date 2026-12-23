import { describe, expect, it } from 'vitest'
import { telefonoCompleto } from './telefono'

// Números inventados (rango 5555-01xx).
describe('teléfono completo antes de enviar', () => {
  it('acepta un celular argentino escrito de cualquier forma, y lo deja igual', () => {
    for (const t of ['+54 11 5555 0142', '+54 9 11 5555-0142', '+54 011 15 5555-0142', '11 5555 0142', '011 15 5555 0142', '5491155550142', '+54 351 555 0142', '+54 0351 15 555 0142']) {
      expect(telefonoCompleto(t), t).toMatch(/^\+54(11|351)\d{7,8}$/)
    }
    expect(telefonoCompleto('+54 9 11 5555-0142')).toBe('+541155550142')
    expect(telefonoCompleto('+54 011 15 5555-0142')).toBe('+541155550142')
  })

  it('acepta un número de otro país si viene con +', () => {
    expect(telefonoCompleto('+598 94 555 014')).toBe('+59894555014')
    expect(telefonoCompleto('+1 305 555 0142')).toBe('+13055550142')
  })

  it('rechaza lo que no es un teléfono completo', () => {
    for (const t of ['', 'abc', '+54 abc', '+54 5555 0142', '+54 11 5555', '+54 11 5555 01421 99 88', '+54 11 1111 1111', '+54 0000000000', 'mi numero es 11 5555 0142', '+54 12']) {
      expect(telefonoCompleto(t), t).toBeNull()
    }
  })
})
