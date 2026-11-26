# Personal website

A React + Vite blog deployed as static files. No application server is required.

## Development

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

The build imports Markdown, generates the sitemap, builds the browser assets,
and renders every page to HTML at build time. Deploy the contents of `dist/`.
The temporary `dist-ssr/` build is removed automatically; SSR is used only during
building and does not require Node on the hosting service.

Examples of generated files:

- `dist/index.html`: Chinese home page
- `dist/posts/index.html`: Chinese article list
- `dist/posts/aws-intern-takeaway/index.html`: Chinese article
- `dist/en/posts/aws-intern-takeaway/index.html`: English article
- `dist/404.html`: fallback for hosts with custom 404 support

The HTML contains article content, navigation, descriptions, canonical URLs,
and language alternatives before JavaScript runs. React hydrates it to enable
interactive features. Main navigation uses document loads so each page receives
its own generated metadata. English URLs start with `/en/`; language is determined
by the URL rather than browser storage. Untranslated English fallbacks canonicalize
to the Chinese original and are excluded from the sitemap.

## Hosting

Use a static host that serves directory `index.html` files, such as GitHub Pages.
Do not rewrite every request to the home page: direct article requests should
serve their own generated HTML, and unknown paths should return HTTP 404 using
`404.html`. Verify this configuration on your actual host after deployment.

Existing `/#/posts/...` links migrate in the browser to `/posts/...`, preserving
query parameters and heading fragments. This compatibility needs JavaScript
because URL fragments are not sent to the host. New links use ordinary paths.

## Content

Add Markdown under `content/` and translations under `content/en/`, using the
same frontmatter `id`. Rebuild after changes. The existing importer includes all
Markdown files, including future-dated entries; remove unpublished drafts from
these content directories before deploying.

Site URL configuration is in `src/seo.js`. `SITE_URL` can override the sitemap
base URL when running its standalone generation command.
