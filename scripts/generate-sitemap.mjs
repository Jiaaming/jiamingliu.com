import fs from 'node:fs'
import { postsByLocale } from '../src/data/posts.generated.js'
import { pagePath, SITE_URL } from '../src/seo.js'

const baseUrl = (process.env.SITE_URL || SITE_URL).replace(/\/+$/, '')
const entries = []
for (const locale of ['zh', 'en']) {
  for (const route of ['/', '/posts', '/tags']) entries.push({ route, locale })
  for (const post of postsByLocale[locale]) {
    if (!post.isFallback) entries.push({ route: `/posts/${post.id}`, locale, date: post.date.replaceAll('.', '-') })
  }
}
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(({ route, locale, date }) => `  <url><loc>${baseUrl}${pagePath(route, locale)}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`
fs.writeFileSync('public/sitemap.xml', xml)
console.log(`Generated sitemap with ${entries.length} entries.`)
