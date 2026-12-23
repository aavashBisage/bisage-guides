# bisage-guides

GitHub Pages guides for using the BISage application, written in plain HTML and CSS. There is no build step.

## Guides

| Guide | Start page |
|---|---|
| Job Card | `job-card/index.html` (the walkthrough is `job-card/walkthrough.html`) |
| Pharmacy | `pharmacy/index.html` |
| Open Orders by Item | `open-orders/index.html` |

## Layout

```
index.html              landing page listing the guides
assets/css/style.css    the one stylesheet
assets/js/site.js       sidebar, "On this page", previous/next and the screenshot zoom
assets/img/             logo and favicon
job-card/*.html         the Job Card guide pages
job-card/img/*.png      its screenshots
open-orders/*.html      the Open Orders by Item guide pages, screenshots in open-orders/img/
.nojekyll               serve the files as they are (no Jekyll)
```

## Adding a page

1. Copy an existing page in the same folder and replace what is inside `<main>`.
2. Add one line for it to `NAV` in `assets/js/site.js`. The sidebar and the previous/next links come from that list.
3. Give every `<h2>` an `id`. The "On this page" box is built from them.

## Previewing locally

Serve the folder from a local web server, for example `python -m http.server 8000`, then open
`http://localhost:8000/`.

## Publishing

In the repository's **Settings → Pages**, set the source to **Deploy from a branch**, branch `main`, folder `/ (root)`.
This repository is not named `<owner>.github.io`, so GitHub serves it as a project site under
`https://<owner>.github.io/bisage-guides/`. All the links are relative, so it works at that address.

The screenshots come from a demonstration company: the names, numbers and vehicles in them are sample data.
