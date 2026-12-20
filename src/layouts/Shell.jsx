import { Outlet } from 'react-router-dom'
import Nav from '../components/Nav'

const Shell = ({ posts, locale, labels }) => (
  <>
    <Nav locale={locale} labels={labels} />
    <main className="page">
      <Outlet context={{ posts, locale, labels }} />
    </main>
  </>
)

export default Shell
