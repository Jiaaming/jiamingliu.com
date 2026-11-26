import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'

export function render(pathname, locale) {
  return renderToString(
    <StaticRouter basename={locale === 'en' ? '/en' : '/'} location={`${locale === 'en' ? '/en' : ''}${pathname}`}>
      <App locale={locale} />
    </StaticRouter>,
  )
}
