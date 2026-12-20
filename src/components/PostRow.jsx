import { Link, useOutletContext } from 'react-router-dom'

const PostRow = ({ post, shortDate }) => {
  const { locale } = useOutletContext()
  const date = post.date.replaceAll('.', '-')
  const display = new Date(date).toLocaleDateString(locale === 'zh' ? 'zh-CN' : 'en-US', {
    year: shortDate ? undefined : 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
  return (
    <Link reloadDocument to={`/posts/${post.id}/`} className="entry">
      <span>{post.title}</span>
      <time dateTime={date}>{display}</time>
      <svg width="7" height="12" viewBox="0 0 7 12" aria-hidden="true">
        <path d="m1 1 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  )
}

export default PostRow
