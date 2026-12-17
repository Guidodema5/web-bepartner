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
            Captá y vendé más <Resaltado>sin depender de referidos ni portales</Resaltado>
          </>
        ),
        bajada: 'Clientes calificados con publicidad digital, sin perder plata con curiosos.',
        tituloDolores: 'Lo que más nos cuentan los agentes',
        dolores: [
          'Dependés de los portales y de que te recomienden.',
          'Perdés tiempo saliendo a buscar propiedades y compradores.',
          'Hiciste publicidad y te escribieron curiosos que no compran ni venden.',
          'Las buenas oportunidades se las lleva otro.',
        ],
        loQuePerdes:
          'Cada mes que dependés de portales y referidos, las propiedades y los compradores que no te llegan se los lleva otro.',
        casos: ['derentas', 'paracasa'],
        tituloQueHacemos: 'Así funciona nuestro sistema',
        queHacemos: [
          'Entendemos qué propiedades querés captar y qué es un buen comprador para vos.',
          'Armamos lo que le vas a decir a propietarios y compradores, y una página que filtra a los curiosos.',
          'Lanzamos y optimizamos tus anuncios todos los días.',
          'Seguimos cada consulta con vos hasta que captás o vendés, y ves tus números en la App de Bepartner.',
        ],
        queCambia: [
          'Captás propiedades con publicidad propia.',
          'Te escriben compradores que pueden comprar.',
          'No dejás los portales: sumás un canal tuyo.',
        ],
        tipo: TIPO_INMOBILIARIO,
        preguntas: PREGUNTAS_INMOBILIARIO,
      }}
    />
    </FondoNuevo>
  )
}
