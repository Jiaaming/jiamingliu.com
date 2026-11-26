import { postsByLocale } from './data/posts.generated.js'

export const SITE_URL = 'https://www.jiamingliu.com'
export const pagePath = (route, locale) => `${locale === 'en' ? '/en' : ''}${route === '/' ? '/' : `${route.replace(/\/$/, '')}/`}`

export function getMetadata(pathname, locale) {
  const route = pathname.replace(/\/$/, '') || '/'
  const post = postsByLocale[locale].find((entry) => route === `/posts/${entry.id}`)
  const name = locale === 'en' ? 'Jiaming (James) Liu' : '刘佳铭 James Liu'
  const title = post ? `${post.title} | ${name}` : `${route === '/posts' ? (locale === 'en' ? 'Posts | ' : '文章 | ') : route === '/tags' ? (locale === 'en' ? 'Tags | ' : '标签 | ') : ''}${name}`
  const description = post
    ? (post.excerpt || post.content).replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[#*_`~>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 160)
    : locale === 'en' ? 'A software engineer in Vancouver writing about travel, technology, and life.' : '刘佳铭的个人博客：记录旅行见闻，以及对科技、人文与生活的思考。'
  return { title, description, url: `${SITE_URL}${pagePath(route, post?.isFallback ? 'zh' : locale)}` }
}
