'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Factory, Home } from 'lucide-react'
import { aparecer, Cabecera, Cierre, Pie, Resaltado, Seccion, WhatsAppFlotante } from './Bloques'
import Image from 'next/image'
import { Portada, Tarjetas } from './Secciones'
import { AppBepartner, QueCambia, Sistema } from './Sistema'
import Casos from './Casos'
import Formulario from './Formulario'
import Preguntas from './Preguntas'
import { PREGUNTAS_PORTADA, RUTAS } from './datos'
import { medir } from '../Llamado'

const PAGINA = 'Portada'

// Portada con la oferta madre (Guido, 17/12/2026), la principal de bepartner.lat. Botones en una sección sí y otra
// no: portada, situación, casos, App y no es para vos; al final, el formulario.
// La sección de tipo de negocio reparte a cada uno a su página.

const tipos = [
  {
    href: RUTAS.empresas,
    icono: Factory,
    titulo: 'Mayoristas, distribuidores y fábricas',
    texto: 'Vendele a todo el país, no solo a tu red de siempre.',
  },
  {
    href: RUTAS.inmobiliario,
    icono: Home,
    titulo: 'Agentes e inmobiliarias',
    texto: 'Captá y vendé más propiedades sin depender de referidos ni portales.',
  },
]

// La única vez que aparece el problema.
const situaciones = [
  {
    titulo: 'Dependés de los métodos tradicionales para vender',
    texto:
      'Vendés con vendedores, referidos o boca en boca, siempre a tu misma red. Hay meses buenos y meses muertos. Sabés que tenés que estar en digital y sentís que te estás quedando atrás.',
  },
  {
    titulo: 'Lo probaste y no funcionó',
    texto:
      'Pusiste plata con una agencia, un freelancer o por tu cuenta. Se te llenó el WhatsApp de curiosos que preguntan el precio y desaparecen. Tus vendedores perdieron tiempo y no viste ventas.',
  },
]

// Lo más importante de la oferta, sin desglosar (Guido, 17/12/2026): el foco está en que tenemos un sistema.
const diferencial = [
  'Otras agencias llenan tu WhatsApp y miden mensajes; nosotros medimos ventas.',
  'Un sistema propio que trabaja antes de la publicidad, durante y después de cada contacto.',
  'Trabajamos con tu equipo después de cada contacto, hasta la venta.',
  'Trabajamos con pocas empresas, y nos involucramos en cada una.',
]

const sistema = [
  { titulo: 'A quién le vendés', texto: 'Quién te compra de verdad y dónde está.' },
  { titulo: 'Por qué te eligen', texto: 'Por qué te tiene que elegir a vos y no a tu competencia.' },
  { titulo: 'Qué le decís y dónde', texto: 'Anuncios que le hablan solo a ese cliente y que venden.' },
  { titulo: 'Una página que filtra', texto: 'Para que te escriban los que pueden comprar, no curiosos.' },
]

const cambio = {
  hoy: ['Le vendés siempre a la misma red.', 'Perdés tiempo con curiosos que preguntan y desaparecen.', 'No sabés qué te trae ventas.'],
  con: ['Te compran clientes nuevos que hoy no te conocen.', 'Tu equipo habla con gente que puede comprar.', 'Sabés qué anuncio te trae clientes.'],
}

const noEsParaVos = ['Todavía no vendés.', 'No tenés quién atienda las consultas.', 'No vas a invertir en publicidad.', 'Buscás magia sin proceso.']

export default function PaginaPortada() {
  return (
    <>
      <Cabecera pagina={PAGINA} />
      <main>
        <Portada
          aQuien="Para mayoristas, distribuidores, fábricas e inmobiliarias"
          titulo={
            <>
              Conseguí <Resaltado>clientes calificados</Resaltado> con la publicidad digital
            </>
          }
          bajada="Sin depender de los métodos tradicionales ni perder plata con curiosos que no compran."
          pagina={PAGINA}
        />

        <Seccion id="tipo" etiqueta="Tu negocio" titulo="¿Qué tipo de negocio tenés?">
          <div className="grid gap-5 md:grid-cols-2">
            {tipos.map((t) => {
              const Icono = t.icono
              return (
                <motion.a
                  key={t.href}
                  href={t.href}
                  {...aparecer}
                  onClick={() => medir('ElegirRuta', { ruta: t.titulo, pagina: PAGINA })}
                  className="tarjeta group flex flex-col p-7 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-25px_rgba(117,61,148,0.5)] sm:p-8"
                >
                  <span className="icono h-12 w-12">
                    <Icono size={22} strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-text-heading">{t.titulo}</h3>
                  <p className="mt-2 text-[17px] text-text-secondary">{t.texto}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-violeta-600">
                    Ver cómo te ayudamos <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </motion.a>
              )
            })}
          </div>
        </Seccion>

        <Seccion id="situacion" etiqueta="Tu situación" titulo="Seguramente estás en una de estas dos">
          <div className="grid gap-5 md:grid-cols-2">
            {situaciones.map((s, i) => (
              <motion.div key={s.titulo} {...aparecer} className="tarjeta p-7 sm:p-8">
                <span className="section-label text-violeta-600">Situación {i + 1}</span>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-text-heading">{s.titulo}</h3>
                <p className="mt-3 text-[17px] leading-relaxed text-text-secondary">{s.texto}</p>
              </motion.div>
            ))}
          </div>
          <Cierre ubicacion="Situacion" pagina={PAGINA} />
        </Seccion>

        <Seccion
          id="diferencial"
          etiqueta="Por qué Bepartner"
          titulo={
            <>
              Tenemos un sistema que se enfoca en <span className="text-violeta-600">tus ventas</span>, no en la cantidad de consultas
            </>
          }
        >
          <Tarjetas items={diferencial} />
        </Seccion>

        <Casos pagina={PAGINA} />

        <Sistema pasos={sistema} />

        <QueCambia cambio={cambio} />

        <AppBepartner pagina={PAGINA} />

        <Historia />

        <Seccion id="no-es-para-vos" etiqueta="Antes de escribirnos" titulo="Esto no es para vos si…" ancho="max-w-4xl">
          <Tarjetas items={noEsParaVos} icono="x" />
          <Cierre ubicacion="No es para vos" pagina={PAGINA} />
        </Seccion>

        <Formulario pagina={PAGINA} />

        <Preguntas preguntas={PREGUNTAS_PORTADA} pagina={PAGINA} />
      </main>
      <Pie />
      <WhatsAppFlotante pagina={PAGINA} />
    </>
  )
}

/** Nuestra historia (Guido, 17/12/2026: con foto, más explicada y con el título de la web anterior). */
function Historia() {
  return (
    <section id="historia" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <motion.div {...aparecer} className="tarjeta mx-auto grid max-w-5xl items-center gap-2 p-7 sm:p-10 md:grid-cols-[240px_1fr] md:gap-12">
        <div className="relative mx-auto aspect-[4/5] w-44 overflow-hidden rounded-2xl md:w-full">
          <Image src="/demaria.jpg" alt="Guido Demaria, fundador de Bepartner" fill sizes="240px" className="object-cover object-[35%_30%]" />
        </div>
        <div className="mt-6 flex flex-col justify-center md:mt-0">
          <span className="section-label text-violeta-600">Nuestra historia</span>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-text-heading sm:text-4xl">
            No somos una agencia más
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-text-secondary">
            Hace 6 años arrancamos como cualquier agencia: packs de publicidad, muchas consultas y reportes de mensajes. Los
            mensajes llegaban, pero las ventas de nuestros clientes no crecían.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-text-secondary">
            Por eso reconstruimos Bepartner desde cero, con un sistema que se enfoca en lo único que importa: que vendas.
          </p>
          <blockquote className="mt-7 border-l-2 border-violeta-500 pl-5 text-lg font-medium leading-snug tracking-tight text-text-heading">
            “Creé Bepartner porque me cansé de ver agencias que cobran por prender campañas y no se involucran en si el
            negocio crece o no.”
          </blockquote>
          <p className="mt-3 pl-5 text-sm text-text-secondary">Guido Demaria, fundador</p>
        </div>
      </motion.div>
    </section>
  )
}
