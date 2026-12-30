import type { Metadata } from 'next'
import PaginaRuta from '@/components/nueva/PaginaRuta'
import FondoNuevo from '@/components/nueva/FondoNuevo'
import { Resaltado } from '@/components/nueva/Bloques'
import { DIFERENCIAL, PREGUNTAS_EMPRESAS, TIPO_EMPRESA } from '@/components/nueva/datos'


export const metadata: Metadata = {
  title: 'Clientes calificados para mayoristas, distribuidores y fábricas',
  description: 'Para mayoristas, distribuidores y fábricas: conseguí clientes calificados en todo el país con publicidad digital, sin depender de los métodos tradicionales ni perder plata con curiosos.',
  alternates: { canonical: '/empresas' },
  openGraph: { type: 'website', url: '/empresas', title: 'Clientes calificados para mayoristas, distribuidores y fábricas', description: 'Para mayoristas, distribuidores y fábricas: conseguí clientes calificados en todo el país con publicidad digital, sin depender de los métodos tradicionales ni perder plata con curiosos.', images: ['/og-image.jpg'], locale: 'es_AR', siteName: 'Bepartner' },
}

// Página de ruta para mayoristas, distribuidores y fábricas (Guido, 17/12/2026). Los dolores salen del estudio del
// cliente ideal de la oferta.
export default function Empresas() {
  return (
    <FondoNuevo>
    <PaginaRuta
      r={{
        pagina: 'Empresas',
        aQuien: 'Para mayoristas, distribuidores y fábricas',
        titulo: (
          <>
            Conseguí clientes de todo el país <Resaltado>con publicidad digital</Resaltado>
          </>
        ),
        bajada: 'Sin depender de los métodos tradicionales: tus vendedores, los referidos y tu red de contactos de siempre.',
        situaciones: [
          {
            titulo: 'Dependés de los métodos tradicionales para vender',
            puntos: [
              { icono: 'red', texto: 'Le vendés siempre a la misma red.' },
              { icono: 'vendedor', texto: 'Si un vendedor se va, se lleva clientes.' },
              { icono: 'mapa', texto: 'Nunca llegaste a las provincias.' },
              { icono: 'meses', texto: 'Tenés meses buenos y meses muertos.' },
            ],
          },
          {
            titulo: 'Lo probaste y no funcionó',
            puntos: [
              { icono: 'plata', texto: 'Pusiste plata en publicidad y no viste ventas.' },
              { icono: 'mensajes', texto: 'Se te llenó el WhatsApp de curiosos.' },
              { icono: 'particular', texto: 'Te escribían particulares, no negocios.' },
              { icono: 'tiempo', texto: 'Tus vendedores perdieron tiempo.' },
            ],
          },
        ],
        // Costo de oportunidad, sin cifras inventadas (Guido, 23/12/2026).
        costo: {
          titulo: 'Cada mes que seguís igual, le dejás ventas a tu competencia',
          items: [
            'Hay negocios en otras provincias que compran lo que vendés y no saben que existís.',
            'Le compran a otro, y un cliente mayorista vuelve a comprar.',
            'Tu facturación sigue atada a los mismos clientes y a lo que consigan tus vendedores.',
          ],
        },
        diferencial: DIFERENCIAL,
        sistema: [
          { titulo: 'A quién le vendés', texto: 'Qué negocios que compran por mayor son un buen cliente para vos y dónde están.' },
          { titulo: 'Por qué te eligen', texto: 'Por qué un comercio te tiene que comprar a vos y no a tu competencia.' },
          { titulo: 'Qué les decís y dónde', texto: 'Anuncios que le hablan solo a ese cliente, no a particulares.' },
          { titulo: 'Una página que filtra', texto: 'Para que te escriban negocios listos para comprar, no curiosos.' },
        ],
        cambio: {
          hoy: ['Le vendés a tu red de siempre.', 'Dependés de que tus vendedores salgan a buscar.', 'No sabés qué te trae ventas.'],
          con: ['Te compran negocios de todo el país.', 'Tus vendedores reciben interesados y se dedican a cerrar.', 'Sabés qué anuncio trae clientes.'],
        },
        noEsParaVos: ['Todavía no vendés.', 'No tenés quién atienda las consultas.', 'No vas a invertir en publicidad.', 'Buscás magia sin proceso.'],
        tipo: TIPO_EMPRESA,
        preguntas: PREGUNTAS_EMPRESAS,
      }}
    />
    </FondoNuevo>
  )
}
