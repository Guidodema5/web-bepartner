// Fondo lavanda de punta a punta de las páginas nuevas (Guido, 17/12/2026: nada de blanco puro).
export default function FondoNuevo({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#efe7f6]">{children}</div>
}
