import { Link } from 'react-router-dom'

const Pill = ({ children }) => (
  <Link reloadDocument to={`/tags/?tag=${encodeURIComponent(children)}`} className="topic">
    {children}
  </Link>
)

export default Pill
