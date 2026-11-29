import { Box, Typography } from '@mui/material';

export default function TituloSeccion({ children, color = 'text.primary', barra = 'primary.main' }) {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography
        variant="h5"
        component="h2"
        sx={{ fontWeight: 800, textTransform: 'uppercase', color }}
      >
        {children}
      </Typography>
      <Box sx={{ width: 48, height: 4, bgcolor: barra, mt: 1 }} />
    </Box>
  );
}