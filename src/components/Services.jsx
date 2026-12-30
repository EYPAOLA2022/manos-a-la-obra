import { servicios } from '../data.js';
import { HORARIO } from '../config.js';
import { ServiceIcon, LineIcon } from './Icons.jsx';

// Franja naranja con datos de confianza, debajo del inicio
export function Strip() {
  const datos = [
    HORARIO && { icono: 'reloj', texto: HORARIO },
    { icono: 'casa', texto: 'A domicilio en Bogotá y Cundinamarca' },
    { icono: 'chat', texto: 'Cotiza por WhatsApp con una foto' },
    { icono: 'escudo', texto: 'Garantía en cada trabajo' },
  ].filter(Boolean);
  return (
    <div className="strip">
      <div className="wrap">
        {datos.map((d) => (
          <span key={d.icono}><LineIcon name={d.icono} />{d.texto}</span>
        ))}
      </div>
    </div>
  );
}

export default function Services({ onCotizar }) {
  return (
    <section className="band" id="servicios">
      <div className="wrap">
        <div className="head">
          <div>
            <div className="tag">Nuestros servicios</div>
            <h2>Todo lo que tu casa necesita, en un solo lugar</h2>
          </div>
          <p>Trabajos a domicilio en metal, concreto, techos y agua, con diagnóstico previo y garantía.</p>
        </div>
        <div className="svcs">
          {servicios.map((s, n) => (
            <article className="svc" key={s.titulo}>
              <span className="n">0{n + 1}</span>
              <div className="ic"><ServiceIcon name={s.icono} /></div>
              <h3>{s.titulo}</h3>
              <p>{s.texto}</p>
              <ul>{s.lista.map((x) => <li key={x}>{x}</li>)}</ul>
              <a href="#contacto" onClick={() => onCotizar(n)}>Cotizar este servicio →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
