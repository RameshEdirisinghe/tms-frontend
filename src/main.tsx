import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './styles/globals.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <div className='w-full h-screen flex flex-col justify-center items-center bg-background1'>
        <App />
      </div>
  </StrictMode>,
)