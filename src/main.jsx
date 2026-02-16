import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx';
import ContextData from './contextAPI/ContextData.jsx';
import products from './assets/products.json';
createRoot(document.getElementById('root')).render(
  <ContextData.Provider value={{ products }}>
    <App />
  </ContextData.Provider>

)
