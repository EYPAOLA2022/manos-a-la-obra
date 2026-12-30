import { useEffect, useState } from 'react';
import { NOMBRE, APELLIDO, SERVICIOS_TEXTO, WHATSAPP, HORARIO, formatoTel } from '../config.js';
import { Logo } from './Icons.jsx';

export function Marca() {
  return (
    <>
      <Logo />
      <span>
        <b>{NOMBRE}</b>
        {APELLIDO && <i>{APELLIDO}</i>}
        <small>{SERVICIOS_TEXTO}</small>
      </span>
    </>
  );
}

const SECCIONES = [
  ['servicios', 'Servicios'],
  ['trabajos', 'Trabajos'],
  ['zona', 'Zona'],
  ['preguntas', 'Preguntas'],
];

export default function Header() {
  const [activa, setActiva] = useState('');

  // Marca en el menú la sección que se está viendo
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => { if (e.isIntersecting) setActiva(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['inicio', ...SECCIONES.map((s) => s[0]), 'contacto'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div className="top">
        <div className="wrap">
          <span>Atendemos a domicilio en Bogotá y Cundinamarca</span>
          <span>
            WhatsApp: {formatoTel(WHATSAPP)}
            {HORARIO && <> · Horario: {HORARIO}</>}
          </span>
        </div>
      </div>
      <header>
        <div className="wrap">
          <a className="logo" href="#inicio" aria-label="Inicio">
            <Marca />
          </a>
          <nav aria-label="Menú">
            {SECCIONES.map(([id, nombre]) => (
              <a key={id} href={`#${id}`} aria-current={activa === id ? 'true' : undefined}>{nombre}</a>
            ))}
          </nav>
          <a className="btn amb" href="#contacto">Cotizar</a>
        </div>
      </header>
    </>
  );
}
