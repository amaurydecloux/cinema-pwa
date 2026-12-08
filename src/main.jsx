import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

// BrowserRouter entoure toute l'application : il lit l'URL du navigateur
// et permet aux composants d'utiliser Routes, Link, useParams et useNavigate
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)

// Enregistrement du service worker (public/sw.js), comme au cours.
// import.meta.env.PROD (fourni par Vite) est vrai seulement dans la version « build » :
// avec npm run dev, le service worker garderait en cache le code qu'on est en train de modifier.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.register('/sw.js')
    .then((registration) => console.log('Service worker enregistré, portée :', registration.scope))
    .catch((error) => console.log('Échec de l\'enregistrement du service worker :', error))
}
