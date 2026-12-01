import Hero from '../components/Hero';
import FranjaEtiquetas from '../components/FranjaEtiquetas';
import SeccionPresentacion from '../components/SeccionPresentacion';
import TarjetasServicio from '../components/TarjetasServicio'

export default function Inicio() {
  return (
    <>
      <Hero />
      <FranjaEtiquetas />
      <SeccionPresentacion />
      <TarjetasServicio />
    </>
  );
}