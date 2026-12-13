import { Box, Container } from '@mui/material';
import TituloSeccion from './TituloSeccion';
import TarjetaProyecto from './TarjetaProyecto';

export default function SeccionProyectos() {
  return (
    <Box sx={{ bgcolor: 'text.primary', py: 6 }}>
      <Container>
        <TituloSeccion color="common.white">Proyectos</TituloSeccion>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 2 }}>
          <TarjetaProyecto titulo="DevNova Solutions" tecnologias="React · Material UI" tipo="web" to="/proyectos" />
          <TarjetaProyecto titulo="Uso de Arduino" tecnologias="Arduino" tipo="arduino" to="/proyectos" />
        </Box>
      </Container>
    </Box>
  );
}