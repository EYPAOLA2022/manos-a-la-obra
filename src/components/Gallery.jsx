import { useEffect, useRef, useState } from 'react';
import { categorias, trabajos } from '../data.js';

const INICIAL = 8;
const src = (f) => `./fotos/${f.archivo}.jpg`;

export default function Gallery() {
  const [cat, setCat] = useState('todos');
  const [todos, setTodos] = useState(false);
  const [actual, setActual] = useState(null);
  const dlg = useRef(null);

  const filtrados = trabajos.filter((t) => cat === 'todos' || t.cat === cat);
  const mostrados = todos ? filtrados : filtrados.slice(0, INICIAL);

  // Todas las fotos de los trabajos que se ven, en orden, para pasar con las flechas
  const lista = mostrados.flatMap((t) =>
    t.fotos.map((f, i) => ({ ...f, titulo: t.titulo, n: i + 1, total: t.fotos.length }))
  );
  const primeraDe = (ti) => mostrados.slice(0, ti).reduce((s, t) => s + t.fotos.length, 0);

  const cerrar = () => setActual(null);
  const mover = (d) => setActual((i) => (i + d + lista.length) % lista.length);
  const filtrar = (id) => { setCat(id); setTodos(false); setActual(null); };

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (actual !== null && !d.open) d.showModal();
    if (actual === null && d.open) d.close();
  }, [actual]);

  const f = actual !== null ? lista[actual] : null;

  return (
    <section className="band" id="trabajos">
      <div className="wrap">
        <div className="head">
          <div>
            <div className="tag">Trabajos realizados</div>
            <h2>Nuestros trabajos</h2>
          </div>
          <p>Fotos reales de trabajos hechos. Toca una foto para verla en grande.</p>
        </div>
        <div className="tabs" role="group" aria-label="Filtrar trabajos">
          {categorias.map((c) => (
            <button key={c.id} type="button" aria-pressed={c.id === cat} onClick={() => filtrar(c.id)}>
              {c.nombre}
            </button>
          ))}
        </div>
        <div className="gal">
          {mostrados.map((t, ti) => (
            <button key={t.titulo} type="button" className="ph" onClick={() => setActual(primeraDe(ti))}>
              <img src={src(t.fotos[0])} alt={t.titulo} loading="lazy" />
              {t.fotos.length > 1 && <em className="cnt">{t.fotos.length} fotos</em>}
              <span className="cap">
                <span>{t.titulo}</span>
                {t.antes && <em>Antes</em>}
              </span>
            </button>
          ))}
        </div>
        {!todos && filtrados.length > INICIAL && (
          <div className="more">
            <button type="button" className="btn dark" onClick={() => setTodos(true)}>
              Ver todos los trabajos ({filtrados.length})
            </button>
          </div>
        )}
        <dialog
          ref={dlg}
          aria-label="Foto ampliada"
          onClose={cerrar}
          onClick={(e) => { if (e.target === dlg.current) cerrar(); }}
          onKeyDown={(e) => { if (e.key === 'ArrowLeft') mover(-1); if (e.key === 'ArrowRight') mover(1); }}
        >
          {f && (
            <>
              <img src={src(f)} alt={f.texto ? `${f.titulo}: ${f.texto}` : f.titulo} />
              <div className="bar">
                <button type="button" aria-label="Foto anterior" onClick={() => mover(-1)}>‹</button>
                <p>
                  {f.titulo}
                  {f.total > 1 && <small>{f.texto ? `${f.texto} · ` : ''}foto {f.n} de {f.total}</small>}
                </p>
                <button type="button" aria-label="Foto siguiente" onClick={() => mover(1)}>›</button>
                <button type="button" aria-label="Cerrar" onClick={cerrar}>✕</button>
              </div>
            </>
          )}
        </dialog>
      </div>
    </section>
  );
}
