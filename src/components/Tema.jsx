import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

const tema = createTheme({
  palette: {
    primary: { main: '#1E88E5' },
    secondary: { main: '#4FC3F7' },
    info: { main: '#00E5FF' },
    background: { default: '#F5F9FF', paper: '#FFFFFF' },
    text: { primary: '#0D2B4E' },
  },
  typography: { fontFamily: 'Arial, sans-serif' },
  shape: { borderRadius: 0 },
});

export default function Tema({ children }) {
  return (
    <ThemeProvider theme={tema}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}