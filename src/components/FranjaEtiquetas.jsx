import { Box, Container, Typography } from '@mui/material';

function Etiqueta({ color, texto }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Box sx={{ width: 10, height: 10, bgcolor: color }} />
      <Typography variant="caption" sx={{ color: 'common.white', fontWeight: 700, textTransform: 'uppercase' }}>
        {texto}
      </Typography>
    </Box>
  );
}

export default function FranjaEtiquetas() {
  return (
    <Box sx={{ bgcolor: 'text.primary', py: 1.5 }}>
      <Container sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        <Etiqueta color="primary.main" texto="Páginas web" />
        <Etiqueta color="secondary.main" texto="E-commerce" />
        <Etiqueta color="info.main" texto="Hardware" />
        <Etiqueta color="common.white" texto="Arduino" />
      </Container>
    </Box>
  );
}