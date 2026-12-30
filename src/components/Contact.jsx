import { useState } from 'react';
import { WHATSAPP, LLAMADAS, HORARIO, MENSAJE_WA, formatoTel, waUrl } from '../config.js';
import { tiposTrabajo } from '../data.js';

const IconoWa = () => (<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1f9d55" /><path fill="#fff" d="M12 6.5a5.5 5.5 0 0 0-4.7 8.3L6.5 17.5l2.8-.7A5.5 5.5 0 1 0 12 6.5Z" /></svg>);
const IconoTel = () => (<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E65416" /><path fill="#fff" d="M9 6.5l1.8 3.2-1.2 1.2a7 7 0 0 0 3.5 3.5l1.2-1.2 3.2 1.8-.8 2.3c-5 .3-9.7-4.4-9.4-9.4Z" /></svg>);
const IconoZona = () => (<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E65416" /><path fill="#1f2023" d="M12 5.5a4.5 4.5 0 0 0-4.5 4.5c0 3.3 4.5 8.5 4.5 8.5s4.5-5.2 4.5-8.5A4.5 4.5 0 0 0 12 5.5Zm0 6.2a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4Z" /></svg>);
const IconoReloj = () => (<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#33465c" /><path d="M12 7v5l3 2" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" /></svg>);

export default function Contact({ trabajo, setTrabajo }) {
  const [nombre, setNombre] = useState('');
  const [municipio, setMunicipio] = useState('');
  const [detalle, setDetalle] = useState('');

  // Arma el mensaje solo con lo que la persona llenó
  const mensaje = [
    nombre.trim() ? `Hola, soy ${nombre.trim()}.` : 'Hola.',
    `Necesito: ${trabajo}.`,
    municipio.trim() && `Estoy en ${municipio.trim()}.`,
    detalle.trim(),
  ].filter(Boolean).join(' ');

  return (
    <section className="band alt" id="contacto">
      <div className="wrap cgrid">
        <div>
          <div className="tag">Contacto</div>
          <h2>¿Tienes algo para arreglar?</h2>
          <p>Cuéntanos qué necesitas. Si puedes, manda una foto por WhatsApp: así el diagnóstico es más rápido.</p>
          <div className="cards">
            <a className="cc link" href={waUrl(MENSAJE_WA)} target="_blank" rel="noopener noreferrer"><IconoWa /><b>WhatsApp</b><div>{formatoTel(WHATSAPP)}</div></a>
            {LLAMADAS && <div className="cc"><IconoTel /><b>Llamadas</b><div><a href={`tel:+${LLAMADAS}`}>{formatoTel(LLAMADAS)}</a></div></div>}
            <div className="cc"><IconoZona /><b>Zona</b><div>Bogotá y Cundinamarca</div></div>
            {HORARIO && <div className="cc"><IconoReloj /><b>Horario</b><div>{HORARIO}</div></div>}
          </div>
        </div>
        <form onSubmit={(e) => e.preventDefault()} noValidate>
          <h3>Pide tu diagnóstico</h3>
          <div className="row">
            <label htmlFor="fn">Tu nombre<input id="fn" name="nombre" autoComplete="name" value={nombre} onChange={(e) => setNombre(e.target.value)} /></label>
            <label htmlFor="fm">Municipio o barrio<input id="fm" name="municipio" value={municipio} onChange={(e) => setMunicipio(e.target.value)} /></label>
          </div>
          <label htmlFor="ft">¿Qué trabajo necesitas?
            <select id="ft" name="trabajo" value={trabajo} onChange={(e) => setTrabajo(e.target.value)}>
              {tiposTrabajo.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label htmlFor="fd">Cuéntanos un poco más<textarea id="fd" name="detalle" placeholder="Medidas, qué se dañó, para cuándo lo necesitas" value={detalle} onChange={(e) => setDetalle(e.target.value)} /></label>
          <a className="btn wa" href={waUrl(mensaje)} target="_blank" rel="noopener noreferrer" style={{ width: '100%' }}>Enviar por WhatsApp</a>
          <p id="fmsg">Se abre WhatsApp con tu mensaje listo para enviar.</p>
        </form>
      </div>
    </section>
  );
}
