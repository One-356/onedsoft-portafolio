import Hero from '../components/Hero';
import FranjaEtiquetas from '../components/FranjaEtiquetas';
import SeccionPresentacion from '../components/SeccionPresentacion';
import SeccionTecnologias from '../components/SeccionTecnologias';
import SeccionContacto from '../components/SeccionContacto';
import SeccionServicios from '../components/SeccionServicios';
import SeccionProyectos from '../components/SeccionProyectos';


export default function Inicio() {
  return (
    <>
      <Hero />
      <FranjaEtiquetas />
      <SeccionPresentacion />
      <SeccionServicios />
      <SeccionProyectos />
      <SeccionTecnologias />
      <SeccionContacto />
    </>
  );
}