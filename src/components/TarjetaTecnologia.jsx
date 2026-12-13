import { Box, Typography } from '@mui/material';

export default function TarjetaTecnologia({ icono, nombre, nivel, aprendiendo = false }) {
  return (
    <Box
      sx={{
        border: '3px',
        borderStyle: aprendiendo ? 'dashed' : 'solid',
        borderColor: 'text.primary',
        bgcolor: 'background.paper',
      }}
    >
      <Box sx={{ bgcolor: 'text.primary', color: 'info.main', py: 1.5, display: 'flex', justifyContent: 'center' }}>
        {icono}
      </Box>
      <Box sx={{ p: 1.5 }}>
        <Typography sx={{ fontWeight: 800, textTransform: 'uppercase', fontSize: 14 }}>{nombre}</Typography>
        <Box sx={{ height: 8, bgcolor: 'background.default', mt: 1 }}>
          <Box sx={{ width: `${nivel}%`, height: '100%', bgcolor: aprendiendo ? 'info.main' : 'primary.main' }} />
        </Box>
      </Box>
    </Box>
  );
}