import { Link } from 'react-router-dom'

const PostRow = ({ post, shortDate }) => (
  <Link reloadDocument to={`/posts/${post.id}/`} className="entry">
    <span>{post.title}</span>
    <time dateTime={post.date.replaceAll('.', '-')}>
      {shortDate ? post.date.slice(5) : post.date}
    </time>
  </Link>
)

export default PostRow
