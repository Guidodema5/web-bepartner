// Textos y casos de la oferta nueva (Guido, 17/12/2026): portada + una página por cada tipo de negocio.
// Publicadas el 17/12/2026: la portada en /, las rutas en /empresas y /inmobiliarias. La portada anterior quedó en /borrador.
// Criterios: se vende el resultado; no aparecen precio, garantía, duración, nombres de planes ni la palabra "programa".

export const RUTAS = {
  portada: '/',
  empresas: '/empresas',
  inmobiliario: '/inmobiliarias',
}

// Las dos únicas opciones del formulario. Se guardan en la columna "facturacion" de la planilla (tipo de negocio).
export const TIPO_EMPRESA = 'Mayorista, distribuidora o fábrica'
export const TIPO_INMOBILIARIO = 'Inmobiliaria o agente inmobiliario'
export const TIPOS_DE_NEGOCIO = [TIPO_EMPRESA, TIPO_INMOBILIARIO]

// Casos con el mismo formato de la web publicada (Guido, 17/12/2026): logo a la izquierda, a qué se dedica y qué
// cambió a la derecha, y abajo los números grandes de antes y hoy.
type Numero = { numero: string; detalle: string }
export type Caso = {
  id: string
  nombre: string
  rubro: string
  logo?: string
  logoClase?: string
  logoPlaca?: boolean
  texto: string
  hicimos: string
  numeros?: { antes?: Numero; hoy?: Numero; extra?: Numero }
  nota?: string
}

export const CASOS: Record<string, Caso> = {
  derentas: {
    id: 'derentas',
    nombre: 'deRentas',
    rubro: 'De PYME al número 1 en alquiler de autos para Uber',
    logo: '/images/logo-derentas.svg',
    texto:
      'Dependían de los métodos tradicionales y tenían el WhatsApp explotado de consultas que no calificaban. Hoy son la empresa número 1 de su industria y la mayoría de sus clientes llega por lo digital.',
    hicimos: 'Ordenamos cómo consigue clientes por internet, de la publicidad a la venta.',
    numeros: {
      antes: { numero: 'Unas 900', detalle: 'consultas por mes que no calificaban' },
      hoy: { numero: 'Unas 13.000', detalle: 'consultas calificadas por mes' },
      extra: { numero: '20% → 90%', detalle: 'de sus clientes llegan por lo digital' },
    },
    nota: 'Su crecimiento salió en Forbes.',
  },
  paracasa: {
    id: 'paracasa',
    nombre: 'Para Casa',
    rubro: 'Empresa grande y tradicional · Sponsor de la camiseta de Argentinos Juniors',
    logo: '/images/logo-paracasa.png',
    texto: 'Una empresa grande y tradicional que confió en nosotros para su venta mayorista por internet.',
    hicimos: 'Nos encargamos de toda su venta mayorista digital.',
  },
  // Contado desde la venta mayorista, para la página de empresas.
  paracasaMayorista: {
    id: 'paracasa',
    nombre: 'Para Casa',
    rubro: 'Vende por mayor · Sponsor de la camiseta de Argentinos Juniors',
    logo: '/images/logo-paracasa.png',
    texto: 'Una empresa grande y tradicional que vende por mayor. Los negocios que le compran le llegan por internet.',
    hicimos: 'Nos encargamos de toda su venta mayorista digital.',
  },
  repuestos: {
    id: 'repuestos',
    nombre: 'GMX Repuestos',
    rubro: 'Mayorista de repuestos para camiones',
    // Logo original en PNG (Guido, 17/12/2026), sobre placa blanca porque "REPUESTOS" es negro.
    logo: '/images/logo-gmx.png',
    logoPlaca: true,
    texto:
      'Vendía solo en CABA y Provincia de Buenos Aires, con sus vendedores. Hoy le vende a casas de repuestos y talleres de todo el país, de Río Negro a Salta.',
    hicimos: 'Le conseguimos clientes en todo el país y ordenamos su operación con una página propia de pedidos.',
    numeros: {
      antes: { numero: '2 zonas', detalle: 'CABA y Provincia de Buenos Aires' },
      hoy: { numero: 'Unos 80', detalle: 'clientes en todo el país' },
    },
  },
  // Con nombre y logo desde el 17/12/2026 (Guido).
  joyeria: {
    id: 'joyeria',
    nombre: 'Victor Gemas',
    rubro: 'Joyería mayorista',
    logo: '/images/logo-victorgemas.png',
    texto: 'Una joyería mayorista que sumó negocios que le compran por mayor gracias a la publicidad digital.',
    hicimos: 'Le conseguimos negocios que compran por mayor con publicidad digital.',
    numeros: { hoy: { numero: 'x10', detalle: 'su facturación mensual' } },
  },
}

export type Pregunta = { pregunta: string; respuesta: string }

const CUANTO_CUESTA: Pregunta = { pregunta: '¿Cuánto cuesta?', respuesta: 'Depende de tu negocio. Lo vemos en la llamada.' }
const YA_PROBE = 'Se arrancó por los anuncios. Nosotros arrancamos por a quién le vendés, y el formulario filtra a los curiosos.'

export const PREGUNTAS_PORTADA: Pregunta[] = [
  {
    pregunta: '¿Con qué negocios trabajan?',
    respuesta: 'Mayoristas, distribuidores, fábricas, agentes e inmobiliarias que ya venden y tienen quién atienda las consultas.',
  },
  { pregunta: 'Ya probé publicidad y me llegaban curiosos.', respuesta: YA_PROBE },
  {
    pregunta: '¿Qué tengo que hacer yo?',
    respuesta: 'Grabar videos simples con nuestros guiones, atender las consultas rápido y contarnos qué pasa con cada una.',
  },
  CUANTO_CUESTA,
  { pregunta: '¿La llamada tiene algún compromiso?', respuesta: 'No. Si vemos que no te podemos ayudar, te lo decimos.' },
]

export const PREGUNTAS_EMPRESAS: Pregunta[] = [
  {
    pregunta: 'Mis clientes no están en Instagram.',
    respuesta: 'Los dueños de negocios usan Instagram y Facebook como cualquiera. El anuncio y el formulario hacen que solo escriban negocios.',
  },
  { pregunta: 'Ya probé y me escribían particulares.', respuesta: YA_PROBE },
  { pregunta: 'Vendo bien con mis vendedores.', respuesta: 'Vendés hasta donde llega tu red. Con publicidad llegás a negocios de todo el país que hoy no te conocen.' },
  CUANTO_CUESTA,
]

export const PREGUNTAS_INMOBILIARIO: Pregunta[] = [
  { pregunta: 'Ya tengo portales.', respuesta: 'No hace falta dejarlos. Es sumar un canal propio.' },
  { pregunta: 'Ya probé y me escribían curiosos.', respuesta: YA_PROBE },
  { pregunta: 'Vendo bien con referidos.', respuesta: 'Vendés hasta donde llega tu red. Con publicidad llegás a propietarios y compradores que hoy no te conocen.' },
  { pregunta: 'No tengo tiempo de grabar.', respuesta: 'Los guiones y la guía te los damos nosotros. Son videos simples.' },
  CUANTO_CUESTA,
]
