import FondoNuevo from '@/components/nueva/FondoNuevo'
import Gracias from '@/components/nueva/Gracias'

export default function GraciasEmpresas() {
  return (
    <FondoNuevo>
      <Gracias
        ruta={{
          casos: ['derentas', 'repuestos', 'joyeria', 'paracasa', 'martin', 'charla'],
          video: {
            archivo: '/videos/antes-de-la-reunion-empresas.mp4',
            portada: '/images/video-reunion-empresas.webp',
            titulo: 'Mirá este video antes de la reunión',
            duracion: '4 min y medio',
          },
        }}
      />
    </FondoNuevo>
  )
}
