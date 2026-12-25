# Hippey's website

Plain HTML pages, with shared parts in `js/` and styles built by Tailwind.

| To change | Edit |
|---|---|
| Menu, footer, and what every page shares | `js/layout.js` |
| Google reviews box (Home, Reviews) | `js/google-reviews.js`, `css/google-reviews.css` |
| Facebook phone (Home) | `js/facebook-phone.js`, `css/facebook-phone.css` |
| Blog posts above the footer (every page) | `js/blog.js`, `css/blog.css` |
| Everything else about the look | `style.css` |
| Products, stores, reviews | `data/` |
| Review comments on the draft (easy to turn off) | `comments/README.md` |
| How Cloudflare publishes the site | `wrangler.jsonc`, `.assetsignore` |

The blog section is reserved for WordPress and stays hidden until `WORDPRESS` is
set in `js/blog.js`. Add `?blog=preview` to a page address to see it.

After changing a style or a class, rebuild `tailwind.css`:

```bash
npm install
```

```bash
npm run build:css
```
