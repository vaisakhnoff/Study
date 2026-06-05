import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Import your context providers
import { AuthProvider } from './Contexts/AuthContext'
import { ItemProvider } from './Contexts/ItemContext'
import { ToastProvider } from './Contexts/ToastContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Wrap App with providers so context is available everywhere */}
    <AuthProvider>
      <ItemProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </ItemProvider>
    </AuthProvider>
  </StrictMode>,
)