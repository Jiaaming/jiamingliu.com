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
          <img src="/avatar.jpg" width="34" height="34" alt="" />
          James Liu
        </Link>
        <nav>
          {navItems.map(({ key, path }) => (
            <Link reloadDocument key={key} to={path} aria-current={activePath === path ? 'page' : undefined}>
              {labels.nav[key]}
            </Link>
          ))}
        </nav>
        <a href={href} className="language" aria-label={labels.localeToggle.ariaLabel}>
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.45" aria-hidden="true">
            <circle cx="10" cy="10" r="8.5" />
            <ellipse cx="10" cy="10" rx="3.7" ry="8.5" />
            <path d="M1.5 10h17" />
          </svg>
          {labels.localeToggle.label}
        </a>
      </div>
    </header>
  )
}

export default Nav
