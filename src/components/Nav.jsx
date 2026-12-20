import { Link, useLocation } from 'react-router-dom'
import navItems from '../config/navItems'

const Nav = ({ locale, labels }) => {
  const { pathname, search, hash } = useLocation()
  const activePath = pathname.startsWith('/posts') ? '/' : pathname.replace(/\/?$/, '/')
  const href = `${locale === 'zh' ? '/en' : ''}${pathname}${search}${hash}`
  return (
    <header className="masthead">
      <div className="bar">
        <Link reloadDocument to="/" className="brand">
          Jiaming Liu
        </Link>
        <nav>
          {navItems.map(({ key, path }) => (
            <Link reloadDocument key={key} to={path} aria-current={activePath === path ? 'page' : undefined}>
              {labels.nav[key]}
            </Link>
          ))}
        </nav>
        <a href={href} className="language" aria-label={labels.localeToggle.ariaLabel}>
          {labels.localeToggle.label}
        </a>
      </div>
    </header>
  )
}

export default Nav
