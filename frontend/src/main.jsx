import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { AuthProvider } from './AuthContext.jsx'
import { Toaster } from 'react-hot-toast'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: '10px',
            padding: '12px 16px',
            fontSize: '14px',
            fontWeight: 500,
            boxShadow: '0 8px 24px rgba(16,24,40,0.12)',
          },
          success: { iconTheme: { primary: '#198754', secondary: '#fff' } },
          error:   { iconTheme: { primary: '#dc3545', secondary: '#fff' } },
          duration: 3500,
        }}
      />
      <App />
    </AuthProvider>
  </React.StrictMode>,
)