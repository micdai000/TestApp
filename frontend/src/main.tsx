import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  // enforse rules that react has for components, such as not allowing side effects in the render phase, and warning about deprecated APIs. It helps to identify potential problems in an application and ensures that components are following best practices.
  <StrictMode> 
    <App />
  </StrictMode>,
)
