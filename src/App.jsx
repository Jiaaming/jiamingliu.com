import { useEffect, useMemo } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Shell from './layouts/Shell'
import About from './pages/About'
import PostList from './pages/PostList'
import PostDetail from './pages/PostDetail'
import Tags from './pages/Tags'
import { DEFAULT_LOCALE, translations } from './i18n'
import { postsByLocale } from './data/posts'
import { getMetadata } from './seo'

function App({ locale = DEFAULT_LOCALE }) {
  const location = useLocation()
  useEffect(() => {
    document.documentElement.lang = locale
    const metadata = getMetadata(location.pathname, locale)
    document.title = metadata.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', metadata.url)
    for (const key of ['title', 'description', 'url']) {
      document.querySelector(`meta[property="og:${key}"]`)?.setAttribute('content', metadata[key])
    }
  }, [locale, location.pathname])

  const labels = translations[locale]

  const localizedPosts = useMemo(
    () => postsByLocale[locale] ?? postsByLocale[DEFAULT_LOCALE] ?? [],
    [locale],
  )

  const orderedPosts = useMemo(
    () => [...localizedPosts].sort((a, b) => b.date.localeCompare(a.date)),
    [localizedPosts],
  )

  return (
    <Routes>
      <Route
        path="/"
        element={<Shell posts={orderedPosts} locale={locale} labels={labels} />}
      >
        <Route index element={<About />} />
        <Route path="posts" element={<PostList posts={orderedPosts} />} />
        <Route path="tags" element={<Tags />} />
        <Route path="posts/:postId" element={<PostDetail />} />
        <Route path="about" element={<Navigate to="/" replace />} />
        <Route path="*" element={<p>{locale === 'en' ? 'Page not found.' : '页面未找到。'}</p>} />
      </Route>
    </Routes>
  )
}

export default App
