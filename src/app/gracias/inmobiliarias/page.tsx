import FondoNuevo from '@/components/nueva/FondoNuevo'
import Gracias from '@/components/nueva/Gracias'

export default function GraciasInmobiliarias() {
  return (
    <FondoNuevo>
      <Gracias
        ruta={{
          casos: ['charla', 'martin', 'derentas', 'paracasa', 'repuestos', 'joyeria'],
          video: {
            archivo: '/videos/antes-de-la-reunion-inmobiliarias.mp4',
            portada: '/images/video-reunion-inmobiliarias.webp',
            titulo: 'Mirá este video antes de la reunión',
            duracion: '5 min',
          },
        }}
      />
    </FondoNuevo>
  )
}
