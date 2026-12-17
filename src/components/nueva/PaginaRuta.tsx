'use client'

import { Cabecera, Cierre, Pie, Seccion, WhatsAppFlotante } from './Bloques'
import { LoQuePerdes, Portada, QueHacemos, Tarjetas } from './Secciones'
import Casos from './Casos'
import Formulario from './Formulario'
import Preguntas from './Preguntas'
import type { Pregunta } from './datos'

// Página de ruta (empresas o inmobiliario): a donde llegan los anuncios. Sin fugas: sin menú, sin redes en el pie y
// sin videos que saquen de la página. Solo el formulario (con el tipo de negocio ya elegido) y WhatsApp.
export type Ruta = {
  pagina: string
  aQuien: string
  titulo: React.ReactNode
  bajada: string
  tituloDolores: string
  dolores: string[]
  loQuePerdes: string
  casos: string[]
  tituloQueHacemos: string
  queHacemos: string[]
  queCambia: string[]
  tipo: string
  preguntas: Pregunta[]
  video?: string
}

export default function PaginaRuta({ r }: { r: Ruta }) {
  return (
    <>
      <Cabecera pagina={r.pagina} />
      <main>
        <Portada aQuien={r.aQuien} titulo={r.titulo} bajada={r.bajada} pagina={r.pagina} video={r.video} />

        <Seccion id="dolores" etiqueta="Lo que nos cuentan" titulo={r.tituloDolores}>
          <Tarjetas items={r.dolores} icono="guion" columnas={r.dolores.length % 2 === 1 ? 3 : 2} />
        </Seccion>

        <LoQuePerdes texto={r.loQuePerdes} pagina={r.pagina} />

        <Casos ids={r.casos} pagina={r.pagina} />

        <QueHacemos titulo={r.tituloQueHacemos} pasos={r.queHacemos} pagina={r.pagina} />

        <Seccion id="que-cambia" etiqueta="Qué cambia" titulo="Qué cambia cuando trabajamos juntos" ancho="max-w-4xl">
          <Tarjetas items={r.queCambia} columnas={r.queCambia.length === 3 ? 3 : 2} />
          <Cierre ubicacion="Que cambia" pagina={r.pagina} />
        </Seccion>

        <Formulario pagina={r.pagina} tipo={r.tipo} />

        <Preguntas preguntas={r.preguntas} pagina={r.pagina} />
      </main>
      <Pie />
      <WhatsAppFlotante pagina={r.pagina} />
    </>
  )
}
