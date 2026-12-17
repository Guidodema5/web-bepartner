import type { Metadata } from 'next'

// Portada anterior (la de antes del 17/12/2026), guardada como borrador por pedido de Guido: no se borra, pero queda
// fuera del menú, del sitemap y de Google.
export const metadata: Metadata = {
  title: 'Portada anterior (borrador)',
  robots: { index: false, follow: false },
  alternates: { canonical: '/' },
}

export default function BorradorLayout({ children }: { children: React.ReactNode }) {
  return children
}
