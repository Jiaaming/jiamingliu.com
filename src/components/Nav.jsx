import { Link, useLocation } from 'react-router-dom'
import navItems from '../config/navItems'

const LanguageSwitch = ({ locale, labels, className = '' }) => {
  const location = useLocation()
  const href = `${locale === 'zh' ? '/en' : ''}${location.pathname}${location.search}${location.hash}`
  return (
    <a href={href} className={className} aria-label={labels.localeToggle.ariaLabel}>
      {labels.localeToggle.label}
    </a>
  )
}

export const Sidebar = ({ currentPath, locale, labels }) => (
  <aside className="hidden md:flex flex-col gap-2 w-32 pt-4">
    {navItems.map((item) => {
      const isActive = item.path === '/' ? currentPath === '/' : currentPath.startsWith(item.path)
      return (
        <Link reloadDocument key={item.key} to={item.path} className={`sidebar-link ${isActive ? 'active' : ''}`}>
          {labels.nav[item.key]}
        </Link>
      )
    })}
    <LanguageSwitch
      locale={locale}
      labels={labels}
      className="sidebar-link mt-2 w-fit appearance-none border-0 bg-transparent p-0 text-left cursor-pointer"
    />
  </aside>
)

export const MobileNav = ({ currentPath, locale, labels }) => (
  <div className="md:hidden flex flex-wrap items-center gap-2 mb-4">
    {navItems.map((item) => {
      const isActive = item.path === '/' ? currentPath === '/' : currentPath.startsWith(item.path)
      return (
        <Link reloadDocument
          key={item.key}
          to={item.path}
          className={`px-3 py-1 rounded-md border text-sm ${
            isActive ? 'bg-ink text-white border-ink' : 'border-border bg-white text-muted'
          }`}
        >
          {labels.nav[item.key]}
        </Link>
      )
    })}
    <LanguageSwitch
      locale={locale}
      labels={labels}
      className="px-3 py-1 rounded-md border border-border bg-white text-sm text-muted transition-colors duration-150 hover:border-accent hover:text-accent"
    />
  </div>
)

export default Sidebar
