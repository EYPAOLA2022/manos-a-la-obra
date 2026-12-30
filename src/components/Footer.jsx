import { NOMBRE, MENSAJE_WA, waUrl } from '../config.js';
import { Marca } from './Header.jsx';
import { WhatsAppIcon } from './Icons.jsx';

export default function Footer() {
  return (
    <>
      <footer>
        <div className="wrap">
          <a className="logo" href="#inicio" aria-label="Volver al inicio"><Marca /></a>
          <span>Bogotá y Cundinamarca · © {new Date().getFullYear()} {NOMBRE}</span>
        </div>
      </footer>
      <a className="float" href={waUrl(MENSAJE_WA)} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp">
        <WhatsAppIcon />
      </a>
    </>
  );
}
