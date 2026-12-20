import { useMemo, useSyncExternalStore } from 'react'
import { useOutletContext, useSearchParams } from 'react-router-dom'
import TagFilter from '../components/TagFilter'
import PostRow from '../components/PostRow'

const SectionTitle = ({ children }) => (
  <h2 className="section-heading" aria-live="polite">{children}</h2>
)

const Tags = () => {
  const { posts, labels } = useOutletContext()
  const [searchParams, setSearchParams] = useSearchParams()
  // Match the query-free static HTML during hydration, then apply the URL filter.
  const activeTag = useSyncExternalStore(
    () => () => {},
    () => searchParams.get('tag'),
    () => null,
  )

  const tags = useMemo(() => {
    const counts = posts.reduce((acc, post) => {
      post.tags.forEach((tag) => {
        acc[tag] = (acc[tag] || 0) + 1
      })
      return acc
    }, {})
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
  }, [posts])

  const filteredPosts = useMemo(() => {
    if (!activeTag) return posts
    return posts.filter((post) => post.tags.includes(activeTag))
  }, [activeTag, posts])

  const handleSelectTag = (tag) => {
    if (tag) {
      setSearchParams({ tag })
    } else {
      setSearchParams({})
    }
  }

  return (
    <div className="space-y-4">
      <h1 className="section-heading">{labels.nav.tags}</h1>
      <TagFilter tags={tags} activeTag={activeTag} onSelect={handleSelectTag} allLabel={labels.common.all} />

      <div className="pt-6 border-t border-border">
        <SectionTitle>
          {activeTag
            ? labels.tags.postsTagged(activeTag, filteredPosts.length)
            : labels.tags.allPosts(filteredPosts.length)}
        </SectionTitle>
        <div className="mt-2">
          {filteredPosts.map((post) => (
            <PostRow key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Tags
