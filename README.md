[![Netlify Status](https://api.netlify.com/api/v1/badges/88d3a42c-0fc5-41bd-ab2a-b59af790d50d/deploy-status)](https://app.netlify.com/sites/petersowah/deploys)

# petersowah.dev

Personal site and blog - [petersowah.dev](https://petersowah.dev)

Jekyll, with a custom theme. No CSS framework, no build step beyond Jekyll's own Sass.

## Design

- **Palette** - cool paper and ink with a cobalt accent; kente gold is kept for branch lines in the experience graph. Light by default, deep navy dark mode. Tokens live in `_sass/_tokens.scss`.
- **Type** - Schibsted Grotesk throughout; JetBrains Mono only for code, repo names and git refs.
- **Experience graph** - career drawn as `git log --graph`: roles on the main line, side work on a branch. Rows come from `_data/experience.json` (`lane: main|side`).
- **SEO** - `_includes/seo.html` emits meta, Open Graph, Twitter cards and JSON-LD (Person, WebSite, ProfilePage, BlogPosting, BreadcrumbList). Plus `robots.txt`, `site.webmanifest`, sitemap, and Netlify 301s in `_redirects`.

## Running it

```bash
bundle install
bundle exec jekyll serve
```

## Layout

```
_sass/          tokens, base, and one partial per region
_layouts/       default, post, page, about, writing
_includes/      header, footer, contact, post-list, social, seo
_data/          author.json, experience.json, work.json, projects.json, social.json
_posts/         posts, front matter takes title, description, tags, feature_image
```

Site-wide values - navigation, description, pagination - live in `_config.yml`.
Bio, stack list and social links live in `_data/`, not in templates.
