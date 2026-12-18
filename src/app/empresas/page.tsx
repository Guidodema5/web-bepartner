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
        etiquetaIdentificacion: '¿Te pasa esto?',
        tituloIdentificacion: 'Vendés bien, pero siempre a los mismos',
        identificacion: [
          'Le vendés siempre a la misma red de clientes y hay meses buenos y meses muertos.',
          'Dependés de que tus vendedores salgan a buscar.',
          'Vendés en tu zona y nunca llegaste a las provincias.',
          'Probaste publicidad y te escribían particulares, no negocios.',
        ],
        // Costo de oportunidad con una cuenta de ejemplo (Guido, 17/12/2026: más grande y concreto).
        costo: {
          titulo: 'Lo que te cuesta seguir vendiéndole solo a tu red',
          pasos: [
            { numero: '1 cliente', texto: 'mayorista nuevo no te compra una vez: te compra todos los meses.' },
            { numero: '2 por mes', texto: 'negocios que te comprarían, pero no saben que existís.' },
            { numero: '24 al año', texto: 'clientes que le compran todos los meses a tu competencia.' },
          ],
          cierre: 'No perdés una venta: perdés todo lo que esos negocios te iban a comprar durante años.',
          nota: 'Es un ejemplo para hacer la cuenta: poné los números de tu negocio.',
        },
        // deRentas siempre primero (Guido, 17/12/2026); después los mayoristas.
        casos: ['derentas', 'repuestos', 'joyeria', 'paracasaMayorista'],
        sistema: [
          { titulo: 'A quién le vendés', texto: 'Qué negocios que compran por mayor son un buen cliente para vos y dónde están.' },
          { titulo: 'Por qué te eligen', texto: 'Por qué un comercio te tiene que comprar a vos y no a tu competencia.' },
          { titulo: 'Qué les decís y dónde', texto: 'Anuncios que le hablan solo a ese cliente, no a particulares.' },
          { titulo: 'Una página que filtra', texto: 'Para que te escriban negocios listos para comprar, no curiosos.' },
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
