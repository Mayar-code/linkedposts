import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { HeroUIProvider } from '@heroui/react'
import ContextProvider from './Context/CounterContext.jsx'
import AuthContextProvider from './Context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
        <HeroUIProvider>


     <ContextProvider>
             <AuthContextProvider>
                     <App />
             </AuthContextProvider>
            

     </ContextProvider>

        </HeroUIProvider>

  </StrictMode>,
)
