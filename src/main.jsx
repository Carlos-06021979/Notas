// Importa StrictMode para ayudar a detectar problemas.
import { StrictMode } from 'react'
// Importa el creador de raiz de React 18+.
import { createRoot } from 'react-dom/client'
// Importa estilos globales.
import './index.css'
// Importa el componente principal.
import App from './App.jsx'

// Monta la app en el div root.
createRoot(document.getElementById('root')).render(
  <>
    {/* Activa comprobaciones adicionales en desarrollo */}
    <StrictMode>
      {/* Renderiza el componente principal */}
      <App />
    {/* Fin de StrictMode */}
    </StrictMode>
  </>
)
// Cierra el render.