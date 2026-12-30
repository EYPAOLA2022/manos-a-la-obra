import { municipios } from '../data.js';
import { Pin } from './Icons.jsx';

export default function Zone() {
  return (
    <section className="band zona" id="zona">
      <div className="wrap">
        <div>
          <div className="tag" style={{ color: '#E65416' }}>Zona de cobertura</div>
          <h2>Llegamos hasta tu casa</h2>
          <p>Atendemos a domicilio en Bogotá y en Cundinamarca, especialmente en Cota, Chía, Zipaquirá, Tocancipá y sus alrededores.</p>
          <p>¿Estás en otro municipio cercano? Escríbenos y te decimos si podemos llegar.</p>
        </div>
        <div className="towns">
          {municipios.map((m) => (
            <span key={m.nombre} className={m.destacado ? 'big' : ''}><Pin />{m.nombre}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
