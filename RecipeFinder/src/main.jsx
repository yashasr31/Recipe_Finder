import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './App.css'
import { AppProvider } from './context/AppContext'
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
     <AppProvider>
      <App />
    </AppProvider>
  </BrowserRouter>
)