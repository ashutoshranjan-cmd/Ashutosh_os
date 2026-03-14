import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { SettingsProvider } from './hooks/useSettings';

createRoot(document.getElementById('root')).render(
  // Removing StrictMode to prevent react-draggable findDOMNode warnings and double mounts
  <SettingsProvider>
    <App />
  </SettingsProvider>
)
