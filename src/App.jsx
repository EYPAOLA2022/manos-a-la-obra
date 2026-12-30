import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services, { Strip } from './components/Services.jsx';
import Why from './components/Why.jsx';
import Gallery from './components/Gallery.jsx';
import Zone from './components/Zone.jsx';
import Faq from './components/Faq.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { tiposTrabajo } from './data.js';

// Relación entre cada tarjeta de servicio y la opción del formulario
const servicioATrabajo = ['Marco de puerta', 'Marco de ventana', 'Soldadura, reja o portón', 'Arreglo en casa', 'Poda o jardín'];

export default function App() {
  const [trabajo, setTrabajo] = useState(tiposTrabajo[0]);

  // Las secciones aparecen suavemente al bajar (se omite si la persona prefiere menos movimiento)
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = document.querySelectorAll('main .head, .svc, .why li, .why .art, .zona .wrap > div, .faq details, .cards, #contacto form');
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => { if (!el.classList.contains('in')) { el.classList.add('reveal'); io.observe(el); } });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Strip />
        <Services onCotizar={(n) => setTrabajo(servicioATrabajo[n])} />
        <Why />
        <Gallery />
        <Zone />
        <Faq />
        <Contact trabajo={trabajo} setTrabajo={setTrabajo} />
      </main>
      <Footer />
    </>
  );
}
