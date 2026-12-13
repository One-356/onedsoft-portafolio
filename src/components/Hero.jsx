import { Box, Container, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import BotonInclinado from './BotonInclinado';

export default function Hero() {
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        bgcolor: 'background.default',
        minHeight: { xs: 420, md: 480 },
      }}
    >
      <Box
        sx={{
          display: { xs: 'none', md: 'block' },
          position: 'absolute',
          top: 0,
          right: 0,
          width: '50%',
          height: '100%',
          bgcolor: 'primary.main',
          clipPath: 'polygon(35% 0, 100% 0, 100% 100%, 0 100%)',
        }}
      />

      <Box
        sx={{
          display: { xs: 'none', md: 'block' },
          position: 'absolute',
          top: 0,
          right: 0,
          width: 90,
          height: 90,
          bgcolor: 'common.white',
          clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
        }}
      />

      <Box
        sx={{
          display: { xs: 'none', md: 'block' },
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: '30%',
          height: '38%',
          bgcolor: 'secondary.main',
          clipPath: 'polygon(35% 100%, 100% 20%, 100% 100%)',
        }}
      />

      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          position: 'absolute',
          top: 110,
          right: '18%',
          width: 130,
          height: 130,
          borderRadius: '50%',
          bgcolor: 'text.primary',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Box
          sx={{
            width: 76,
            height: 76,
            borderRadius: '50%',
            border: '4px solid',
            borderColor: 'common.white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Box sx={{ width: 26, height: 26, borderRadius: '50%', bgcolor: 'info.main' }} />
        </Box>
      </Box>

      <Box
        sx={{
          display: { xs: 'none', md: 'block' },
          position: 'absolute',
          right: '9%',
          bottom: '34%',
          width: 22,
          height: 22,
          bgcolor: 'text.primary',
        }}
      />
      <Box
        sx={{
          display: { xs: 'none', md: 'block' },
          position: 'absolute',
          right: '10.5%',
          bottom: '28%',
          width: 14,
          height: 14,
          bgcolor: 'common.white',
        }}
      />

      <Container sx={{ position: 'relative', zIndex: 1, py: { xs: 6, md: 9 } }}>
        <Box sx={{ maxWidth: 440 }}>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 800,
              textTransform: 'uppercase',
              lineHeight: 1.1,
              color: 'text.primary',
              fontSize: { xs: 32, md: 44 },
            }}
          >
            Software y soporte a tu medida.
          </Typography>

          <Box sx={{ width: 48, height: 4, bgcolor: 'primary.main', my: 2 }} />

          <Typography sx={{ mb: 4, color: 'text.primary' }}>
            Páginas web, e-commerce y revisión de hardware.
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 1.5 }}>
            <BotonInclinado component={RouterLink} to="/proyectos">
              Ver proyectos
            </BotonInclinado>
            <BotonInclinado
              oscuro={false}
              onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contáctame
            </BotonInclinado>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}