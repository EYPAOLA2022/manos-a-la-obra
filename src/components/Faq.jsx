import { preguntas } from '../data.js';

export default function Faq() {
  return (
    <section className="band" id="preguntas">
      <div className="wrap">
        <div className="head" style={{ justifyContent: 'center', textAlign: 'center' }}>
          <div>
            <div className="tag">Preguntas frecuentes</div>
            <h2>Lo que más nos preguntan</h2>
          </div>
        </div>
        <div className="faq">
          {preguntas.map((q, n) => (
            <details key={q.p} open={n === 0}>
              <summary>{q.p}</summary>
              <p>{q.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
