'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Factory, Home } from 'lucide-react'
import { aparecer, Cabecera, Cierre, Pie, Resaltado, Seccion, WhatsAppFlotante } from './Bloques'
import { Portada } from './Secciones'
import { Diferencial, Historia, NoEsParaVos, Situacion, type DatosSituacion } from './Comunes'
import { AppBepartner, QueCambia, Sistema } from './Sistema'
import Casos from './Casos'
import Formulario from './Formulario'
import Preguntas from './Preguntas'
import { DIFERENCIAL, PREGUNTAS_PORTADA, RUTAS } from './datos'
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
const situaciones: DatosSituacion[] = [
  {
    titulo: 'Dependés de los métodos tradicionales para vender',
    puntos: [
      { icono: 'red', texto: 'Le vendés siempre a la misma red.' },
      { icono: 'meses', texto: 'Tenés meses buenos y meses muertos.' },
      { icono: 'reloj', texto: 'Sentís que te estás quedando atrás en lo digital.' },
    ],
  },
  {
    titulo: 'Lo probaste y no funcionó',
    puntos: [
      { icono: 'plata', texto: 'Pusiste plata en publicidad y no viste ventas.' },
      { icono: 'mensajes', texto: 'Se te llenó el WhatsApp de curiosos.' },
      { icono: 'tiempo', texto: 'Tus vendedores perdieron tiempo.' },
    ],
  },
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

        <Situacion situaciones={situaciones}>
          <Cierre ubicacion="Situacion" pagina={PAGINA} />
        </Situacion>

        <Diferencial items={DIFERENCIAL} />

        <Casos pagina={PAGINA} />

        <Sistema pasos={sistema} />

        <QueCambia cambio={cambio} />

        <AppBepartner pagina={PAGINA} />

        <Historia />

        <NoEsParaVos items={noEsParaVos} pagina={PAGINA} />

        <Formulario pagina={PAGINA} />

        <Preguntas preguntas={PREGUNTAS_PORTADA} pagina={PAGINA} />
      </main>
      <Pie />
      <WhatsAppFlotante pagina={PAGINA} />
    </>
  )
}
