import { Box, Container, Typography } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import MemoryIcon from '@mui/icons-material/Memory';
import TituloSeccion from './TituloSeccion';

function Tarjeta({ icono, titulo, descripcion }) {
  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        border: '3px solid',
        borderColor: 'text.primary',
        p: 2,
      }}
    >
      <Box
        sx={{
          width: 40,
          height: 40,
          bgcolor: 'text.primary',
          color: 'info.main',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 1.5,
        }}
      >
        {icono}
      </Box>
      <Typography sx={{ fontWeight: 800, textTransform: 'uppercase', mb: 0.5 }}>
        {titulo}
      </Typography>
      <Typography variant="body2">{descripcion}</Typography>
    </Box>
  );
}

export default function TarjetasServicio() {
  return (
    <Box sx={{ bgcolor: 'primary.main', py: 6 }}>
      <Container>
        <TituloSeccion color="common.white" barra="info.main">
          Servicios
        </TituloSeccion>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: 2,
          }}
        >
          <Tarjeta
            icono={<CodeIcon />}
            titulo="Páginas web"
            descripcion="Sitios claros y modernos, a la medida de tu negocio."
          />
          <Tarjeta
            icono={<ShoppingCartOutlinedIcon />}
            titulo="E-commerce"
            descripcion="Tiendas en línea para vender tus productos y crecer."
          />
          <Tarjeta
            icono={<MemoryIcon />}
            titulo="Hardware"
            descripcion="Proyectos con Arduino, ensamblado de PC y revisión de estas."
          />
        </Box>
      </Container>
    </Box>
  );
}