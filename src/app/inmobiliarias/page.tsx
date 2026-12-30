import type { Metadata } from 'next'
import PaginaRuta from '@/components/nueva/PaginaRuta'
import FondoNuevo from '@/components/nueva/FondoNuevo'
import { Resaltado } from '@/components/nueva/Bloques'
import { PREGUNTAS_INMOBILIARIO, TIPO_INMOBILIARIO } from '@/components/nueva/datos'


export const metadata: Metadata = {
  title: 'Clientes calificados para agentes e inmobiliarias',
  description: 'Para agentes e inmobiliarias: captá y vendé más sin depender de referidos ni portales, con clientes calificados que llegan por publicidad digital.',
  alternates: { canonical: '/inmobiliarias' },
  openGraph: { type: 'website', url: '/inmobiliarias', title: 'Clientes calificados para agentes e inmobiliarias', description: 'Para agentes e inmobiliarias: captá y vendé más sin depender de referidos ni portales, con clientes calificados que llegan por publicidad digital.', images: ['/og-image.jpg'], locale: 'es_AR', siteName: 'Bepartner' },
}

// Página de ruta para agentes e inmobiliarias (Guido, 17/12/2026). La charla para Coldwell Banker va arriba: es la
// autoridad de este rubro. Martín Atienza no va hasta que Guido lo confirme.
export default function Inmobiliarias() {
  return (
    <FondoNuevo>
    <PaginaRuta
      r={{
        pagina: 'Inmobiliario',
        aQuien: 'Para agentes e inmobiliarias',
        titulo: (
          <>
            Captá y vendé más propiedades <Resaltado>sin depender de referidos ni portales</Resaltado>
          </>
        ),
        bajada: 'Clientes calificados con publicidad digital, sin perder plata con curiosos.',
        charla: true,
        etiquetaIdentificacion: '¿Te pasa esto?',
        tituloIdentificacion: 'Trabajás un montón, pero dependés de que te llegue el cliente',
        identificacion: [
          'Dependés de portales y referidos: si este mes nadie te recomienda, no tenés a quién venderle.',
          'Perdés tiempo saliendo a buscar propiedades y compradores.',
          'Hiciste publicidad y te escribieron curiosos que no compran ni venden.',
          'Hay meses que cerrás varias operaciones y meses que no cerrás ninguna.',
        ],
        // Costo de oportunidad, sin cifras inventadas (Guido, 23/12/2026).
        costo: {
          titulo: 'Cada mes que seguís igual, otro capta las propiedades que podrías tener vos',
          items: [
            'El propietario que hoy quiere vender llama al que ve primero.',
            'Con esa propiedad también se van los compradores que consultan.',
            'Tu mes sigue dependiendo de que alguien te recomiende.',
          ],
        },
        sistema: [
          { titulo: 'A quién le hablás', texto: 'Qué propiedades querés captar y qué es un buen comprador para vos.' },
          { titulo: 'Por qué te eligen', texto: 'Por qué un propietario te tiene que dar su propiedad a vos y no a otro.' },
          { titulo: 'Qué les decís y dónde', texto: 'Anuncios para propietarios y para compradores, no para curiosos.' },
          { titulo: 'Una página que filtra', texto: 'Para que te escriban los que pueden vender o comprar de verdad.' },
        ],
        cambio: {
          hoy: ['Esperás un referido o un portal.', 'Perdés tiempo con curiosos.', 'Meses buenos y meses en cero.'],
          con: [
            'Tenés un canal propio que te trae propietarios y compradores.',
            'Hablás con gente que puede comprar o vender.',
            'Sabés de dónde sale tu próxima operación.',
          ],
        },
        tipo: TIPO_INMOBILIARIO,
        preguntas: PREGUNTAS_INMOBILIARIO,
      }}
    />
    </FondoNuevo>
  )
}
