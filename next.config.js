/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // Oferta nueva publicada el 17/12/2026: las direcciones viejas llevan a las páginas nuevas. Las páginas viejas siguen
  // en el código (como borrador), pero ya no se ven.
  async redirects() {
    return [
      { source: '/programa', destination: '/', permanent: true },
      { source: '/leads-para/empresas-de-servicios', destination: '/', permanent: true },
      { source: '/leads-para/mayoristas', destination: '/empresas', permanent: true },
      { source: '/leads-para/inmobiliarias', destination: '/inmobiliarias', permanent: true },
      { source: '/nueva', destination: '/', permanent: false },
      { source: '/nueva/empresas', destination: '/empresas', permanent: false },
      { source: '/nueva/inmobiliarias', destination: '/inmobiliarias', permanent: false },
    ]
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
}

module.exports = nextConfig
