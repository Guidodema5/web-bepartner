'use client'

import { Cabecera, Pie, WhatsAppFlotante } from './Bloques'
import { Portada } from './Secciones'
import { AppBepartner, CostoDeSeguirIgual, QueCambia, Sistema, type Cambio, type Costo, type Paso } from './Sistema'
import { Diferencial, Historia, NoEsParaVos, Situacion, type DatosSituacion } from './Comunes'
import Casos from './Casos'
import Formulario from './Formulario'
import Preguntas from './Preguntas'
import type { Pregunta } from './datos'

// Página de ruta (empresas o inmobiliario): a donde llegan los anuncios. Sin fugas: sin menú, sin redes en el pie y
// sin videos que saquen de la página. Solo el formulario (con el tipo de negocio ya elegido) y WhatsApp.
// Con las mismas secciones que la portada desde el 30/12/2026 (Guido): su situación y lo que le cuesta, por qué
// Bepartner, quiénes somos y para quién no es. Al final, el formulario y las preguntas frecuentes.
export type Ruta = {
  pagina: string
  aQuien: string
  titulo: React.ReactNode
  bajada: string
  charla?: boolean
  situaciones: DatosSituacion[]
  costo: Costo
  diferencial: string[]
  sistema: Paso[]
  cambio: Cambio
  noEsParaVos: string[]
  tipo: string
  preguntas: Pregunta[]
  video?: string
}

export default function PaginaRuta({ r }: { r: Ruta }) {
  return (
    <>
      <Cabecera pagina={r.pagina} />
      <main>
        <Portada aQuien={r.aQuien} titulo={r.titulo} bajada={r.bajada} pagina={r.pagina} video={r.video} charla={r.charla} />
        <Situacion situaciones={r.situaciones}>
          <CostoDeSeguirIgual costo={r.costo} />
        </Situacion>
        <Diferencial items={r.diferencial} />
        <Casos pagina={r.pagina} />
        <Sistema pasos={r.sistema} />
        <QueCambia cambio={r.cambio} />
        <AppBepartner pagina={r.pagina} />
        <Historia />
        <NoEsParaVos items={r.noEsParaVos} pagina={r.pagina} />
        <Formulario pagina={r.pagina} tipo={r.tipo} />
        <Preguntas preguntas={r.preguntas} pagina={r.pagina} />
      </main>
      <Pie />
      <WhatsAppFlotante pagina={r.pagina} />
    </>
  )
}
