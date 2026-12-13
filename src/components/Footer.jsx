import { Box, Container, IconButton, Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import GitHubIcon from '@mui/icons-material/GitHub';

export default function Footer() {
  return (
    <Box sx={{ position: 'relative', overflow: 'hidden', bgcolor: 'text.primary', color: 'common.white', py: 4 }}>
      <Box
        sx={{
          display: { xs: 'none', md: 'block' },
          position: 'absolute',
          top: 0,
          right: 0,
          width: '25%',
          height: '100%',
          bgcolor: 'primary.main',
          clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0 100%)',
        }}
      />
      <Container sx={{ position: 'relative' }}>
        <Typography sx={{ fontWeight: 800, textTransform: 'uppercase' }}>One</Typography>

        <Box sx={{ display: 'flex', gap: 2, my: 1 }}>
          <Link component={RouterLink} to="/" underline="hover" sx={{ color: 'secondary.main' }}>Inicio</Link>
          <Link component={RouterLink} to="/sobre-mi" underline="hover" sx={{ color: 'secondary.main' }}>Sobre mí</Link>
          <Link component={RouterLink} to="/proyectos" underline="hover" sx={{ color: 'secondary.main' }}>Proyectos</Link>
        </Box>

        <Box sx={{ display: 'flex', gap: 1, my: 1 }}>
          <IconButton
            href="https://wa.me/524441861162"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            sx={{ color: 'common.white', '&:hover': { color: 'info.main' } }}
          >
            <WhatsAppIcon />
          </IconButton>
          <IconButton
            href="mailto:quesillo356@gmail.com"
            aria-label="Correo electrónico"
            sx={{ color: 'common.white', '&:hover': { color: 'info.main' } }}
          >
            <EmailIcon />
          </IconButton>
          <IconButton
            href="https://github.com/One-356"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            sx={{ color: 'common.white', '&:hover': { color: 'info.main' } }}
          >
            <GitHubIcon />
          </IconButton>
        </Box>

        <Typography variant="body2">© 2026 One Develoment</Typography>
      </Container>
    </Box>
  );
}