import FondoNuevo from '@/components/nueva/FondoNuevo'
import Gracias from '@/components/nueva/Gracias'

export default function GraciasEmpresas() {
  return (
    <FondoNuevo>
      <Gracias ruta={{ tituloCasos: 'Mirá lo que logramos con empresas que venden por mayor', casos: ['repuestos', 'joyeria', 'paracasaMayorista'] }} />
    </FondoNuevo>
  )
}
