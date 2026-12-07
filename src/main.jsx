import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
// Guider design system first, then the tailwind helpers.
import './design-system.css'
import './index.css'

// HashRouter keeps the links working on GitHub Pages / any static host
// without server rewrites.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
)
