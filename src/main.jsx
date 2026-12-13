import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GithubProvider } from './features/github/GithubProvider'
import { scheduleRefresh } from './animations/gsap'
import './index.css'
import './github.css'
import './features/profile-switcher/ProfileSwitcher.css'
import App from './App.jsx'

// Global ScrollTrigger refresh on load and fonts ready
if (typeof window !== 'undefined') {
  window.addEventListener('load', () => scheduleRefresh(100));
  document.fonts?.ready?.then(() => scheduleRefresh(100));
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GithubProvider>
      <App />
    </GithubProvider>
  </StrictMode>,
)