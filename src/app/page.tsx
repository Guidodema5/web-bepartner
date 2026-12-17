import PaginaPortada from '@/components/nueva/PaginaPortada'
import FondoNuevo from '@/components/nueva/FondoNuevo'
import { PREGUNTAS_PORTADA } from '@/components/nueva/datos'

// Portada con la oferta madre (publicada el 17/12/2026). La anterior quedó como borrador en /borrador.
const datosPreguntas = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: PREGUNTAS_PORTADA.map((p) => ({ '@type': 'Question', name: p.pregunta, acceptedAnswer: { '@type': 'Answer', text: p.respuesta } })),
})

export default function Home() {
  return (
    <FondoNuevo>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: datosPreguntas }} />
      <PaginaPortada />
    </FondoNuevo>
  )
}
