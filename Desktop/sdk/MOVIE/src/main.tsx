import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { GenresProvider } from './context/genreContext.tsx'
import { SearchProvider } from './context/searchResultContext.tsx'
import { ClerkProvider } from '@clerk/react'
import { dark } from '@clerk/themes'

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if(!PUBLISHABLE_KEY){
    throw new Error("Clerk publishable key is missing. Please set VITE_CLERK_PUBLISHABLE_KEY in your environment variables.")
}

createRoot(document.getElementById('root')!).render(
 
    <ClerkProvider publishableKey={PUBLISHABLE_KEY} appearance={{
      theme: dark
    }}>
      <BrowserRouter>
        <SearchProvider>
          <GenresProvider>
            <App />
          </GenresProvider>
        </SearchProvider>
      </BrowserRouter>
    </ClerkProvider>

)
