import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import AvisoPrivacidad from '@/components/AvisoPrivacidad'
import CuidadosFormulario from '@/components/CuidadosFormulario'
import { TEXTO_CONSENTIMIENTO } from './legal'
import { cayoEnLaTrampa, CAMPO_TRAMPA } from './contacto'
import { ETIQUETA_TRAMPA, paraEnviar, TRAMPA_AL_ENVIAR, TRAMPA_EN_LA_PAGINA } from './formulario'

const registro = ((nombre: string) => ({ name: nombre, onChange: async () => {}, onBlur: async () => {}, ref: () => {} })) as never
const html = renderToStaticMarkup(<CuidadosFormulario register={registro} />)
const leer = (ruta: string) => readFileSync(fileURLToPath(new URL(ruta, import.meta.url)), 'utf8')

describe('campo trampa: que no lo llene el autocompletado de una persona real', () => {
  it('en la página no dice nada que un navegador reconozca como un dato a completar', () => {
    const campo = /<label>([^<]*)<input([^>]*)>/.exec(html)
    expect(campo).not.toBeNull()
    const [, etiqueta, atributos] = campo!
    expect(etiqueta).toBe(ETIQUETA_TRAMPA)
    expect(atributos).toContain(`name="${TRAMPA_EN_LA_PAGINA}"`)
    expect(atributos).toContain('autoComplete="off"')
    expect(atributos).toContain('tabindex="-1"')
    // Palabras que los navegadores usan para decidir qué autocompletar.
    const reconocibles = /sitio|web|url|site|link|home|page|mail|correo|tel|phone|cel|name|nombre|apellido|empresa|company|org|direc|address|calle|ciudad|city|zip|postal|pais|country|user|usuario|pass|clave|card|tarjeta/i
    expect(TRAMPA_EN_LA_PAGINA).not.toMatch(reconocibles)
    expect(ETIQUETA_TRAMPA).not.toMatch(reconocibles)
    expect(html).not.toContain(TRAMPA_AL_ENVIAR)
  })

  it('una persona no lo ve ni llega con el teclado', () => {
    expect(html).toMatch(/<div aria-hidden="true" class="[^"]*-left-\[9999px\][^"]*opacity-0/)
  })

  it('recién al enviar pasa a llamarse como lo espera el servidor', () => {
    expect(TRAMPA_AL_ENVIAR).toBe(CAMPO_TRAMPA)
    const persona = paraEnviar({ nombre: 'Persona Inventada', [TRAMPA_EN_LA_PAGINA]: '' }, { id_envio: 'envio-1' })
    expect(persona).toEqual({ nombre: 'Persona Inventada', id_envio: 'envio-1', sitio_web: '' })
    expect(cayoEnLaTrampa(persona)).toBe(false)
    const robot = paraEnviar({ nombre: 'Robot', [TRAMPA_EN_LA_PAGINA]: 'http://spam.test' })
    expect(robot).toEqual({ nombre: 'Robot', sitio_web: 'http://spam.test' })
    expect(cayoEnLaTrampa(robot)).toBe(true)
  })

  it('los dos formularios lo mandan así', () => {
    for (const archivo of ['../components/nueva/Formulario.tsx', '../components/CTAForm.tsx']) {
      const codigo = leer(archivo)
      expect(codigo, archivo).toMatch(/paraEnviar\(\{ \.\.\.(data|resto),.*\}, datosDeLaPagina\(idEnvio\.current\)\)/)
      expect(codigo, archivo).not.toContain('sitio_web')
    }
  })
})

describe('aviso debajo del botón, sin casilla (Guido, 29/12/2026)', () => {
  it('lo que se ve es exactamente lo que se guarda, y los dos formularios lo muestran', () => {
    expect(html).not.toContain('checkbox')
    expect(renderToStaticMarkup(<AvisoPrivacidad />).replace(/<[^>]+>/g, '')).toBe(TEXTO_CONSENTIMIENTO)
    expect(TEXTO_CONSENTIMIENTO).toBe('Al enviar, aceptás que Bepartner te contacte por WhatsApp o mail por tu consulta y sus servicios, y nuestra Política de privacidad.')
    for (const archivo of ['../components/nueva/Formulario.tsx', '../components/CTAForm.tsx']) expect(leer(archivo), archivo).toContain('<AvisoPrivacidad />')
  })

  it('la política de privacidad dice lo mismo y cómo pedir la baja', () => {
    const pagina = leer('../app/privacidad/page.tsx')
    expect(pagina).not.toContain('casilla')
    expect(pagina).toContain('Lo aceptás al enviar el formulario')
    expect(pagina).toMatch(/Podés pedir la baja cuando quieras/)
  })
})
