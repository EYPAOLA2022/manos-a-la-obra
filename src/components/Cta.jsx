import { MENSAJE_WA, waUrl } from '../config.js';
import { WhatsAppIcon } from './Icons.jsx';

// Franja que invita a escribir, justo después de ver los trabajos
export default function Cta() {
  return (
    <section className="cta">
      <div className="wrap">
        <div>
          <h2>¿Tienes un trabajo en mente?</h2>
          <p>Mándanos una foto de lo que necesitas por WhatsApp y te decimos cómo lo resolvemos.</p>
        </div>
        <a className="btn dark" href={waUrl(MENSAJE_WA)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />Escribir por WhatsApp
        </a>
      </div>
    </section>
  );
}
