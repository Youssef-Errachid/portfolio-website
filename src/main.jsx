import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GithubProvider } from './features/github/GithubProvider'
import './index.css'
import './github.css'
import './features/profile-switcher/ProfileSwitcher.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GithubProvider>
      <App />
    </GithubProvider>
  </StrictMode>,
)