import { useEffect, useState } from 'react';
import { MENSAJE_WA, waUrl } from '../config.js';
import { puntosInicio, fotosInicio } from '../data.js';
import { WhatsAppIcon, Check } from './Icons.jsx';

const ESPERA = 5000; // milisegundos entre una foto y la siguiente

export default function Hero() {
  const [i, setI] = useState(0);
  const [pausa, setPausa] = useState(false);
  const total = fotosInicio.length;

  // Pasa sola a la siguiente foto; se detiene si el mouse está encima
  // o si la persona prefiere menos movimiento
  useEffect(() => {
    if (pausa || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setI((x) => (x + 1) % total), ESPERA);
    return () => clearTimeout(t);
  }, [i, pausa, total]);

  return (
    <section className="band hero" id="inicio">
      <div className="wrap">
        <div className="txt">
          <div className="tag" style={{ color: '#E65416' }}>Maestro a domicilio en Bogotá y Cundinamarca</div>
          <h1>Ornamentación, soldadura y arreglos para tu casa, bien hechos y con garantía</h1>
          <p className="lead">
            Hacemos todo lo relacionado con ornamentación: puertas, ventanas, rejas, portones y todo tipo
            de estructuras en metal. También impermeabilización, obra civil, tanques y arreglos varios.
          </p>
          <div className="acts">
            <a className="btn wa" href={waUrl(MENSAJE_WA)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />Escribir por WhatsApp
            </a>
            <a className="btn line" href="#trabajos">Ver trabajos</a>
          </div>
          <div className="pills">
            {puntosInicio.map((p) => (
              <div key={p}><Check dark />{p}</div>
            ))}
          </div>
        </div>
        <div
          className="scene"
          onMouseEnter={() => setPausa(true)}
          onMouseLeave={() => setPausa(false)}
          onFocus={() => setPausa(true)}
          onBlur={() => setPausa(false)}
        >
          <div className="slides" aria-roledescription="carrusel" aria-label="Trabajos reales">
            {fotosInicio.map((f, k) => (
              <img
                key={f.archivo}
                className={k === i ? 'on' : ''}
                src={`./fotos/${f.archivo}.jpg`}
                alt={k === i ? f.texto : ''}
                aria-hidden={k !== i}
                loading={k === 0 ? 'eager' : 'lazy'}
              />
            ))}
            <div className="badge" aria-live="polite"><b>Hecho por nosotros</b>{fotosInicio[i].texto}</div>
            {!pausa && <span key={i} className="prog" aria-hidden="true" />}
          </div>
          <div className="thumbs" role="group" aria-label="Elegir foto">
            {fotosInicio.map((f, k) => (
              <button
                key={f.archivo}
                type="button"
                aria-pressed={k === i}
                aria-label={`Ver foto: ${f.texto}`}
                onClick={() => setI(k)}
              >
                <img src={`./fotos/${f.archivo}.jpg`} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
