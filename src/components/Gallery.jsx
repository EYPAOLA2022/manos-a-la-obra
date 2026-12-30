import { useEffect, useRef, useState } from 'react';
import { categorias, fotos } from '../data.js';

const src = (f) => `./fotos/${f.archivo}.jpg`;

export default function Gallery() {
  const [cat, setCat] = useState('todos');
  const [actual, setActual] = useState(null);
  const dlg = useRef(null);
  const visibles = fotos.filter((f) => cat === 'todos' || f.cat === cat);

  const abrir = (i) => setActual(i);
  const cerrar = () => setActual(null);
  const mover = (d) => setActual((i) => (i + d + visibles.length) % visibles.length);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (actual !== null && !d.open) d.showModal();
    if (actual === null && d.open) d.close();
  }, [actual]);

  const f = actual !== null ? visibles[actual] : null;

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
            <button key={c.id} type="button" aria-pressed={c.id === cat} onClick={() => { setCat(c.id); setActual(null); }}>
              {c.nombre}
            </button>
          ))}
        </div>
        <div className="gal">
          {visibles.map((foto, i) => (
            <button key={foto.archivo} type="button" className="ph" onClick={() => abrir(i)}>
              <img src={src(foto)} alt={foto.texto} loading="lazy" />
              <span className="cap">
                <span>{foto.texto}</span>
                {foto.antes && <em>Antes</em>}
              </span>
            </button>
          ))}
        </div>
        <dialog
          ref={dlg}
          aria-label="Foto ampliada"
          onClose={cerrar}
          onClick={(e) => { if (e.target === dlg.current) cerrar(); }}
          onKeyDown={(e) => { if (e.key === 'ArrowLeft') mover(-1); if (e.key === 'ArrowRight') mover(1); }}
        >
          {f && (
            <>
              <img src={src(f)} alt={f.texto} />
              <div className="bar">
                <button type="button" aria-label="Foto anterior" onClick={() => mover(-1)}>‹</button>
                <p>{f.texto}</p>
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
