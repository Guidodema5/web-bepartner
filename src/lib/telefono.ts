// ¿El teléfono está completo? Se controla antes de enviar (en el navegador) y otra vez en el servidor.
// Es la misma regla que usa el CRM para reconocer a una persona: en Argentina, código de área + número = 10 dígitos,
// se escriba como se escriba (con 0, con 15, con +54 9). De otro país vale si empieza con + y tiene un largo posible.

/** Saca el 15 que va después del código de área (de 2, 3 o 4 dígitos). */
function sinQuince(d: string): string | null {
  const candidatos = [2, 3, 4]
    .filter((largo) => d.slice(largo, largo + 2) === '15' && (largo !== 2 || d.startsWith('11')))
    .map((largo) => d.slice(0, largo) + d.slice(largo + 2))
    .filter((c) => c.length === 10)
  return candidatos[0] ?? null
}

function argentino(digitos: string): string | null {
  let d = digitos
  if (d.startsWith('54') && d.length >= 12) d = d.slice(2)
  if (d.startsWith('0')) d = d.slice(1)
  // El 9 de los celulares escritos en formato internacional (+54 9 …).
  if (d.length === 11 && d.startsWith('9')) d = d.slice(1)
  if (d.length === 12 || (d.length === 13 && d.startsWith('9'))) {
    const q = sinQuince(d.length === 13 ? d.slice(1) : d)
    if (!q) return null
    d = q
  }
  return d.length === 10 && !d.startsWith('0') ? d : null
}

/**
 * Devuelve el teléfono listo para guardar ("+54 11 5555 0142" → "+541155550142"), o null si no está completo.
 * El formulario muestra "+54" adelante: lo que se escribe sin "+" se toma como argentino.
 */
export function telefonoCompleto(texto: string): string | null {
  const limpio = texto.trim()
  if (/[a-zA-Z]/.test(limpio)) return null
  const digitos = limpio.replace(/\D/g, '')
  if (digitos.length < 8 || digitos.length > 15) return null
  // Diez veces el mismo número no es un teléfono.
  if (/^(\d)\1+$/.test(digitos.slice(-8))) return null
  const internacional = limpio.startsWith('+') ? digitos : digitos.startsWith('00') ? digitos.slice(2) : null
  if (internacional && !internacional.startsWith('54')) return internacional.length >= 8 ? `+${internacional}` : null
  // Con "+54" adelante, lo que sigue es el número: si no trae código de área, no está completo.
  const local = argentino(internacional ? internacional.slice(2) : digitos)
  return local ? `+54${local}` : null
}

export const AYUDA_TELEFONO = 'Revisá el número: va con código de área, por ejemplo 11 5555 0142'
