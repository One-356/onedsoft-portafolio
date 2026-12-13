import { Box, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import BotonInclinado from './BotonInclinado';

function DecoracionWeb() {
  return (
    <>
      <Box sx={{ position: 'absolute', top: 20, left: 20, width: 36, height: 36, borderRadius: '50%', bgcolor: 'text.primary' }} />
      <Box
        sx={{
          position: 'absolute', top: 20, right: 24, width: 36, height: 32,
          bgcolor: 'common.white', clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
        }}
      />
    </>
  );
}

function DecoracionArduino() {
  return (
    <>
      <Box sx={{ position: 'absolute', top: 36, left: 40, width: 80, height: 3, bgcolor: 'common.white' }} />
      <Box sx={{ position: 'absolute', top: 24, left: 20, width: 28, height: 28, bgcolor: 'text.primary' }} />
      <Box sx={{ position: 'absolute', top: 22, left: 110, width: 32, height: 32, borderRadius: '50%', bgcolor: 'common.white' }} />
    </>
  );
}

export default function TarjetaProyecto({ titulo, tecnologias, descripcion, tipo = 'web', to, href, textoBoton = 'Ver proyecto' }) {
  const esWeb = tipo === 'web';

  return (
    <Box sx={{ bgcolor: 'background.paper' }}>
      <Box sx={{ position: 'relative', height: 120, bgcolor: esWeb ? 'primary.main' : 'secondary.main', overflow: 'hidden' }}>
        {esWeb ? <DecoracionWeb /> : <DecoracionArduino />}
        <Box
          sx={{
            position: 'absolute', bottom: 0, left: 0, width: '100%', height: 40,
            bgcolor: 'background.paper', clipPath: 'polygon(0 100%, 100% 0, 100% 100%)',
          }}
        />
      </Box>

      <Box sx={{ p: 2 }}>
        <Typography component="h3" sx={{ fontWeight: 800, textTransform: 'uppercase' }}>{titulo}</Typography>
        <Typography variant="body2" sx={{ color: 'primary.main', mb: 1 }}>{tecnologias}</Typography>
        {descripcion && <Typography variant="body2" sx={{ mb: 1.5 }}>{descripcion}</Typography>}

        {to && (
          <BotonInclinado component={RouterLink} to={to}>{textoBoton}</BotonInclinado>
        )}
        {href && (
          <BotonInclinado href={href} target="_blank" rel="noopener noreferrer">{textoBoton}</BotonInclinado>
        )}
      </Box>
    </Box>
  );
}