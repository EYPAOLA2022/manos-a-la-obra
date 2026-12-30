// Contenido de la página: servicios, fotos, zona y preguntas.

export const servicios = [
  { icono: 'marco', titulo: 'Marcos de puertas', texto: 'Instalación y arreglo de marcos para puertas de casa.', lista: ['Marcos nuevos e instalación', 'Cambio o reparación de marcos', 'Ajuste de puertas que no cierran'] },
  { icono: 'ventana', titulo: 'Marcos de ventanas', texto: 'Marcos firmes y bien ajustados para tus ventanas.', lista: ['Marcos para ventanas', 'Reparación y ajuste', 'Cambio de marcos dañados'] },
  { icono: 'soldar', titulo: 'Soldadura', texto: 'Trabajos en metal hechos en tu casa o a la medida.', lista: ['Rejas y protectores', 'Portones y puertas metálicas', 'Estructuras y reparaciones'] },
  { icono: 'arreglo', titulo: 'Arreglos varios', texto: 'Esos arreglos de la casa que llevas tiempo aplazando.', lista: ['Arreglos generales del hogar', 'Reparaciones pequeñas', 'Mantenimiento'] },
  { icono: 'poda', titulo: 'Poda y jardín', texto: 'Árboles y arbustos en orden y sin riesgos.', lista: ['Poda de árboles y arbustos', 'Mantenimiento de jardín', 'Retiro de ramas'] },
];

export const ventajas = [
  { titulo: 'Diagnóstico sin costo si tomas el servicio', texto: 'Si decides no hacer el trabajo, el diagnóstico cuesta $30.000 y se paga después de la visita.' },
  { titulo: 'Materiales con factura', texto: 'Los materiales se acuerdan contigo y se presentan las facturas de compra.' },
  { titulo: 'Trabajos con garantía', texto: 'Cada trabajo queda con garantía.' },
  { titulo: 'Pagos fáciles', texto: 'En efectivo o por transferencia.' },
];

export const puntosInicio = [
  'Diagnóstico sin costo si tomas el servicio',
  'Trabajos con garantía',
  'Materiales con factura de compra',
  'Pago en efectivo o transferencia',
];

export const categorias = [
  { id: 'todos', nombre: 'Todos' },
  { id: 'soldadura', nombre: 'Soldadura y rejas' },
  { id: 'cubiertas', nombre: 'Cubiertas' },
  { id: 'obra', nombre: 'Obra civil' },
  { id: 'arreglos', nombre: 'Arreglos' },
  { id: 'tanques', nombre: 'Tanques y tuberías' },
  { id: 'mallas', nombre: 'Mallas y cercas' },
];

// Las fotos están en public/fotos. Cada trabajo puede tener una o varias fotos.
// Para agregar uno, pon las fotos ahí y añade un bloque. Los 8 primeros se ven
// de entrada; el resto aparece con el botón "Ver todos los trabajos".
export const trabajos = [
  { cat: 'soldadura', titulo: 'Puerta en reja con corte láser', fotos: [
    { archivo: 'reja-laser-2', texto: 'Vista completa' },
    { archivo: 'reja-laser-1', texto: 'Detalle del diseño' },
  ] },
  { cat: 'soldadura', titulo: 'Portón metálico en fabricación', fotos: [{ archivo: 'porton-fabricacion' }] },
  { cat: 'cubiertas', titulo: 'Impermeabilización junto al muro', fotos: [
    { archivo: 'cubierta-1', texto: 'En proceso' },
    { archivo: 'video-1', texto: 'Terminada' },
  ] },
  { cat: 'obra', titulo: 'Reductor de velocidad nuevo', fotos: [
    { archivo: 'desague-antes', texto: 'Demolición' },
    { archivo: 'desague-1', texto: 'Excavación' },
    { archivo: 'desague-2', texto: 'Relleno' },
  ] },
  { cat: 'soldadura', titulo: 'Entrada en rejas para conjunto', fotos: [{ archivo: 'entrada-rejas' }] },
  { cat: 'tanques', titulo: 'Arreglo de tuberías y tanques de suministro', fotos: [{ archivo: 'tanque-elevado' }] },
  { cat: 'mallas', titulo: 'Cerramiento en malla', fotos: [{ archivo: 'video-2' }] },
  { cat: 'obra', titulo: 'Arreglo de caja de inspección', fotos: [{ archivo: 'caja-inspeccion' }] },
  { cat: 'soldadura', titulo: 'Estructuras metálicas soldadas', fotos: [{ archivo: 'video-5' }] },
  { cat: 'cubiertas', titulo: 'Impermeabilización de cubierta entre tejas', fotos: [{ archivo: 'cubierta-2' }] },
  { cat: 'tanques', titulo: 'Tanque con bomba sumergible', fotos: [{ archivo: 'tanque-bomba' }] },
  { cat: 'mallas', titulo: 'Dado de concreto para cerca', fotos: [{ archivo: 'poste-malla-1' }] },
  { cat: 'mallas', titulo: 'Dado de concreto para malla', fotos: [{ archivo: 'poste-malla-2' }] },
  { cat: 'obra', titulo: 'Obra en fachada', fotos: [{ archivo: 'video-4' }] },
  { cat: 'arreglos', titulo: 'Pared con humedad', antes: true, fotos: [{ archivo: 'humedad-antes' }] },
];

export const municipios = [
  { nombre: 'Bogotá', destacado: true },
  { nombre: 'Cota', destacado: true },
  { nombre: 'Chía', destacado: true },
  { nombre: 'Zipaquirá', destacado: true },
  { nombre: 'Tocancipá', destacado: true },
  { nombre: 'Alrededores', destacado: false },
];

export const preguntas = [
  { p: '¿El diagnóstico tiene costo?', r: 'Si tomas el servicio, el diagnóstico no se cobra. Si decides no hacer el trabajo, tiene un costo fijo de $30.000, que se paga después de la visita.' },
  { p: '¿Quién pone los materiales?', r: 'Los materiales se acuerdan con cada cliente, y siempre se presentan las facturas de compra.' },
  { p: '¿Cómo se paga?', r: 'En efectivo o por transferencia.' },
  { p: '¿El trabajo tiene garantía?', r: 'Sí, el trabajo tiene garantía.' },
  { p: '¿En qué zonas atienden?', r: 'En Bogotá y en Cundinamarca, especialmente Cota, Chía, Zipaquirá, Tocancipá y sus alrededores.' },
];

export const tiposTrabajo = ['Marco de puerta', 'Marco de ventana', 'Soldadura, reja o portón', 'Arreglo en casa', 'Poda o jardín', 'Impermeabilización', 'Tanques o tuberías', 'Otro'];
