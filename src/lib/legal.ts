// Datos legales del sitio (Guido, 18/12/2026). El domicilio NO se publica.
export const TITULAR = 'Guido Demaria'
export const CUIT = '20-44686490-5'
export const EMAIL_CONTACTO = 'agencia@bepartner.lat'
export const ACTUALIZADO_LEGALES = '18 de diciembre de 2026'
// El mismo número que src/components/Llamado.tsx (ese archivo es de cliente: no se puede importar desde una página del servidor).
export const WHATSAPP_CONTACTO = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5491144709617'}`

// Aviso debajo del botón de los formularios (Guido, 18/12/2026). Este texto exacto se guarda en la planilla con cada
// contacto: si se cambia, los contactos nuevos quedan con el texto nuevo y los viejos con el que aceptaron.
export const TEXTO_CONSENTIMIENTO =
  'Al enviar, aceptás nuestra Política de privacidad y que te contactemos por WhatsApp o mail.'
