import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { AuthProvider } from './AuthContext.jsx'
import { Toaster } from 'react-hot-toast' // <-- Import
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <Toaster position="top-right" reverseOrder={false} /> {/* <-- Add */}
      <App />
    </AuthProvider>
  </React.StrictMode>,
)