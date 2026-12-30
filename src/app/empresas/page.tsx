import type { Metadata } from 'next'
import PaginaRuta from '@/components/nueva/PaginaRuta'
import FondoNuevo from '@/components/nueva/FondoNuevo'
import { Resaltado } from '@/components/nueva/Bloques'
import { PREGUNTAS_EMPRESAS, TIPO_EMPRESA } from '@/components/nueva/datos'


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
        fotoSinMarca: true,
        etiquetaIdentificacion: '¿Te pasa esto?',
        tituloIdentificacion: 'Vendés bien, pero siempre a los mismos',
        identificacion: [
          'Le vendés siempre a la misma red de clientes y hay meses buenos y meses muertos.',
          'Dependés de tus vendedores: si uno se va, se lleva clientes y ventas.',
          'Vendés en tu zona y nunca llegaste a las provincias.',
          'Probaste publicidad y te escribían particulares, no negocios.',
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
        tipo: TIPO_EMPRESA,
        preguntas: PREGUNTAS_EMPRESAS,
      }}
    />
    </FondoNuevo>
  )
}
