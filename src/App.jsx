import { useState } from 'react';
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
