# sanchit's website

Personal portfolio at https://www.sanchitkatdare.com. Plain HTML, CSS and one small script. No build step, no framework.

## Structure

Single page. Resume and projects are `<section>` blocks in `index.html`, reached via `#anchor` links. Empty sections and the nav carry the `hidden` attribute; remove it once a section has content.

```
index.html          the whole site (#resume, #projects)
css/style.css       light/dark via prefers-color-scheme
js/flip.js          headline word animation
_headers            security headers
_redirects          old routes -> / (or their anchor)
.assetsignore       files Cloudflare must not publish (.git, docs, config)
robots.txt
```

## Deployment

Cloudflare Workers static assets, connected to GitHub. Push to `master` to deploy. The repo root is the asset directory, so any new non-site file must go in `.assetsignore`.

## Local dev

```
python3 -m http.server 8080
```

Then open http://localhost:8080. `_headers` and `_redirects` only apply on Cloudflare.
