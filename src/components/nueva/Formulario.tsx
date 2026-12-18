'use client'

import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { ArrowRight, Loader2 } from 'lucide-react'
import { TIPOS_DE_NEGOCIO } from './datos'
import { aparecer, BotonWhatsApp, LuzVioleta } from './Bloques'
import { IconoWhatsApp, WHATSAPP_URL } from '../Llamado'
import AvisoPrivacidad from '@/components/AvisoPrivacidad'
import CuidadosFormulario, { datosDeLaPagina, nuevoIdDeEnvio, type CamposDeCuidado } from '@/components/CuidadosFormulario'
import { paraEnviar } from '@/lib/formulario'
import { AYUDA_TELEFONO, telefonoCompleto } from '@/lib/telefono'

// El mismo formulario de hoy (mismos campos, misma planilla por /api/contacto, mismos eventos del píxel), con solo dos
// tipos de negocio. En cada página de ruta el tipo viene elegido. Si se guarda, lleva a /gracias, donde Meta mide la
// conversión (con recarga completa, para que el píxel cuente la visita a /gracias).
type Datos = {
  nombre: string
  telefono: string
  email: string
  invierte_ads: string
  url_tienda: string
  facturacion: string
} & CamposDeCuidado

export default function Formulario({ pagina, tipo }: { pagina: string; tipo?: string }) {
  const [enviando, setEnviando] = useState(false)
  const [fallo, setFallo] = useState(false)
  const idEnvio = useRef(nuevoIdDeEnvio())
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Datos>({ defaultValues: { facturacion: tipo ?? '', invierte_ads: '', acepto_contacto: false, ref_interna: '' } })

  const enviar = async (data: Datos) => {
    setEnviando(true)
    setFallo(false)
    const telefono = data.telefono.trim().startsWith('+') ? data.telefono.trim() : `+54 ${data.telefono.trim()}`

    let guardado = false
    try {
      const r = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(paraEnviar({ ...data, telefono }, datosDeLaPagina(idEnvio.current))),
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
      window.fbq('track', 'CompleteRegistration', { content_name: 'Formulario CTA', pagina })
    }
    // Un momento para que salgan los eventos antes de cambiar de página.
    setTimeout(() => window.location.assign('/gracias'), 400)
  }

  const campo =
    'w-full rounded-xl border border-linea-fuerte bg-surface-card-2 px-4 py-3 text-text-primary outline-none transition-colors placeholder:text-text-tenue focus:border-violeta-500 focus:bg-surface-card'
  const error = (msg?: string) => msg && <span className="mt-1 block text-xs text-status-negative">{msg}</span>

  return (
    <section id="contacto" className="relative overflow-hidden bg-noche-fondo px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <LuzVioleta />
      <div className="relative mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <motion.div {...aparecer} className="text-center lg:text-left">
          <span className="section-label-noche">Hablemos</span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-noche-texto sm:text-4xl lg:text-5xl">
            Coordinemos una llamada
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-noche-suave">
            Dejanos tus datos y te escribimos por WhatsApp para coordinar una llamada. Vemos tu negocio y si podemos trabajar juntos.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
            <p className="text-sm text-noche-suave">¿Preferís escribirnos?</p>
            <BotonWhatsApp ubicacion="Formulario" pagina={pagina} noche />
          </div>
        </motion.div>

        <motion.div
          {...aparecer}
          className="overflow-hidden rounded-tarjeta bg-surface-card p-6 shadow-[0_30px_80px_-30px_rgba(164,107,198,0.45)] sm:p-8"
        >
          <form onSubmit={handleSubmit(enviar)} className="relative flex flex-col gap-3">
            <div>
              <input {...register('nombre', { required: 'Tu nombre es obligatorio' })} placeholder="Nombre" className={campo} />
              {error(errors.nombre?.message)}
            </div>
            <div>
              <div className="flex">
                <span className="flex items-center rounded-l-xl border border-r-0 border-linea-fuerte bg-surface-card-2 px-3 text-sm text-text-secondary">
                  +54
                </span>
                <input
                  {...register('telefono', {
                    required: 'Tu WhatsApp es obligatorio',
                    validate: (v) => telefonoCompleto(v.trim().startsWith('+') ? v : `+54 ${v}`) !== null || AYUDA_TELEFONO,
                  })}
                  placeholder="WhatsApp (con código de área)"
                  type="tel"
                  className={`${campo} rounded-l-none`}
                />
              </div>
              {error(errors.telefono?.message)}
            </div>
            <div>
              <input
                {...register('email', { required: 'Tu email es obligatorio', pattern: { value: /^\S+@\S+$/i, message: 'Email inválido' } })}
                placeholder="Email"
                type="email"
                className={campo}
              />
              {error(errors.email?.message)}
            </div>
            <div>
              <select {...register('facturacion', { required: 'Elegí qué tipo de negocio tenés' })} className={campo}>
                <option value="" disabled>
                  ¿Qué tipo de negocio tenés?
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
              <input {...register('url_tienda', { required: 'Tu Instagram es obligatorio' })} placeholder="Instagram de tu negocio" className={campo} />
              {error(errors.url_tienda?.message)}
            </div>
            <div>
              <select {...register('invierte_ads', { required: 'Elegí una opción' })} className={campo}>
                <option value="" disabled>
                  ¿Cuánto invertís hoy en anuncios por mes?
                </option>
                <option value="todavia_no">Todavía no invierto</option>
                <option value="menos_500k">Menos de $500.000</option>
                <option value="500k_2m">$500.000 a $2.000.000</option>
                <option value="mas_2m">Más de $2.000.000</option>
              </select>
              {error(errors.invierte_ads?.message)}
            </div>


            <CuidadosFormulario register={register} error={errors.acepto_contacto?.message} />
            <button type="submit" disabled={enviando} className="btn-primary w-full gap-2">
              {enviando ? <Loader2 size={18} className="animate-spin" /> : <>Quiero coordinar una llamada <ArrowRight size={18} /></>}
            </button>
            <AvisoPrivacidad />

            {fallo && (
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
