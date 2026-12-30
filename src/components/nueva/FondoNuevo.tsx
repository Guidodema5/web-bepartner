// Fondo lavanda de punta a punta de las páginas nuevas (Guido, 17/12/2026: nada de blanco puro), con luces violetas suaves
// que siguen de largo entre secciones para que se vea como una sola página (Guido, 30/12/2026).
const LUCES = [
  'radial-gradient(ellipse 760px 700px at 100% 500px, rgba(142,85,176,0.20), transparent 70%)',
  'radial-gradient(ellipse 760px 700px at 0% 1400px, rgba(142,85,176,0.17), transparent 70%)',
].join(', ')

export default function FondoNuevo({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#efe7f6]" style={{ backgroundImage: LUCES, backgroundSize: '100% 1850px', backgroundRepeat: 'repeat-y' }}>
      {children}
    </div>
  )
}
