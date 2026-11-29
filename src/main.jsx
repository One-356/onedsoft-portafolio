import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import Tema from './components/Tema.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Tema>
      <App />
    </Tema>
  </StrictMode>
);