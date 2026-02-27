import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import UserText from './UserText.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UserText />
  </StrictMode>,
)
