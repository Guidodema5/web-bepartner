'use client'

import { Cierre, Cabecera, Pie } from './Bloques'
import WhatsAppFlotante from './WhatsAppFlotante'
import { Portada } from './Secciones'
import { AppBepartner, CostoDeSeguirIgual, QueCambia, Sistema, type Cambio, type Costo } from './Sistema'
import { Diferencial, Historia, NoTrabajamos, Situacion, type DatosSituacion } from './Comunes'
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
  antes: string[]
  cambio: Cambio
  /** Con quién no trabajamos: "empresas chicas", por ejemplo. */
  noTrabajamos: string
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
          <Cierre ubicacion="Lo que te cuesta" pagina={r.pagina} />
        </Situacion>
        <Diferencial items={r.diferencial} />
        <Casos pagina={r.pagina} />
        <Sistema antes={r.antes} />
        <QueCambia cambio={r.cambio} />
        <AppBepartner pagina={r.pagina} />
        <Historia />
        <NoTrabajamos con={r.noTrabajamos} />
        <Formulario pagina={r.pagina} tipo={r.tipo} />
        <Preguntas preguntas={r.preguntas} pagina={r.pagina} />
      </main>
      <Pie />
      <WhatsAppFlotante pagina={r.pagina} />
    </>
  )
}
