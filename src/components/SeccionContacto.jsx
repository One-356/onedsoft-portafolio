import { useState } from 'react';
import { Box, Container, TextField, Typography } from '@mui/material';
import BotonInclinado from './BotonInclinado';

export default function SeccionContacto() {
  const [enviado, setEnviado] = useState(false);

  const enviar = (e) => {
    e.preventDefault();
    setEnviado(true);
  };

  return (
    <Box id="contacto" sx={{ bgcolor: 'background.default', py: 6 }}>
      <Container maxWidth="md">
        <Typography variant="h4" component="h2" sx={{ fontWeight: 800, textTransform: 'uppercase', lineHeight: 1.1 }}>
          Hablemos
        </Typography>
        <Typography variant="h4" component="p" sx={{ fontWeight: 800, textTransform: 'uppercase', color: 'primary.main', mb: 3 }}>
          sobre tu proyecto.
        </Typography>

        {enviado ? (
          <Typography sx={{ border: '3px solid', borderColor: 'text.primary', p: 3, bgcolor: 'background.paper' }}>
            ¡Gracias! Recibí tu mensaje y te responderé pronto.
          </Typography>
        ) : (
          <Box component="form" onSubmit={enviar} sx={{ display: 'grid', gap: 2 }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <TextField label="Nombre" required sx={{ bgcolor: 'background.paper' }} />
              <TextField label="Correo" type="email" required sx={{ bgcolor: 'background.paper' }} />
            </Box>
            <TextField label="Mensaje" multiline rows={4} required sx={{ bgcolor: 'background.paper' }} />
            <Box>
              <BotonInclinado type="submit" oscuro={false}>Enviar mensaje</BotonInclinado>
            </Box>
          </Box>
        )}
      </Container>
    </Box>
  );
}