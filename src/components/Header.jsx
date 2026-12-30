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

export default function Header() {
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
            <a href="#servicios">Servicios</a>
            <a href="#trabajos">Trabajos</a>
            <a href="#zona">Zona</a>
            <a href="#preguntas">Preguntas</a>
          </nav>
          <a className="btn amb" href="#contacto">Cotizar</a>
        </div>
      </header>
    </>
  );
}
