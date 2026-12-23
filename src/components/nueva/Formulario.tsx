'use client'

import { useCallback, useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react'
import { TIPOS_DE_NEGOCIO } from './datos'
import { aparecer, LuzVioleta } from './Bloques'
import { IconoWhatsApp, WHATSAPP_URL } from '../Llamado'
import AvisoPrivacidad from '@/components/AvisoPrivacidad'
import Agenda, { CALCOM_LINK } from './Agenda'
import { AYUDA_TELEFONO, telefonoCompleto } from '@/lib/telefono'
import {
  DECISOR,
  INVERSION_ADS,
  PREGUNTA_DECISOR_QUIEN,
  PREGUNTA_PUNTUALIDAD,
  AGENCIA_ANTES,
  CAPITAL,
  FACTURACION_HOY,
  FACTURACION_META,
  IMPEDIMENTO,
  OBJETIVO,
  URGENCIA,
  type Opciones,
} from '@/lib/preguntas'

// Formulario + agenda (pedido del closer, 22/12/2026). Las mismas preguntas en empresas e inmobiliario; el tipo de
// negocio viene elegido según la página. Se guarda en la planilla por /api/contacto (mismos eventos del píxel) y, si
// hay agenda configurada, en el mismo lugar se abre Cal.com para elegir día y horario. Al agendar lleva a /gracias con
// el nombre y el horario; sin agenda, lleva a /gracias como antes (con recarga completa, para que el píxel cuente la
// visita a /gracias).

// Países para el WhatsApp (el closer: "hoy el campo acepta solo números de Argentina").
const PAISES = [
  { codigo: '54', nombre: 'Argentina' },
  { codigo: '598', nombre: 'Uruguay' },
  { codigo: '56', nombre: 'Chile' },
  { codigo: '595', nombre: 'Paraguay' },
  { codigo: '591', nombre: 'Bolivia' },
  { codigo: '51', nombre: 'Perú' },
  { codigo: '57', nombre: 'Colombia' },
  { codigo: '52', nombre: 'México' },
  { codigo: '34', nombre: 'España' },
  { codigo: '1', nombre: 'Estados Unidos' },
]

// Por etapas (Guido, 22/12/2026): primero los datos de siempre y después el resto, de a poco. Cada etapa se controla
// antes de pasar a la siguiente; se guarda todo junto al final.
const PASOS: { titulo: string; campos: (keyof Datos)[] }[] = [
  {
    titulo: 'Tus datos',
    campos: ['nombre', 'email', 'telefono', 'facturacion', 'url_tienda'],
  },
  {
    titulo: 'Tu negocio hoy',
    campos: ['objetivo', 'facturacion_mes', 'invierte_ads', 'agencia_antes'],
  },
  {
    titulo: 'Adónde querés llegar',
    campos: ['facturacion_meta', 'impedimento', 'urgencia'],
  },
  {
    titulo: 'Antes de la llamada',
    campos: ['capital', 'decisor', 'decisor_quien', 'puntualidad'],
  },
]

type Datos = {
  nombre: string
  pais: string
  telefono: string
  email: string
  facturacion: string
  url_tienda: string
  invierte_ads: string
  objetivo: string
  facturacion_mes: string
  agencia_antes: string
  facturacion_meta: string
  impedimento: string
  urgencia: string
  capital: string
  decisor: string
  decisor_quien: string
  puntualidad: string
}

/** El teléfono completo con su país ("+5491155550142"), o null si no está bien escrito. */
function armarTelefono(pais: string, numero: string): string | null {
  const n = numero.trim()
  if (n.startsWith('+')) return telefonoCompleto(n)
  return pais === '54' ? telefonoCompleto(n) : telefonoCompleto(`+${pais} ${n}`)
}

function irAGracias(nombre: string, inicio?: string) {
  const q = new URLSearchParams({
    nombre: nombre.trim().split(/\s+/)[0] ?? '',
  })
  if (inicio) q.set('inicio', inicio)
  window.location.assign(`/gracias?${q.toString()}`)
}

export default function Formulario({ pagina, tipo }: { pagina: string; tipo?: string }) {
  const [enviando, setEnviando] = useState(false)
  const [fallo, setFallo] = useState(false)
  const [agenda, setAgenda] = useState<{
    nombre: string
    email: string
    telefono: string
  } | null>(null)
  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors },
  } = useForm<Datos>({
    defaultValues: {
      facturacion: tipo ?? '',
      pais: '54',
      invierte_ads: '',
      objetivo: '',
      facturacion_mes: '',
      agencia_antes: '',
      facturacion_meta: '',
      impedimento: '',
      urgencia: '',
      capital: '',
      decisor: '',
    },
  })
  const [paso, setPaso] = useState(0)
  const ultimo = paso === PASOS.length - 1
  const pais = watch('pais')
  const decisor = watch('decisor')

  const enviar = async (data: Datos) => {
    setEnviando(true)
    setFallo(false)
    const telefono = armarTelefono(data.pais, data.telefono) ?? data.telefono
    const { pais: _pais, ...resto } = data

    let guardado = false
    try {
      const r = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...resto,
          decisor_quien: data.decisor === 'Sí' ? data.decisor_quien : '',
          telefono,
          pagina,
          acepto_privacidad: true,
        }),
      })
      guardado = r.ok
    } catch (e) {
      console.error('No se pudo guardar el contacto:', e)
    }

    if (!guardado) {
      setFallo(true)
      setEnviando(false)
      return
    }

    // Lead y Completar registro solo si el contacto se guardó de verdad.
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', { content_name: 'Formulario CTA', pagina })
      window.fbq('track', 'CompleteRegistration', {
        content_name: 'Formulario CTA',
        pagina,
      })
    }

    if (!CALCOM_LINK) {
      // Un momento para que salgan los eventos antes de cambiar de página.
      setTimeout(() => irAGracias(data.nombre), 400)
      return
    }
    setEnviando(false)
    setAgenda({
      nombre: data.nombre.trim(),
      email: data.email.trim(),
      telefono,
    })
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const arribaDelFormulario = () => document.getElementById('formulario-pasos')?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const siguiente = async () => {
    if (!(await trigger(PASOS[paso].campos))) return
    if (typeof window.fbq === 'function')
      window.fbq('trackCustom', 'PasoFormulario', {
        paso: String(paso + 2),
        pagina,
      })
    setPaso(paso + 1)
    arribaDelFormulario()
  }

  const agendado = useCallback(
    (inicio?: string) => {
      if (typeof window.fbq === 'function') window.fbq('track', 'Schedule', { content_name: 'Agenda', pagina })
      setTimeout(() => irAGracias(agenda?.nombre ?? '', inicio), 400)
    },
    [agenda, pagina],
  )

  const campo =
    'w-full rounded-xl border border-linea-fuerte bg-surface-card-2 px-4 py-3 text-text-primary outline-none transition-colors placeholder:text-text-tenue focus:border-violeta-500 focus:bg-surface-card'
  const etiqueta = 'mb-1.5 block text-sm font-medium text-text-primary'
  const error = (msg?: string) => msg && <span className="mt-1 block text-xs text-status-negative">{msg}</span>

  const opciones = (p: Opciones) => (
    <div key={p.id}>
      <label htmlFor={p.id} className={etiqueta}>
        {p.pregunta}
      </label>
      <select id={p.id} {...register(p.id as keyof Datos, { required: 'Elegí una opción' })} className={campo}>
        <option value="" disabled>
          Elegí una opción
        </option>
        {p.opciones.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error(errors[p.id as keyof Datos]?.message)}
    </div>
  )

  if (agenda) {
    return (
      <section id="contacto" className="relative overflow-hidden bg-noche-fondo px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <LuzVioleta />
        <div className="relative mx-auto max-w-5xl">
          <div className="mb-8 text-center">
            <span className="section-label-noche">Último paso</span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-noche-texto sm:text-4xl">
              {agenda.nombre.split(/\s+/)[0]}, elegí día y horario para la llamada
            </h2>
            <p className="mt-4 text-lg text-noche-suave">Ya tenemos tus datos. Reservá el horario que te quede mejor.</p>
          </div>
          <Agenda nombre={agenda.nombre} email={agenda.email} telefono={agenda.telefono} alAgendar={agendado} />
        </div>
      </section>
    )
  }

  return (
    <section id="contacto" className="relative overflow-hidden bg-noche-fondo px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <LuzVioleta />
      <div className="relative mx-auto grid max-w-5xl items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <motion.div {...aparecer} className="text-center lg:sticky lg:top-28 lg:text-left">
          <span className="section-label-noche">Hablemos</span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-noche-texto sm:text-4xl lg:text-5xl">Coordinemos una llamada</h2>
          <p className="mt-5 text-lg leading-relaxed text-noche-suave">
            {CALCOM_LINK
              ? 'Contanos de tu negocio y elegí el día y el horario de la llamada. Vemos tu negocio y si podemos trabajar juntos.'
              : 'Dejanos tus datos y te escribimos por WhatsApp para coordinar una llamada. Vemos tu negocio y si podemos trabajar juntos.'}
          </p>
        </motion.div>

        <motion.div {...aparecer} className="overflow-hidden rounded-tarjeta bg-surface-card p-6 shadow-[0_30px_80px_-30px_rgba(164,107,198,0.45)] sm:p-8">
          <form
            id="formulario-pasos"
            onSubmit={(e) => {
              if (!ultimo) {
                e.preventDefault()
                void siguiente()
                return
              }
              void handleSubmit(enviar)(e)
            }}
            className="flex scroll-mt-28 flex-col gap-4"
          >
            <div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-text-heading">{PASOS[paso].titulo}</span>
                <span className="text-text-secondary">
                  Paso {paso + 1} de {PASOS.length}
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-card-2">
                <div className="h-full rounded-full bg-violeta-500 transition-all duration-300" style={{ width: `${((paso + 1) / PASOS.length) * 100}%` }} />
              </div>
            </div>

            <div className={paso === 0 ? 'flex flex-col gap-4' : 'hidden'}>
              <div>
                <input
                  {...register('nombre', {
                    required: 'Tu nombre y apellido son obligatorios',
                  })}
                  placeholder="Nombre y apellido"
                  autoComplete="name"
                  className={campo}
                />
                {error(errors.nombre?.message)}
              </div>
              <div>
                <input
                  {...register('email', {
                    required: 'Tu email es obligatorio',
                    pattern: {
                      value: /^\S+@\S+\.\S+$/i,
                      message: 'Email inválido',
                    },
                  })}
                  placeholder="Email"
                  type="email"
                  autoComplete="email"
                  className={campo}
                />
                {error(errors.email?.message)}
              </div>
              <div>
                <div className="flex">
                  <select
                    {...register('pais')}
                    aria-label="País"
                    className="w-[116px] shrink-0 rounded-l-xl border border-r-0 border-linea-fuerte bg-surface-card-2 px-2 text-sm text-text-secondary outline-none focus:border-violeta-500"
                  >
                    {PAISES.map((p) => (
                      <option key={p.codigo} value={p.codigo}>
                        +{p.codigo} {p.nombre}
                      </option>
                    ))}
                  </select>
                  <input
                    {...register('telefono', {
                      required: 'Tu WhatsApp es obligatorio',
                      validate: (v, d) => !!armarTelefono(d.pais, v) || AYUDA_TELEFONO,
                    })}
                    placeholder={pais === '54' ? 'WhatsApp (con código de área)' : 'WhatsApp'}
                    type="tel"
                    autoComplete="tel-national"
                    className={`${campo} rounded-l-none`}
                  />
                </div>
                {error(errors.telefono?.message)}
              </div>
              <div>
                <label htmlFor="facturacion" className={etiqueta}>
                  ¿Qué tipo de negocio tenés?
                </label>
                <select
                  id="facturacion"
                  {...register('facturacion', {
                    required: 'Elegí qué tipo de negocio tenés',
                  })}
                  className={campo}
                >
                  <option value="" disabled>
                    Elegí una opción
                  </option>
                  {TIPOS_DE_NEGOCIO.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                {error(errors.facturacion?.message)}
              </div>
              <div>
                <input
                  {...register('url_tienda', {
                    required: 'Tu Instagram es obligatorio',
                  })}
                  placeholder="Instagram de tu negocio"
                  className={campo}
                />
                {error(errors.url_tienda?.message)}
              </div>
            </div>

            <div className={paso === 1 ? 'flex flex-col gap-4' : 'hidden'}>
              {opciones(OBJETIVO)}
              {opciones(FACTURACION_HOY)}

              <div>
                <label htmlFor="invierte_ads" className={etiqueta}>
                  {INVERSION_ADS.pregunta}
                </label>
                <select
                  id="invierte_ads"
                  {...register('invierte_ads', {
                    required: 'Elegí una opción',
                  })}
                  className={campo}
                >
                  <option value="" disabled>
                    Elegí una opción
                  </option>
                  {INVERSION_ADS.opciones.map((o) => (
                    <option key={o.valor} value={o.valor}>
                      {o.texto}
                    </option>
                  ))}
                </select>
                {error(errors.invierte_ads?.message)}
              </div>

              {opciones(AGENCIA_ANTES)}
            </div>

            <div className={paso === 2 ? 'flex flex-col gap-4' : 'hidden'}>
              {opciones(FACTURACION_META)}
              {opciones(IMPEDIMENTO)}
              {opciones(URGENCIA)}
            </div>

            <div className={paso === 3 ? 'flex flex-col gap-4' : 'hidden'}>
              {opciones(CAPITAL)}
              {opciones(DECISOR)}
              {decisor === 'Sí' && (
                <div>
                  <input
                    {...register('decisor_quien', {
                      validate: (v, d) => d.decisor !== 'Sí' || !!v.trim() || 'Contanos quién',
                    })}
                    placeholder={`${PREGUNTA_DECISOR_QUIEN} (por ejemplo, mi socio)`}
                    className={campo}
                  />
                  {error(errors.decisor_quien?.message)}
                </div>
              )}

              <div>
                <label htmlFor="puntualidad" className={etiqueta}>
                  {PREGUNTA_PUNTUALIDAD}
                </label>
                <input
                  id="puntualidad"
                  {...register('puntualidad', {
                    required: 'Contanos, aunque sea "no"',
                  })}
                  placeholder="Por ejemplo: no, ninguno"
                  className={campo}
                />
                {error(errors.puntualidad?.message)}
              </div>
            </div>

            <div className="mt-2 flex items-center gap-3">
              {paso > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setPaso(paso - 1)
                    arribaDelFormulario()
                  }}
                  className="flex items-center gap-1 px-2 py-3 text-sm font-medium text-text-secondary hover:text-text-heading"
                >
                  <ArrowLeft size={16} /> Atrás
                </button>
              )}
              <button type="submit" disabled={enviando} className="btn-primary flex-1 gap-2">
                {enviando ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : ultimo ? (
                  <>
                    Quiero coordinar una llamada <ArrowRight size={18} />
                  </>
                ) : (
                  <>
                    Siguiente <ArrowRight size={18} />
                  </>
                )}
              </button>
            </div>
            {(paso === 0 || ultimo) && <AvisoPrivacidad />}

            {fallo && ultimo && (
              <div className="rounded-xl bg-surface-card-2 p-4 text-center">
                <p className="text-sm text-text-primary">No pudimos guardar tus datos. Escribinos directo por WhatsApp y coordinamos la llamada.</p>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-3 gap-2 text-[15px]">
                  <IconoWhatsApp className="h-[18px] w-[18px]" /> Escribir por WhatsApp
                </a>
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  )
}
