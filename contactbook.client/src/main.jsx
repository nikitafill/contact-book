import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ContactsPage from './pages/ContactsPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ContactsPage />
  </StrictMode>,
)
