// Datos del negocio. Cambia aquí y se actualiza toda la página.
export const NOMBRE = 'Manos a la Obra';
export const APELLIDO = ''; // ej. 'Zamudio': aparece en naranja bajo el nombre
export const WHATSAPP = '573227335658'; // solo números, con el 57 de Colombia
export const LLAMADAS = ''; // ej. '573001234567'. Si queda vacío, no se muestra
export const HORARIO = 'Lunes a domingo, de 10 a. m. a 8 p. m.'; // ej. 'Lunes a sábado, 7 a. m. a 5 p. m.'. Si queda vacío, no se muestra

export const SERVICIOS_TEXTO = 'Soldadura · Marcos · Obra · Arreglos';

export const waUrl = (texto) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

export const MENSAJE_WA = `Hola, vi la página de ${NOMBRE} y quiero cotizar un trabajo.`;

export const formatoTel = (n) =>
  `+${n.slice(0, 2)} ${n.slice(2, 5)} ${n.slice(5, 8)} ${n.slice(8)}`;
