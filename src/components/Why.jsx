import { ventajas } from '../data.js';
import { Check } from './Icons.jsx';

export default function Why() {
  return (
    <section className="band alt">
      <div className="wrap why">
        <div>
          <div className="tag">Por qué elegirnos</div>
          <h2>Trabajo claro desde el primer día</h2>
          <p>Sabes cuánto cuesta, qué materiales se usan y qué cubre la garantía antes de empezar.</p>
          <ul>
            {ventajas.map((v) => (
              <li key={v.titulo}><Check /><div><b>{v.titulo}</b><span>{v.texto}</span></div></li>
            ))}
          </ul>
          <a className="btn amb" href="#contacto">Pedir diagnóstico</a>
        </div>
        <div className="art">
          <img className="photo" src="./fotos/porton-fabricacion.jpg" alt="Portón metálico verde en fabricación, con el equipo de soldadura al lado" />
        </div>
      </div>
    </section>
  );
}
