import { Box, Button } from '@mui/material';

export default function BotonInclinado({ children, variante = 'lleno', ...props }) {
  const lleno = variante === 'lleno';
  return (
    <Button
      disableElevation
      {...props}
      sx={{
        transform: 'skewX(-12deg)',
        borderRadius: 0,
        px: 3,
        py: 1,
        fontWeight: 700,
        textTransform: 'uppercase',
        border: '2px solid',
        borderColor: 'text.primary',
        bgcolor: lleno ? 'text.primary' : 'background.paper',
        color: lleno ? 'common.white' : 'text.primary',
        '&:hover': {
          bgcolor: lleno ? 'primary.main' : 'background.default',
          borderColor: lleno ? 'primary.main' : 'text.primary',
        },
      }}
    >
      <Box component="span" sx={{ display: 'inline-block', transform: 'skewX(12deg)' }}>
        {children}
      </Box>
    </Button>
  );
}