import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GithubProvider } from './features/github/GithubProvider'
import {
  AdminAuthProvider,
  AdminEditorProvider,
  AdminLogin,
  ContentProvider,
} from './features/admin'
import { scheduleRefresh } from './animations/gsap'
import './index.css'
import './github.css'
import './features/profile-switcher/ProfileSwitcher.css'
import './features/admin/styles/admin.css'
import App from './App.jsx'

// Global ScrollTrigger refresh on load and fonts ready
if (typeof window !== 'undefined') {
  window.addEventListener('load', () => scheduleRefresh(100));
  document.fonts?.ready?.then(() => scheduleRefresh(100));
}

/**
 * Hide the preloader once React has mounted and the first paint is done.
 * This ensures a seamless transition from preloader to app.
 */
function hidePreloader() {
  const preloader = document.getElementById('preloader');
  if (preloader && !preloader.classList.contains('hidden')) {
    // Use requestAnimationFrame to wait for the next paint
    requestAnimationFrame(() => {
      preloader.classList.add('hidden');
      // Remove from DOM after transition completes
      setTimeout(() => preloader.remove(), 600);
    });
  }
}

const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
const isAdminLoginRoute = currentPath === '/admin';
if (isAdminLoginRoute) {
  // The public layout offsets body by the fixed header height; the standalone
  // login page has no header.
  document.documentElement.classList.add('admin-login-route');
}

const root = createRoot(document.getElementById('root'));
root.render(
  <StrictMode>
    {isAdminLoginRoute ? (
      <AdminAuthProvider>
        <AdminLogin />
      </AdminAuthProvider>
    ) : (
      <GithubProvider>
        <ContentProvider>
          <AdminAuthProvider>
            <AdminEditorProvider>
              <App />
            </AdminEditorProvider>
          </AdminAuthProvider>
        </ContentProvider>
      </GithubProvider>
    )}
  </StrictMode>,
);

// Hide preloader after React has flushed its initial render
// Using setTimeout(0) to run after the current task (React render) completes
setTimeout(hidePreloader, 0);
