import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { ToastProvider } from './context/ToastContext.jsx'
import ShopContextProvider from './context/Shopcontext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ToastProvider>
      <ShopContextProvider> {/* 2. Wrap the app here */}
        <App />
      </ShopContextProvider>
    </ToastProvider>
  </BrowserRouter>,
)