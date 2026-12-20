import fs from 'node:fs'
import path from 'node:path'
import { render } from '../dist-ssr/entry-server.js'
import { postsByLocale } from '../src/data/posts.generated.js'
import { getMetadata, pagePath, SITE_URL } from '../src/seo.js'

const template = fs.readFileSync('dist/index.html', 'utf8')
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
let count = 0
for (const locale of ['zh', 'en']) {
  const routes = ['/', '/posts', '/tags', '/about', ...postsByLocale[locale].map((post) => `/posts/${post.id}`)]
  for (const route of routes) {
    const metadata = getMetadata(route, locale)
    const markup = render(route, locale)
    const postId = route.startsWith('/posts/') ? route.slice('/posts/'.length) : null
    const translated = !postId || ['zh', 'en'].every((language) => postsByLocale[language].some((post) => post.id === postId && !post.isFallback))
    const canonical = locale === 'en' && !translated ? `${SITE_URL}${pagePath(route, 'zh')}` : metadata.url
    const head = `\n<meta name="description" content="${escape(metadata.description)}" />\n<link rel="canonical" href="${canonical}" />\n${translated ? ['zh', 'en'].map((language) => `<link rel="alternate" hreflang="${language}" href="${SITE_URL}${pagePath(route === '/posts' ? '/' : route, language)}" />`).join('\n') : ''}\n${['title', 'description', 'url'].map((key) => `<meta property="og:${key}" content="${escape(metadata[key])}" />`).join('\n')}\n`
    const html = template.replace(/<html lang="[^"]*">/, `<html lang="${locale}">`).replace(/<title>.*?<\/title>/s, `<title>${escape(metadata.title)}</title>${head}`).replace('<div id="root"></div>', `<div id="root">${markup}</div>`)
    const destination = path.join('dist', pagePath(route, locale), 'index.html')
    fs.mkdirSync(path.dirname(destination), { recursive: true })
    fs.writeFileSync(destination, html)
    count++
  }
}
// Hosts such as GitHub Pages serve this with an actual 404 status.
fs.writeFileSync('dist/404.html', template.replace('<title>James Liu的博客</title>', '<title>Page not found | Jiaming Liu</title><meta name="robots" content="noindex" />').replace('</body>', '<noscript>Page not found. <a href="/">Return home</a></noscript></body>'))
fs.rmSync('dist-ssr', { recursive: true, force: true })
console.log(`Generated ${count} static HTML pages.`)
