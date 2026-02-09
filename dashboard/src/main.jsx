// main.jsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import ShopContextProvider from './context/ShopContext.jsx'
import { ToastProvider } from './context/ToastContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ToastProvider>
      {/* Ab App ko saara context data milne lagega */}
      <ShopContextProvider>
        <App />
      </ShopContextProvider>
    </ToastProvider>
  </BrowserRouter>
)