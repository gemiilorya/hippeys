# Review comments

Anyone who opens the site can double-click a part of a page and leave a comment.
This is for reviewing the draft. Take it off before the real launch.

**Turn it off:** in `js/layout.js`, delete the line that imports
`../comments/comments.js`. Visitors see nothing, and the comments stay saved.

**Remove it and every saved comment for good:**

1. Delete the line above and the `comments/` folder.
2. In `wrangler.jsonc`, delete `main`, `binding`, `run_worker_first` and
   `durable_objects`, and add this to the end of `migrations`:
   `{ "tag": "comments-2", "deleted_classes": ["Comments"] }`

**Read every comment at once:** open `/api/comments` on the site.

| File | What it does |
|---|---|
| `comments.js` | Pins, form, list and instructions on the page |
| `worker.js` | Saves the comments on Cloudflare |
