import { Box, Container, Typography } from '@mui/material';
import HtmlIcon from '@mui/icons-material/Html';
import HubIcon from '@mui/icons-material/Hub';
import WidgetsIcon from '@mui/icons-material/Widgets';
import JavascriptIcon from '@mui/icons-material/Javascript';
import { FaPython } from 'react-icons/fa';
import PhpIcon from '@mui/icons-material/Php';
import TituloSeccion from './TituloSeccion';
import TarjetaTecnologia from './TarjetaTecnologia';

export default function SeccionTecnologias() {
  return (
    <Box sx={{ bgcolor: 'background.paper', py: 6 }}>
      <Container>
        <TituloSeccion>Tecnologías</TituloSeccion>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 2,
          }}
        >
          <TarjetaTecnologia icono={<HtmlIcon fontSize="large" />} nombre="HTML Y CSS" nivel={90} />
          <TarjetaTecnologia icono={<HubIcon fontSize="large" />} nombre="React" nivel={75} />
          <TarjetaTecnologia icono={<WidgetsIcon fontSize="large" />} nombre="Material UI" nivel={60} />
          <TarjetaTecnologia icono={<JavascriptIcon fontSize="large" />} nombre="JavaScript" nivel={25} aprendiendo />
          <TarjetaTecnologia icono={<FaPython size={35} />} nombre="Python" nivel={40} aprendiendo />
          <TarjetaTecnologia icono={<PhpIcon fontSize="large" />} nombre="PHP" nivel={20} aprendiendo />
          
        </Box>

        <Typography variant="body2" sx={{ color: 'primary.main', mt: 2 }}>
          Las lineas muestran el nivel de conocimiento que tengo hasta el momento.
        </Typography>
      </Container>
    </Box>
  );
}