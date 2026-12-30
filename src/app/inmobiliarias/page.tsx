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
        situaciones: [
          {
            titulo: 'Dependés de los métodos tradicionales para captar y vender',
            puntos: [
              { icono: 'red', texto: 'Dependés de portales y referidos.' },
              { icono: 'vendedor', texto: 'Si nadie te recomienda, no tenés a quién venderle.' },
              { icono: 'buscar', texto: 'Perdés tiempo saliendo a buscar propiedades.' },
              { icono: 'meses', texto: 'Hay meses que no cerrás ninguna operación.' },
            ],
          },
          {
            titulo: 'Lo probaste y no funcionó',
            puntos: [
              { icono: 'plata', texto: 'Pusiste plata en publicidad y no cerraste operaciones.' },
              { icono: 'mensajes', texto: 'Se te llenó el WhatsApp de curiosos.' },
              { icono: 'particular', texto: 'Te escribió gente que no compra ni vende.' },
              { icono: 'tiempo', texto: 'Perdiste tiempo contestando mensajes.' },
            ],
          },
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
        diferencial: [
          'Otras agencias llenan tu WhatsApp y miden mensajes; nosotros medimos operaciones.',
          'Un sistema propio que trabaja antes de la publicidad, durante y después de cada contacto.',
          'Te acompañamos después de cada contacto, hasta que captás o vendés.',
          'Trabajamos con pocos agentes e inmobiliarias, y nos involucramos con cada uno.',
        ],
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
        noEsParaVos: ['Todavía no cerraste ninguna operación.', 'No tenés quién atienda las consultas.', 'No vas a invertir en publicidad.', 'Buscás magia sin proceso.'],
        tipo: TIPO_INMOBILIARIO,
        preguntas: PREGUNTAS_INMOBILIARIO,
      }}
    />
    </FondoNuevo>
  )
}
