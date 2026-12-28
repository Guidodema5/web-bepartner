// Preguntas del formulario de contacto (pedido del closer, 22/12/2026), iguales para empresas e inmobiliario.
// Cada pregunta guarda el texto de la opción elegida, así la planilla se lee sin traducir nada.
// Todos los montos van en dólares (closer y Guido, 23/12/2026): el WhatsApp acepta países de toda Latinoamérica.
// Guido, 23/12/2026: para bajar la fricción se dejaron de mostrar OBJETIVO y PUNTUALIDAD (y el tipo de negocio, que sale
// de la página). Quedan acá, con sus columnas, por si vuelven. URGENCIA y DECISOR volvieron el 28/12/2026 (Diego).

export type Opciones = { id: string; pregunta: string; opciones: string[] }

const RANGOS_FACTURACION = [
  'Menos de USD 5.000',
  'De USD 5.000 a 30.000',
  'De USD 30.000 a 100.000',
  'Más de USD 100.000',
]

export const OBJETIVO: Opciones = {
  id: 'objetivo',
  pregunta: '¿Cuál es tu objetivo principal hoy?',
  opciones: ['Conseguir más clientes', 'Que más gente conozca tu marca'],
}
export const FACTURACION_HOY: Opciones = {
  id: 'facturacion_mes',
  pregunta: '¿Cuánto factura tu negocio por mes?',
  opciones: RANGOS_FACTURACION,
}
export const AGENCIA_ANTES: Opciones = {
  id: 'agencia_antes',
  pregunta: '¿Trabajaste antes con una agencia?',
  opciones: ['Sí', 'No'],
}
export const FACTURACION_META: Opciones = {
  id: 'facturacion_meta',
  pregunta: '¿Cuánto querés facturar por mes de acá a tres meses?',
  opciones: RANGOS_FACTURACION,
}
export const IMPEDIMENTO: Opciones = {
  id: 'impedimento',
  pregunta: '¿Qué te impide hoy llegar a ese objetivo?',
  // En palabras de alguien que no sabe de digital (Guido, 23/12/2026).
  opciones: [
    'Dependo de que me recomienden',
    'Le vendo siempre a los mismos clientes',
    'Me consultan muchos, pero pocos compran',
    'Hice publicidad y no me funcionó',
    'No sé cómo vender por internet',
  ],
}
export const URGENCIA: Opciones = {
  id: 'urgencia',
  pregunta: '¿Qué tan pronto lo querés resolver?',
  opciones: ['Ya mismo', 'En 2 a 4 semanas', 'En unos meses', 'Todavía no sé'],
}
export const CAPITAL: Opciones = {
  id: 'capital',
  pregunta: '¿Cuánto capital tenés disponible para invertir si te podemos ayudar a crecer?',
  opciones: ['Menos de USD 500', 'De USD 500 a 1.500', 'De USD 1.500 a 3.000', 'Más de USD 3.000'],
}
export const DECISOR: Opciones = {
  id: 'decisor',
  pregunta: 'Si decidís empezar a trabajar con nosotros, ¿hay alguien más que tenga que estar para tomar la decisión?',
  opciones: ['Sí', 'No'],
}
export const PREGUNTA_DECISOR_QUIEN = '¿Quién?'
export const PREGUNTA_PUNTUALIDAD = '¿Hay algo que te impida estar puntual en la reunión?'

// Se guardan con su código en la columna invierte_ads. Códigos nuevos al pasar a dólares, para no mezclarlos con los
// contactos anteriores, que contestaron en pesos.
export const INVERSION_ADS = {
  pregunta: '¿Cuánto invertís hoy por mes en anuncios?',
  opciones: [
    { valor: 'todavia_no', texto: 'Todavía no invierto' },
    { valor: 'menos_300usd', texto: 'Menos de USD 300' },
    { valor: '300_1000usd', texto: 'De USD 300 a 1.000' },
    { valor: 'mas_1000usd', texto: 'Más de USD 1.000' },
  ],
}

/** Códigos en pesos de los contactos anteriores al 23/12/2026: se siguen leyendo si se reenvían al CRM. */
export const INVERSION_ADS_EN_PESOS: Record<string, string> = {
  menos_500k: 'Menos de $500.000',
  '500k_2m': '$500.000 a $2.000.000',
  mas_2m: 'Más de $2.000.000',
}

/** Lo que se anota cuando la persona entró por la portada, donde no se sabe el tipo de negocio. */
export const SIN_TIPO = 'Sin especificar (entró por la portada)'

/** Columnas nuevas de la planilla, al final, en este orden (docs/apps-script-contactos.gs). */
export const CAMPOS_NUEVOS = [
  'objetivo',
  'facturacion_mes',
  'agencia_antes',
  'facturacion_meta',
  'impedimento',
  'urgencia',
  'capital',
  'decisor',
  'decisor_quien',
  'puntualidad',
] as const

/** Las respuestas nuevas en un solo texto, para la columna "desafio" (que no se usaba): se leen aunque la planilla todavía no tenga las columnas nuevas. */
export function resumenRespuestas(r: Partial<Record<(typeof CAMPOS_NUEVOS)[number], string>>): string {
  const linea = (p: string, v?: string) => (v ? `${p} ${v}` : '')
  return [
    linea(OBJETIVO.pregunta, r.objetivo),
    linea(FACTURACION_HOY.pregunta, r.facturacion_mes),
    linea(AGENCIA_ANTES.pregunta, r.agencia_antes),
    linea(FACTURACION_META.pregunta, r.facturacion_meta),
    linea(IMPEDIMENTO.pregunta, r.impedimento),
    linea(URGENCIA.pregunta, r.urgencia),
    linea(CAPITAL.pregunta, r.capital),
    linea('¿Alguien más decide?', r.decisor === 'Sí' && r.decisor_quien ? `Sí, ${r.decisor_quien}` : r.decisor),
    linea(PREGUNTA_PUNTUALIDAD, r.puntualidad),
  ]
    .filter(Boolean)
    .join('\n')
}
