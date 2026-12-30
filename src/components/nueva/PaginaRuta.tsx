'use client'

import { Cabecera, Pie, WhatsAppFlotante } from './Bloques'
import { Portada } from './Secciones'
import { AppBepartner, Identificacion, QueCambia, Sistema, type Cambio, type Costo, type Paso } from './Sistema'
import Casos from './Casos'
import Formulario from './Formulario'
import Preguntas from './Preguntas'
import type { Pregunta } from './datos'

// Página de ruta (empresas o inmobiliario): a donde llegan los anuncios. Sin fugas: sin menú, sin redes en el pie y
// sin videos que saquen de la página. Solo el formulario (con el tipo de negocio ya elegido) y WhatsApp.
// Los botones van en una sección sí y otra no (Guido, 17/12/2026): portada sí, identificación no, casos sí, sistema
// no, App sí, el formulario y, siempre al final, las preguntas frecuentes (Guido, 22/12/2026).
export type Ruta = {
  pagina: string
  aQuien: string
  titulo: React.ReactNode
  bajada: string
  fotoSinMarca?: boolean
  etiquetaIdentificacion: string
  tituloIdentificacion: React.ReactNode
  identificacion: string[]
  costo: Costo
  sistema: Paso[]
  cambio: Cambio
  tipo: string
  preguntas: Pregunta[]
  video?: string
}

export default function PaginaRuta({ r }: { r: Ruta }) {
  return (
    <>
      <Cabecera pagina={r.pagina} />
      <main>
        <Portada aQuien={r.aQuien} titulo={r.titulo} bajada={r.bajada} pagina={r.pagina} video={r.video} fotoSinMarca={r.fotoSinMarca} />
        <Identificacion etiqueta={r.etiquetaIdentificacion} titulo={r.tituloIdentificacion} items={r.identificacion} costo={r.costo} />
        <Casos pagina={r.pagina} />
        <Sistema pasos={r.sistema} />
        <QueCambia cambio={r.cambio} />
        <AppBepartner pagina={r.pagina} />
        <Formulario pagina={r.pagina} tipo={r.tipo} />
        <Preguntas preguntas={r.preguntas} pagina={r.pagina} />
      </main>
      <Pie />
      <WhatsAppFlotante pagina={r.pagina} />
    </>
  )
}
