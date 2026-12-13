import Hero from '../components/Hero';
import FranjaEtiquetas from '../components/FranjaEtiquetas';
import SeccionPresentacion from '../components/SeccionPresentacion';
import TarjetasServicio from '../components/TarjetasServicio'
import SeccionTecnologias from '../components/SeccionTecnologias';

export default function Inicio() {
  return (
    <>
      <Hero />
      <FranjaEtiquetas />
      <SeccionPresentacion />
      <TarjetasServicio />
      <SeccionTecnologias />
    </>
  );
}