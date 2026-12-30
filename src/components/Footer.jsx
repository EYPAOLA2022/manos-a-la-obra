import { useEffect, useState } from 'react';
import { NOMBRE, MENSAJE_WA, WHATSAPP, HORARIO, formatoTel, waUrl } from '../config.js';
import { Marca } from './Header.jsx';
import { WhatsAppIcon } from './Icons.jsx';

export default function Footer() {
  const [globo, setGlobo] = useState(false);

  // El globito junto al botón de WhatsApp aparece a los 8 segundos,
  // una sola vez por visita
  useEffect(() => {
    if (sessionStorage.getItem('globoVisto')) return;
    const t = setTimeout(() => setGlobo(true), 8000);
    return () => clearTimeout(t);
  }, []);

  const cerrarGlobo = () => { setGlobo(false); sessionStorage.setItem('globoVisto', '1'); };

  return (
    <>
      <footer>
        <div className="wrap fgrid">
          <div>
            <a className="logo" href="#inicio" aria-label="Volver al inicio"><Marca /></a>
            <p>Maestro a domicilio en Bogotá y Cundinamarca. Diagnóstico sin costo si tomas el servicio y garantía en cada trabajo.</p>
          </div>
          <nav aria-label="Enlaces del pie de página">
            <b>La página</b>
            <a href="#servicios">Servicios</a>
            <a href="#trabajos">Trabajos</a>
            <a href="#zona">Zona de cobertura</a>
            <a href="#preguntas">Preguntas frecuentes</a>
            <a href="#contacto">Cotizar</a>
          </nav>
          <div>
            <b>Contacto</b>
            <a href={waUrl(MENSAJE_WA)} target="_blank" rel="noopener noreferrer">WhatsApp {formatoTel(WHATSAPP)}</a>
            {HORARIO && <span>{HORARIO}</span>}
            <span>Bogotá y Cundinamarca</span>
          </div>
        </div>
        <div className="fbase">
          <div className="wrap">© {new Date().getFullYear()} {NOMBRE}. Todos los derechos reservados.</div>
        </div>
      </footer>
      {globo && (
        <div className="globo" role="status">
          <a href={waUrl(MENSAJE_WA)} target="_blank" rel="noopener noreferrer" onClick={cerrarGlobo}>
            <b>¿Necesitas un arreglo?</b>Escríbenos y te ayudamos.
          </a>
          <button type="button" aria-label="Cerrar mensaje" onClick={cerrarGlobo}>✕</button>
        </div>
      )}
      <a className="float" href={waUrl(MENSAJE_WA)} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp" onClick={cerrarGlobo}>
        <WhatsAppIcon />
      </a>
    </>
  );
}
