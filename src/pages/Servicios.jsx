import { Box, Container, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import CodeIcon from '@mui/icons-material/Code';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import MemoryIcon from '@mui/icons-material/Memory';
import TituloSeccion from '../components/TituloSeccion';
import BotonInclinado from '../components/BotonInclinado';

function Bloque({ icono, titulo, descripcion, incluye }) {
  return (
    <Box sx={{ bgcolor: 'background.paper', border: '3px solid', borderColor: 'text.primary', p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
        <Box
          sx={{
            width: 48, height: 48, bgcolor: 'text.primary', color: 'info.main',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          {icono}
        </Box>
        <Typography variant="h6" component="h2" sx={{ fontWeight: 800, textTransform: 'uppercase' }}>
          {titulo}
        </Typography>
      </Box>

      <Typography sx={{ mb: 1.5 }}>{descripcion}</Typography>

      <Box component="ul" sx={{ m: 0, pl: 3 }}>
        {incluye.map((item) => (
          <Typography component="li" variant="body2" key={item}>{item}</Typography>
        ))}
      </Box>
    </Box>
  );
}

export default function Servicios() {
  return (
    <Box sx={{ bgcolor: 'primary.main', py: 6, minHeight: '70vh' }}>
      <Container>
        <TituloSeccion color="common.white" barra="info.main">Servicios</TituloSeccion>
        <Typography sx={{ color: 'common.white', mb: 3, maxWidth: 650 }}>
          Apoyo tecnológico para personas, pequeños negocios y negocios en crecimiento.
        </Typography>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2, mb: 4 }}>
          <Bloque
            icono={<CodeIcon />}
            titulo="Páginas web"
            descripcion="Sitios claros y modernos, a la medida de tu negocio."
            incluye={['Diseño adaptable a celular y computadora', 'Desarrollo con HTML, CSS y React', 'Páginas informativas y portafolios']}
          />
          <Bloque
            icono={<ShoppingCartOutlinedIcon />}
            titulo="E-commerce"
            descripcion="Tiendas en línea para vender tus productos y crecer."
            incluye={['Catálogo de productos', 'Diseño de la tienda', 'Estructura pensada para crecer']}
          />
          <Bloque
            icono={<MemoryIcon />}
            titulo="Hardware"
            descripcion="Proyectos con Arduino, ensamblado de PC y revisión de estas."
            incluye={['Proyectos con Arduino', 'Ensamblado de computadoras', 'Revisión de equipos']}
          />
        </Box>

        <BotonInclinado oscuro={false} component={RouterLink} to="/">
          Contáctame
        </BotonInclinado>
      </Container>
    </Box>
  );
}