# sanchit's website

Personal portfolio site. Plain HTML and CSS, no build step, deployed on [Cloudflare Pages](https://pages.cloudflare.com).

## Stack

- HTML + CSS only, no JavaScript framework, no build tooling
- Dark mode via `prefers-color-scheme`
- Expandable UI via `<details>`/`<summary>`
- Deployment: Cloudflare Pages (push to `master`, auto-deploys)

## Structure

```
index.html          /           vanilla landing page
resume.html         /resume
projects/
  index.html        /projects
dev/
  index.html        /dev        dev-mode landing
  resume.html       /dev/resume
lab/
  index.html        /lab
css/
  style.css
_headers            security headers (Cloudflare Pages)
robots.txt
sitemap.xml
```

## Deployment

No build step. Cloudflare Pages serves the repo root directly.

Settings:
- Build command: *(none)*
- Output directory: `/`

## Dev

Open any `.html` file in a browser, or use any static file server:

```bash
npx serve .
```
