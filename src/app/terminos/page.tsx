import type { Metadata } from 'next'
import PaginaInterna from '@/components/PaginaInterna'
import { TITULAR, CUIT, EMAIL_CONTACTO, ACTUALIZADO_LEGALES, WHATSAPP_CONTACTO } from '@/lib/legal'

// Términos de uso del sitio (Guido, 18/12/2026). Cubren el uso de la web, no el contrato del servicio: ese se firma
// aparte con cada cliente.
export const metadata: Metadata = {
  title: 'Términos de uso',
  description: 'Condiciones de uso del sitio de Bepartner y datos de contacto.',
  alternates: { canonical: '/terminos' },
}

const ruta = [
  { nombre: 'Inicio', url: '/' },
  { nombre: 'Términos de uso', url: '/terminos' },
]

function Seccion({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-xl font-semibold tracking-tight text-text-heading">{titulo}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  )
}

const link = 'text-text-heading underline underline-offset-2'

export default function Terminos() {
  return (
    <PaginaInterna migas={ruta}>
      <article className="mx-auto max-w-3xl text-[16px] leading-relaxed">
        <span className="section-label">Legales</span>
        <h1 className="section-title mt-3">Términos de uso</h1>
        <p className="mt-2 text-sm text-text-secondary">Última actualización: {ACTUALIZADO_LEGALES}</p>

        <p className="mt-8">
          Estos términos explican cómo se puede usar www.bepartner.lat. Al navegar el sitio los aceptás. Si no estás de
          acuerdo, te pedimos que no lo uses.
        </p>

        <Seccion titulo="Quiénes somos">
          <p>
            Bepartner es un nombre comercial de {TITULAR} (CUIT {CUIT}). Somos una agencia que consigue clientes
            calificados con publicidad digital para mayoristas, distribuidores, fábricas e inmobiliarias.
          </p>
        </Seccion>

        <Seccion titulo="Para qué es este sitio">
          <p>
            El sitio es informativo: cuenta qué hacemos, muestra casos de clientes y te permite contactarnos. Lo que
            publicamos no es una oferta cerrada ni un contrato. Las condiciones de cada servicio (qué incluye, plazos y precio)
            se acuerdan por escrito con cada cliente antes de empezar.
          </p>
        </Seccion>

        <Seccion titulo="Resultados">
          <p>
            Los casos y números que mostramos son de clientes reales, pero no son una promesa de resultado para tu negocio:
            cada caso depende del producto o servicio, el mercado, la inversión en anuncios y cómo se atiende a cada
            contacto.
          </p>
        </Seccion>

        <Seccion titulo="Uso correcto del sitio">
          <p>Al usar el sitio te comprometés a:</p>
          <ul className="list-disc space-y-1 pl-6">
            <li>Dejar datos verdaderos y propios en el formulario.</li>
            <li>No intentar dañar, sobrecargar o acceder sin permiso al sitio o a sus sistemas.</li>
            <li>No usar el formulario para enviar spam o contenido ofensivo.</li>
          </ul>
        </Seccion>

        <Seccion titulo="Contenido del sitio">
          <p>
            Los textos, diseños, imágenes, videos y la marca Bepartner son nuestros o los usamos con permiso. Podés
            compartir los links del sitio, pero no copiar ni reutilizar su contenido con fines comerciales sin nuestra
            autorización por escrito.
          </p>
          <p>
            Este sitio no forma parte de Meta Platforms, Inc. ni de Google, y no está respaldado por ellos. Facebook e
            Instagram son marcas registradas de Meta Platforms, Inc.
          </p>
        </Seccion>

        <Seccion titulo="Links a otros sitios">
          <p>
            El sitio tiene links a WhatsApp, Instagram y otras páginas que no manejamos. No somos responsables de su
            contenido ni de cómo funcionan.
          </p>
        </Seccion>

        <Seccion titulo="Disponibilidad">
          <p>
            Hacemos lo posible para que el sitio funcione siempre y sin errores, pero puede haber cortes o fallas. Podemos
            cambiar, actualizar o sacar contenido en cualquier momento.
          </p>
        </Seccion>

        <Seccion titulo="Tus datos">
          <p>
            Lo que hacemos con los datos que nos dejás está en la{' '}
            <a href="/privacidad" className={link}>
              Política de privacidad
            </a>
            .
          </p>
        </Seccion>

        <Seccion titulo="Cambios y ley aplicable">
          <p>
            Podemos actualizar estos términos; la versión vigente es siempre la que está publicada acá, con su fecha. Se
            rigen por las leyes de la República Argentina.
          </p>
        </Seccion>

        <Seccion titulo="Contacto">
          <ul className="list-disc space-y-1 pl-6">
            <li>
              Email:{' '}
              <a href={`mailto:${EMAIL_CONTACTO}`} className={link}>
                {EMAIL_CONTACTO}
              </a>
            </li>
            <li>
              WhatsApp:{' '}
              <a href={WHATSAPP_CONTACTO} target="_blank" rel="noopener noreferrer" className={link}>
                escribinos acá
              </a>
            </li>
            <li>
              Instagram:{' '}
              <a href="https://www.instagram.com/bepartner.lat/" target="_blank" rel="noopener noreferrer" className={link}>
                @bepartner.lat
              </a>
            </li>
          </ul>
        </Seccion>
      </article>
    </PaginaInterna>
  )
}
