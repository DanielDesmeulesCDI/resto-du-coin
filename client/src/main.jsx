import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { PanierProvider } from './context/PanierContext.jsx'
import { MenuProvider } from './context/MenuContext.jsx'
import './index.css'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <MenuProvider>
        <PanierProvider>
          <App />
        </PanierProvider>
      </MenuProvider>
    </BrowserRouter>
  </StrictMode>,
)
