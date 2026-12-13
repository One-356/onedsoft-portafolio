import { useState } from 'react';
import { Box, Chip, Container, Typography } from '@mui/material';
import TituloSeccion from '../components/TituloSeccion';
import TarjetaProyecto from '../components/TarjetaProyecto';

const proyectos = [
  {
    titulo: 'DevNova Solutions',
    tecnologias: 'React · Material UI',
    descripcion: 'Sitio web para un negocio de soluciones tecnológicas, con secciones de inicio y servicios.',
    tipo: 'web',
    href: 'https://github.com/jessicahernandezt/dev-nova-solutions.git',
  },
  {
    titulo: 'Uso de Arduino',
    tecnologias: 'Arduino',
    descripcion: 'Proyectos con Arduino y electrónica, donde aplico sensores y programación.',
    tipo: 'arduino'
  },
];

export default function Proyectos() {
  const [filtro, setFiltro] = useState('todos');

  const visibles = filtro === 'todos' ? proyectos : proyectos.filter((p) => p.tipo === filtro);

  const Filtro = ({ valor, texto }) => (
    <Chip
      label={texto}
      onClick={() => setFiltro(valor)}
      sx={{
        borderRadius: 0,
        fontWeight: 700,
        bgcolor: filtro === valor ? 'info.main' : 'common.white',
        color: 'text.primary',
        '&:hover': { bgcolor: 'secondary.main' },
      }}
    />
  );

  return (
    <Box sx={{ bgcolor: 'text.primary', py: 6, minHeight: '70vh' }}>
      <Container>
        <TituloSeccion color="common.white">Proyectos</TituloSeccion>
        <Typography sx={{ color: 'common.white', mb: 2 }}>
          Estos son los proyectos que he realizado hasta el momento.
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
          <Filtro valor="todos" texto="Todos" />
          <Filtro valor="web" texto="Web" />
          <Filtro valor="arduino" texto="Arduino" />
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 2 }}>
          {visibles.map((p) => (
            <TarjetaProyecto
              key={p.titulo}
              titulo={p.titulo}
              tecnologias={p.tecnologias}
              descripcion={p.descripcion}
              tipo={p.tipo}
              href={p.href}
              textoBoton="Ver código"
            />
          ))}
        </Box>
      </Container>
    </Box>
  );
}