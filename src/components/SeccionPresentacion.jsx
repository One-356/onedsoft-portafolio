import { Box, Container, Typography } from '@mui/material';
import TituloSeccion from './TituloSeccion';

function Chip({ texto, bg, color = 'common.white' }) {
  return (
    <Box
      sx={{
        bgcolor: bg,
        color,
        px: 2,
        py: 0.5,
        fontSize: 12,
        fontWeight: 700,
        clipPath: 'polygon(8% 0, 100% 0, 92% 100%, 0 100%)',
      }}
    >
      {texto}
    </Box>
  );
}

export default function SeccionPresentacion() {
  return (
    <Box sx={{ bgcolor: 'background.paper', py: 6 }}>
      <Container sx={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
        <Box
          sx={{
            width: 160,
            height: 200,
            bgcolor: 'primary.main',
            color: 'common.white',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
        </Box>

        <Box sx={{ flex: 1, minWidth: 280 }}>
          <TituloSeccion>Hola, soy One</TituloSeccion>
          <Typography sx={{ color: 'primary.main', mb: 1 }}>Desarrollador de software</Typography>
          <Typography sx={{ mb: 2 }}>
            Soy un programador en formación con muchas ganas de aprender y crecer. Desarrollo
            páginas web con HTML, CSS y React, y ayudo a personas y negocios con soporte técnico
            y revisión de equipos.
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Chip texto="WEB" bg="text.primary" />
            <Chip texto="REACT" bg="primary.main" />
            <Chip texto="HARDWARE" bg="info.main" color="text.primary" />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}