import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'   // ✅ REQUIRED
import routes from './Routes.jsx'                      // ✅ REQUIRED
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={routes}></RouterProvider>
  </StrictMode>,
)
