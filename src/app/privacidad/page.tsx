import type { Metadata } from 'next'
import PaginaInterna from '@/components/PaginaInterna'
import { TITULAR, CUIT, EMAIL_CONTACTO, ACTUALIZADO_PRIVACIDAD, TEXTO_CONTACTO } from '@/lib/legal'

// Política de privacidad (Guido, 18/12/2026). Describe solo lo que el sitio hace de verdad: el formulario de contacto
// (src/app/api/contacto/route.ts → Google Sheet por Apps Script), el píxel de Meta (src/app/layout.tsx y los eventos de
// los botones y el formulario), el alojamiento en Vercel y los links a WhatsApp e Instagram. Si eso cambia, cambiar acá.
export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: 'Qué datos pide el sitio de Bepartner, para qué se usan, con quién se comparten y cómo pedir que se borren.',
  alternates: { canonical: '/privacidad' },
}

const ruta = [
  { nombre: 'Inicio', url: '/' },
  { nombre: 'Política de privacidad', url: '/privacidad' },
]

function Seccion({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-xl font-semibold tracking-tight text-text-heading">{titulo}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  )
}

const mail = (
  <a href={`mailto:${EMAIL_CONTACTO}`} className="text-text-heading underline underline-offset-2">
    {EMAIL_CONTACTO}
  </a>
)

export default function Privacidad() {
  return (
    <PaginaInterna migas={ruta}>
      <article className="mx-auto max-w-3xl text-[16px] leading-relaxed">
        <span className="section-label">Legales</span>
        <h1 className="section-title mt-3">Política de privacidad</h1>
        <p className="mt-2 text-sm text-text-secondary">Última actualización: {ACTUALIZADO_PRIVACIDAD}</p>

        <p className="mt-8">
          Acá te contamos, en simple, qué datos tuyos recibimos cuando usás www.bepartner.lat, para qué los usamos y qué
          podés hacer con ellos. Cumplimos la Ley 25.326 de Protección de los Datos Personales de Argentina.
        </p>

        <Seccion titulo="Quién es el responsable">
          <p>
            Bepartner es un nombre comercial de {TITULAR} (CUIT {CUIT}), que es el responsable de los datos que se
            recogen en este sitio. Para cualquier consulta sobre tus datos escribinos a {mail}.
          </p>
        </Seccion>

        <Seccion titulo="Qué datos te pedimos">
          <p>Cuando completás el formulario de contacto te pedimos:</p>
          <ul className="list-disc space-y-1 pl-6">
            <li>Tu nombre.</li>
            <li>Tu número de WhatsApp.</li>
            <li>Tu email.</li>
            <li>Qué tipo de negocio tenés, según la página desde la que nos escribís.</li>
            <li>El Instagram de tu negocio.</li>
            <li>Cuánto factura tu negocio, cuánto querés facturar y cuánto invertís por mes en anuncios (en rangos).</li>
            <li>Si ya trabajaste con una agencia, qué te frena hoy y cuánto podrías invertir (en rangos).</li>
          </ul>
          <p>
            Junto con eso guardamos la fecha y hora en que lo enviaste, que aceptaste esta política al enviarlo y lo que
            elegiste en la casilla para que te contactemos por WhatsApp o mail, con el texto exacto que tildaste.
          </p>
          <p>
            También guardamos la dirección de la página desde la que lo enviaste, que puede decir de qué anuncio venís.
            Para no perder ese dato si cambiás de página o volvés otro día, tu navegador recuerda por 90 días por dónde
            llegaste al sitio la primera vez y la última. Lo recibimos solo si enviás el formulario, junto con los códigos
            que el píxel de Meta deja en tu navegador. Si
            reservás una llamada, guardamos el día, el horario y el link de la reunión. Si la vamos a grabar, te lo avisamos
            antes: en ese caso guardamos también lo que se habló, por escrito.
          </p>
          <p>
            Además, mientras navegás, el píxel de Meta (una herramienta de Facebook e Instagram) registra qué páginas
            visitás y algunas acciones: si viste los casos de éxito, qué botones tocás (por ejemplo, el de escribirnos por
            WhatsApp) y si enviaste el formulario. Para eso usa cookies y datos técnicos de tu navegador y tu conexión,
            como la dirección IP.
          </p>
          <p>
            El píxel tiene activadas las coincidencias avanzadas automáticas: cuando completás el formulario, toma tu
            email y tu teléfono (y puede tomar también tu nombre), los cifra en tu navegador (los convierte en un código que
            no se puede leer) y se los manda a Meta, junto con el aviso de que enviaste el formulario y en tus visitas
            siguientes al sitio. Meta los usa para reconocer si tenés una cuenta de Facebook o Instagram y así medir qué
            anuncio te trajo. Más adelante también podemos avisarle a Meta, con esos mismos datos cifrados, si calificaste, si
            agendaste una llamada o si nos contrataste y por qué monto. Lo demás que escribís en el formulario no le llega a
            Meta.
          </p>
          <p>No te pedimos datos sensibles ni datos de pago, y el sitio no tiene cuentas ni contraseñas.</p>
        </Seccion>

        <Seccion titulo="Para qué los usamos">
          <ul className="list-disc space-y-1 pl-6">
            <li>Para responderte por tu consulta y coordinar una llamada, por WhatsApp o por email.</li>
            <li>
              Para escribirte por nuestros servicios, por WhatsApp o por email. Solo si lo aceptaste: en el formulario hay una
              casilla, que no viene marcada, con este texto: «{TEXTO_CONTACTO}»
            </li>
            <li>Para ver si tu negocio encaja con lo que hacemos antes de hablar.</li>
            <li>Para guardar constancia de que aceptaste esta política al enviar el formulario.</li>
            <li>
              Para medir cuánta gente nos contacta desde nuestros anuncios en Facebook e Instagram, mejorarlos y mostrarlos
              a personas parecidas a quienes ya nos visitaron.
            </li>
          </ul>
          <p>
            Podés pedir la baja cuando quieras: respondé «baja» al mensaje que te mandamos, o escribinos a {EMAIL_CONTACTO}. No
            te volvemos a escribir.
          </p>
          <p>No vendemos ni alquilamos tus datos.</p>
        </Seccion>

        <Seccion titulo="Con quién se comparten">
          <p>Para que el sitio funcione usamos estos proveedores, que guardan o procesan datos por nosotros:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong className="text-text-heading">Vercel</strong>: aloja el sitio. Recibe los datos del formulario en el
              momento de enviarlo y registra datos técnicos de cada visita, como la dirección IP.
            </li>
            <li>
              <strong className="text-text-heading">Google</strong>: los datos del formulario se guardan en una planilla de
              Google (Google Sheets) a la que solo accede nuestro equipo. Las llamadas son por Google Meet.
            </li>
            <li>
              <strong className="text-text-heading">Supabase</strong>: guarda la base de nuestro sistema de contactos (CRM),
              donde también quedan los datos del formulario y de la reunión. Solo accede nuestro equipo.
            </li>
            <li>
              <strong className="text-text-heading">Cal.com</strong>: es la agenda donde elegís el día y el horario. Recibe tu
              nombre, tu email y tu WhatsApp.
            </li>
            <li>
              <strong className="text-text-heading">Fathom y Anthropic</strong>: solo si grabamos la llamada. Fathom la pasa a
              texto y Anthropic (una inteligencia artificial) la analiza para que atendamos mejor.
            </li>
            <li>
              <strong className="text-text-heading">Meta</strong> (Facebook e Instagram): recibe la información del píxel
              que te contamos arriba, incluidos tu email y tu teléfono cifrados. Meta la usa según su propia{' '}
              <a
                href="https://www.facebook.com/privacy/policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-heading underline underline-offset-2"
              >
                política de privacidad
              </a>
              .
            </li>
          </ul>
          <p>
            Si tocás un botón de WhatsApp o de Instagram, salís de este sitio y esa conversación o visita queda sujeta a las
            reglas de esas aplicaciones.
          </p>
          <p>
            Estos proveedores pueden guardar los datos en servidores fuera de Argentina, por ejemplo en Estados Unidos.
          </p>
        </Seccion>

        <Seccion titulo="Cuánto tiempo los guardamos">
          <p>
            Guardamos los datos del formulario mientras estemos en contacto y hasta 2 años después del último contacto, o
            hasta que nos pidas que los borremos, lo que pase primero. Si llegás a ser cliente, los conservamos mientras dure
            el servicio y el tiempo que pida la ley.
          </p>
          <p>
            Los datos del píxel los guarda Meta según sus propios plazos. Podés borrar las cookies desde tu navegador y
            elegir qué anuncios ves desde la configuración de tu cuenta de Facebook o Instagram.
          </p>
        </Seccion>

        <Seccion titulo="Tus derechos y cómo pedir que borremos tus datos">
          <p>
            Podés pedirnos ver qué datos tuyos tenemos, corregirlos, actualizarlos o borrarlos. Escribinos a {mail} desde
            el email que nos dejaste (o contanos tu nombre y tu WhatsApp para encontrarte) y decinos qué querés hacer.
          </p>
          <p>
            Te respondemos dentro de los plazos de la ley: 10 días corridos si pedís ver tus datos y 5 días hábiles si
            pedís corregirlos o borrarlos.
          </p>
          <p className="text-sm text-text-secondary">
            El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en forma
            gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al efecto conforme lo
            establecido en el artículo 14, inciso 3 de la Ley Nº 25.326. La AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en
            su carácter de Órgano de Control de la Ley Nº 25.326, tiene la atribución de atender las denuncias y reclamos
            que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia
            de protección de datos personales.
          </p>
        </Seccion>

        <Seccion titulo="Cambios">
          <p>
            Si cambiamos lo que hace el sitio con tus datos, actualizamos esta página y la fecha de arriba.
          </p>
        </Seccion>
      </article>
    </PaginaInterna>
  )
}
