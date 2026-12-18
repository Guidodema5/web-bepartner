import type { MetadataRoute } from 'next'
import { notas } from '@/data/blog'
import { SITIO } from '@/lib/seo'

// Todas las páginas que queremos en Google (Guido, 09/11/2026). /gracias y /borrador quedan afuera a propósito.
// Desde el 17/12/2026: la portada nueva y una página por tipo de negocio (/empresas y /inmobiliarias).
// La portada, las guías y el blog llevan la fecha de cada publicación: cada cambio que subimos le avisa a Google que
// vuelva a pasar. Las notas llevan su propia fecha (o la de "actualizada" cuando se corrigen).
const ACTUALIZADO = new Date().toISOString()

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITIO, lastModified: ACTUALIZADO, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITIO}/empresas`, lastModified: ACTUALIZADO, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITIO}/inmobiliarias`, lastModified: ACTUALIZADO, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITIO}/blog`, lastModified: ACTUALIZADO, changeFrequency: 'weekly', priority: 0.8 },
    ...notas.map((n) => ({ url: `${SITIO}/blog/${n.slug}`, lastModified: n.actualizada ?? n.fecha, changeFrequency: 'monthly' as const, priority: 0.7 })),
    { url: `${SITIO}/privacidad`, lastModified: ACTUALIZADO, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${SITIO}/terminos`, lastModified: ACTUALIZADO, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${SITIO}/autor/guido-demaria`, lastModified: ACTUALIZADO, changeFrequency: 'yearly', priority: 0.4 },
  ]
}
