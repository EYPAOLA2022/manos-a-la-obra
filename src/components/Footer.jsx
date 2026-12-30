import { NOMBRE, MENSAJE_WA, WHATSAPP, HORARIO, formatoTel, waUrl } from '../config.js';
import { Marca } from './Header.jsx';
import { WhatsAppIcon } from './Icons.jsx';

export default function Footer() {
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
      <a className="float" href={waUrl(MENSAJE_WA)} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp">
        <WhatsAppIcon />
      </a>
    </>
  );
}
