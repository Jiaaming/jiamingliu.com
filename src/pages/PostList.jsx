import { useOutletContext } from 'react-router-dom'
import PostRow from '../components/PostRow'

const PostList = () => {
  const { posts, labels } = useOutletContext()
  const groups = new Map()
  for (const post of posts) {
    if (post.category !== 'posts') continue
    const year = post.date.slice(0, 4)
    if (!groups.has(year)) groups.set(year, [])
    groups.get(year).push(post)
  }

  return (
    <>
      <h1 className="sr-only">{labels.nav.posts}</h1>
      {[...groups].map(([year, entries]) => (
        <section key={year} className="year">
          <h2>{year}</h2>
          <div>
            {entries.map((post) => <PostRow key={post.id} post={post} shortDate />)}
          </div>
        </section>
      ))}
    </>
  )
}

export default PostList
