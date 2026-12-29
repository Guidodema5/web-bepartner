// Datos legales del sitio (Guido, 18/12/2026). El domicilio NO se publica.
export const TITULAR = 'Guido Demaria'
export const CUIT = '20-44686490-5'
export const EMAIL_CONTACTO = 'agencia@bepartner.lat'
export const ACTUALIZADO_LEGALES = '18 de diciembre de 2026'
export const ACTUALIZADO_PRIVACIDAD = '29 de diciembre de 2026'
// El mismo número que src/components/Llamado.tsx (ese archivo es de cliente: no se puede importar desde una página del servidor).
export const WHATSAPP_CONTACTO = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5491125276593'}`

// Aviso debajo del botón de los formularios (Guido, 29/12/2026): al enviar, la persona acepta que la contactemos y la
// política. Reemplaza a la casilla, que generaba fricción. Este texto exacto se guarda con cada contacto, en la planilla
// y en el CRM: si se cambia, los contactos nuevos quedan con el texto nuevo y los viejos con el que aceptaron.
// Tiene que estar siempre a la vista en el formulario: sin aviso no hay permiso.
export const AVISO_CONTACTO = 'Al enviar, aceptás que Bepartner te contacte por WhatsApp o mail por tu consulta y sus servicios, y nuestra '
export const TEXTO_CONSENTIMIENTO = `${AVISO_CONTACTO}Política de privacidad.`

// La casilla que tuvo el formulario del 18 al 29/12/2026. Queda para quien tenga abierta la página de antes.
export const TEXTO_CONTACTO =
  'Acepto que Bepartner me contacte por WhatsApp o mail por esta consulta y por sus servicios. Puedo pedir la baja cuando quiera.'
