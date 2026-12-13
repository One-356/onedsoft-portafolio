import { Box, Container, Typography } from '@mui/material';
import SeccionPresentacion from '../components/SeccionPresentacion';
import SeccionServicios from '../components/SeccionServicios';
import SeccionTecnologias from '../components/SeccionTecnologias';
import TituloSeccion from '../components/TituloSeccion';

export default function SobreMi() {
  return (
    <>
      <SeccionPresentacion />

      <Box sx={{ bgcolor: 'background.default', py: 6 }}>
        <Container>
          <TituloSeccion>Mi enfoque</TituloSeccion>
          <Typography sx={{ maxWidth: 700 }}>
            Me interesa crear soluciones claras y útiles para personas y negocios que lo necesiten, Aun estoy en formación como
            programador por eso muestro con honestidad sobre lo que ya domino y lo que aun sigo aprendiendo.
          </Typography>
        </Container>
      </Box>

      <SeccionServicios />
      <SeccionTecnologias />
    </>
  );
}