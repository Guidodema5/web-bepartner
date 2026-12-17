// Datos para Google compartidos por todas las páginas (Guido, 09/11/2026). Todo apunta a la misma organización y al
// mismo autor con un @id, así Google entiende que el blog, las guías y la portada son de la misma empresa.

export const SITIO = 'https://www.bepartner.lat'
export const ID_ORGANIZACION = `${SITIO}/#organizacion`
export const ID_AUTOR = `${SITIO}/autor/guido-demaria#persona`

export const DESCRIPCION_EMPRESA =
  'Agencia que consigue clientes calificados con publicidad digital para mayoristas, distribuidores, fábricas e inmobiliarias. Nos enfocamos en tus ventas, no en la cantidad de consultas.'

export const organizacion = {
  '@type': 'ProfessionalService',
  '@id': ID_ORGANIZACION,
  name: 'Bepartner',
  url: SITIO,
  logo: `${SITIO}/logo-violet.png`,
  image: `${SITIO}/og-image.jpg`,
  description: DESCRIPCION_EMPRESA,
  email: 'agencia.bepartner@gmail.com',
  telephone: '+54 9 11 4470-9617',
  areaServed: { '@type': 'Country', name: 'Argentina' },
  serviceType: [
    'Clientes calificados con publicidad digital',
    'Clientes para mayoristas, distribuidores y fábricas',
    'Clientes para agentes e inmobiliarias',
    'Publicidad en Meta Ads y Google Ads',
  ],
  knowsAbout: ['Clientes calificados', 'Publicidad digital', 'Meta Ads', 'Google Ads', 'Venta mayorista', 'Marketing inmobiliario'],
  founder: { '@id': ID_AUTOR },
  sameAs: ['https://www.instagram.com/bepartner.lat/'],
}

export const autor = {
  '@type': 'Person',
  '@id': ID_AUTOR,
  name: 'Guido Demaria',
  url: `${SITIO}/autor/guido-demaria`,
  jobTitle: 'Fundador de Bepartner',
  worksFor: { '@id': ID_ORGANIZACION },
  knowsAbout: ['Clientes calificados', 'Meta Ads', 'Google Ads', 'Publicidad para mayoristas e inmobiliarias'],
}

export const migas = (items: { nombre: string; url: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.nombre, item: `${SITIO}${x.url}` })),
})

/** Un solo <script> con todos los datos de la página, unidos por @id. */
export const grafo = (...nodos: object[]) => JSON.stringify({ '@context': 'https://schema.org', '@graph': nodos })
