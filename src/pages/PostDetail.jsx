import { useEffect } from 'react'
import { Link, useParams, useOutletContext } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import Outline from '../components/Outline'
import slugify from '../utils/slugify'

const buildOutline = (content) => {
  if (!content) return []
  return content
    .split('\n')
    .map((line) => line.match(/^(#{1,3})\s+(.*)$/))
    .filter(Boolean)
    .map(([, hashes, text]) => ({
      level: hashes.length,
      text: text.trim(),
      id: slugify(text),
    }))
}

const PostDetail = () => {
  const { postId } = useParams()
  const { posts, labels } = useOutletContext()
  const index = posts.findIndex((p) => p.id === postId)
  const post = posts[index]
  const previous = posts[index + 1]
  const next = posts[index - 1]

  useEffect(() => {

    const anchorHash = window.location.hash.slice(1)

    if (anchorHash) {

      setTimeout(() => {
        const element = document.getElementById(decodeURIComponent(anchorHash))
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
      }, 100)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [postId])

  if (!post) {
    return (
      <div className="p-1 sm:p-2">
        <p className="text-sm text-muted">{labels.common.postNotFound}</p>
        <Link reloadDocument className="underline mt-2" to="/">
          ← {labels.common.backToPosts}
        </Link>
      </div>
    )
  }

  const headings = buildOutline(post.content || post.excerpt)

  return (
    <>
      <div className="space-y-3 max-w-[660px]">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <Link reloadDocument className="hover:text-accent" to="/">
            ← {labels.common.backToPosts}
          </Link>
          <span aria-hidden="true">•</span>
          <span className="tabular-nums">{post.date}</span>
        </div>
        <h1 className="post-title">{post.title}</h1>
        {post.isFallback ? (
          <p className="rounded-lg border border-border bg-panel px-3 py-2 text-sm text-muted">
            {labels.common.fallbackNotice}
          </p>
        ) : null}
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {post.tags.map((tag) => (
            <Link key={tag} reloadDocument to={`/tags/?tag=${encodeURIComponent(tag)}`} className="topic">
              {tag}
            </Link>
          ))}
        </div>

        {headings.length > 0 && (
          <details className="lg:hidden border-y border-border py-3 text-sm">
            <summary className="cursor-pointer">{labels.common.outline}</summary>
            <Outline headings={headings} title={null} />
          </details>
        )}
      </div>

      <div className={`grid grid-cols-1 gap-10 mt-6 ${headings.length ? 'lg:grid-cols-[minmax(0,1fr)_190px]' : 'max-w-[660px]'}`}>
        <div className="min-w-0 max-w-[660px]">
          <div className="markdown">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeHighlight]}
              components={{
                h1: ({ node, children, ...rest }) => {
                  const text =
                    node?.children?.map((child) => child.value || '').join(' ') ||
                    children?.[0] ||
                    ''
                  const id = slugify(text)
                  return (
                    <h1 id={id} {...rest}>
                      {children}
                    </h1>
                  )
                },
                h2: ({ node, children, ...rest }) => {
                  const text =
                    node?.children?.map((child) => child.value || '').join(' ') ||
                    children?.[0] ||
                    ''
                  const id = slugify(text)
                  return (
                    <h2 id={id} {...rest}>
                      {children}
                    </h2>
                  )
                },
                h3: ({ node, children, ...rest }) => {
                  const text =
                    node?.children?.map((child) => child.value || '').join(' ') ||
                    children?.[0] ||
                    ''
                  const id = slugify(text)
                  return (
                    <h3 id={id} {...rest}>
                      {children}
                    </h3>
                  )
                },
                a: ({ children, ...props }) => {
                  return (
                    <a {...props} target="_blank" rel="noopener noreferrer">
                      {children}
                    </a>
                  )
                },
                ul: ({ children }) => {
                  return <ul className="list-disc list-outside ml-6 space-y-2">{children}</ul>
                },
                ol: ({ children }) => {
                  return <ol className="list-decimal list-outside ml-6 space-y-2">{children}</ol>
                },
                li: ({ children }) => {
                  return <li className="text-ink">{children}</li>
                },
                img: ({ node, ...props }) => {
                  if (!props.src) return null
                  const alt = node?.properties?.alt || ''
                  return (
                    <span className="block my-8 space-y-2">
                      <img {...props} alt={alt} className="w-full h-auto" />
                      {alt ? <span className="block text-[13px] leading-relaxed text-muted text-center">{alt}</span> : null}
                    </span>
                  )
                },
              }}
            >
              {post.content || post.excerpt}
            </ReactMarkdown>
          </div>
          <nav className="adjacent">
            {previous && (
              <Link reloadDocument rel="prev" to={`/posts/${previous.id}/`}>
                <span>← {labels.common.previous}</span>
                {previous.title}
              </Link>
            )}
            {next && (
              <Link reloadDocument rel="next" to={`/posts/${next.id}/`}>
                <span>{labels.common.next} →</span>
                {next.title}
              </Link>
            )}
          </nav>
        </div>
        <aside className="hidden lg:block sticky top-10 self-start max-h-[80vh] overflow-auto">
          <Outline headings={headings} title={labels.common.outline} />
        </aside>
      </div>

      <button
        type="button"
        className="mt-8 text-sm text-muted hover:text-accent"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={labels.common.scrollToTop}
      >
        ↑ {labels.common.scrollToTop}
      </button>
    </>
  )
}

export default PostDetail
