import { Box, Typography } from '@mui/material';

export default function TarjetaServicio({ icono, titulo, descripcion }) {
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