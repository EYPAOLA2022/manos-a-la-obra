import { NOMBRE, MENSAJE_WA, waUrl } from '../config.js';
import { puntosInicio } from '../data.js';
import { WhatsAppIcon, Check } from './Icons.jsx';

export default function Hero() {
  return (
    <section className="band hero" id="inicio">
      <div className="wrap">
        <div>
          <div className="tag" style={{ color: '#E65416' }}>Maestro a domicilio en Bogotá y Cundinamarca</div>
          <h1>Soldadura, marcos y arreglos para tu casa, bien hechos y con garantía</h1>
          <p className="lead">
            Rejas, portones, marcos, impermeabilización, obra civil, tanques y arreglos varios. Un solo maestro de confianza
            para todo lo que tu casa necesita.
          </p>
          <div className="acts">
            <a className="btn wa" href={waUrl(MENSAJE_WA)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />Escribir por WhatsApp
            </a>
            <a className="btn line" href="#servicios">Ver servicios</a>
          </div>
          <div className="pills">
            {puntosInicio.map((p) => (
              <div key={p}><Check dark />{p}</div>
            ))}
          </div>
        </div>
        <div className="scene">
          <img
            className="heroimg"
            src="./fotos/reja-laser-3.jpg"
            alt={`Puerta en reja con diseño de hojas cortado en láser, hecha por ${NOMBRE}`}
          />
          <div className="badge"><b>Trabajo real</b>Puerta en reja con corte láser</div>
        </div>
      </div>
    </section>
  );
}
