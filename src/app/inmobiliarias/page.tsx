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
        etiquetaIdentificacion: '¿Te pasa esto?',
        tituloIdentificacion: 'Trabajás un montón, pero dependés de que te llegue el cliente',
        identificacion: [
          'Dependés de los portales y de que te recomienden.',
          'Perdés tiempo saliendo a buscar propiedades y compradores.',
          'Hiciste publicidad y te escribieron curiosos que no compran ni venden.',
          'Hay meses que cerrás varias operaciones y meses que no cerrás ninguna.',
        ],
        // Costo de oportunidad con una cuenta de ejemplo (Guido, 17/12/2026: más grande y concreto).
        costo: {
          titulo: 'Lo que te cuesta depender de portales y referidos',
          pasos: [
            { numero: 'USD 3.000', texto: 'de comisión por vender una propiedad de USD 100.000 al 3%.' },
            { numero: '2 por mes', texto: 'propietarios que quieren vender y no te encuentran.' },
            { numero: 'USD 72.000', texto: 'al año en comisiones que cobra otra inmobiliaria.' },
          ],
          cierre: 'Y cada propiedad que capta otro se lleva también a los compradores que te iban a llamar a vos.',
          nota: 'Es un ejemplo para hacer la cuenta: poné los números de tu negocio.',
        },
        casos: ['derentas', 'paracasa'],
        sistema: [
          { titulo: 'A quién le hablás', texto: 'Qué propiedades querés captar y qué es un buen comprador para vos.' },
          { titulo: 'Por qué te eligen', texto: 'Por qué un propietario te tiene que dar su propiedad a vos y no a otro.' },
          { titulo: 'Qué les decís y dónde', texto: 'Anuncios para propietarios y para compradores, no para curiosos.' },
          { titulo: 'Una página que filtra', texto: 'Para que te escriban los que pueden vender o comprar de verdad.' },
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
