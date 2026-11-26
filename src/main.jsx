import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

// Old shared links used /#/posts/id, optionally followed by a heading anchor.
if (window.location.hash.startsWith('#/')) {
  const legacyPath = window.location.hash.slice(1)
  window.location.replace(`/${legacyPath.replace(/^\/+/, '')}`)
} else {
  const locale = /^\/en(?:\/|$)/.test(window.location.pathname) ? 'en' : 'zh'
  const root = document.getElementById('root')
  const app = (
    <StrictMode>
      <BrowserRouter basename={locale === 'en' ? '/en' : '/'}>
        <App locale={locale} />
      </BrowserRouter>
    </StrictMode>
  )
  if (root.hasChildNodes()) hydrateRoot(root, app)
  else createRoot(root).render(app)
}
