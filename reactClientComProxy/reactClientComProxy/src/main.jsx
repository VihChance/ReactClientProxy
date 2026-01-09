import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Jorge,Jorge2} from "./jorge.jsx"
import ServiceInvoker from "./ServiceInvoker.jsx";


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <ServiceInvoker/>
  </StrictMode>,
)
