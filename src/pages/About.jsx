import { useOutletContext } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import aboutContentEn from '../content/about.en.md?raw'
import aboutContentZh from '../content/about.md?raw'

const ABOUT_CONTENT = {
  zh: aboutContentZh,
  en: aboutContentEn,
}

const About = () => {
  const { locale, labels } = useOutletContext()
  const aboutContent = ABOUT_CONTENT[locale] ?? ABOUT_CONTENT.zh

  return (
    <div className="markdown max-w-[680px] mx-auto">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          h2: ({ children }) => (
            <header className="flex items-center gap-4">
              <img src="/avatar.jpg" width="56" height="56" className="rounded-full aspect-square object-cover" alt={labels.about.avatarAlt} />
              <h1 className="section-heading">{children}</h1>
            </header>
          ),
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
        }}
      >
        {aboutContent}
      </ReactMarkdown>
    </div>
  )
}

export default About
