import FondoNuevo from '@/components/nueva/FondoNuevo'
import Gracias from '@/components/nueva/Gracias'

export default function GraciasInmobiliarias() {
  return (
    <FondoNuevo>
      <Gracias ruta={{ tituloCasos: 'Conocé un poco más de nuestro trabajo', casos: ['derentas'], charla: true }} />
    </FondoNuevo>
  )
}
