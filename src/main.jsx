import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import SmoothScrollProvider from './components/providers/SmoothScrollProvider'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <SmoothScrollProvider>
      <App />
    </SmoothScrollProvider>
  </React.StrictMode>
)