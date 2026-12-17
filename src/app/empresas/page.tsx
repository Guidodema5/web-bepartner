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
            Conseguí clientes calificados <Resaltado>en todo el país</Resaltado>
          </>
        ),
        bajada: 'Sin depender de los métodos tradicionales ni perder plata con curiosos.',
        tituloDolores: 'Lo que más nos cuentan las empresas',
        dolores: [
          'Le vendés siempre a la misma red de clientes.',
          'Dependés de que tus vendedores salgan a buscar.',
          'Vendés en tu zona y nunca llegaste a las provincias.',
          'Probaste publicidad y te escribían particulares, no negocios.',
          'Hay meses buenos y meses muertos.',
        ],
        loQuePerdes:
          'Podés venderle a todo el país. Cada mes que solo le vendés a tu red, los clientes de las provincias le compran a otro.',
        // deRentas siempre primero (Guido, 17/12/2026); después los mayoristas.
        casos: ['derentas', 'repuestos', 'joyeria', 'paracasaMayorista'],
        tituloQueHacemos: 'Así funciona nuestro sistema',
        queHacemos: [
          'Entendemos a quién le vendés y qué negocios que compran por mayor son un buen cliente para vos.',
          'Armamos lo que les vas a decir y una página que filtra a los curiosos y a los particulares.',
          'Lanzamos y optimizamos tus anuncios todos los días.',
          'Seguimos cada consulta con tus vendedores hasta la venta, y ves tus números en la App de Bepartner.',
        ],
        queCambia: [
          'Te escriben negocios de todo el país que compran por mayor.',
          'Tus vendedores atienden pedidos, no curiosos.',
        ],
        tipo: TIPO_EMPRESA,
        preguntas: PREGUNTAS_EMPRESAS,
      }}
    />
    </FondoNuevo>
  )
}
