# bisage-guides

Step-by-step guides that teach people to use BISage, a business management application. The site is plain HTML and CSS
on GitHub Pages, with no build step.

**Who they are for:** beginners who do the daily work and know nothing about the feature yet. Pages for administrators,
who set things up, are kept separate.

**Writing or changing a guide?** Read [`AGENTS.md`](AGENTS.md) first, whether you are a person or an AI assistant. It says
how a guide is structured, how to write for beginners, and what to check.

## Guides

| Guide | Start page |
|---|---|
| Job Card | `job-card/index.html` (the walkthrough is `job-card/walkthrough.html`) |
| Pharmacy | `pharmacy/index.html` |
| Open Orders by Item | `open-orders/index.html` (the walkthrough is `open-orders/walkthrough.html`) |

## Layout

```
index.html              landing page listing the guides
assets/css/style.css    the one stylesheet
assets/js/site.js       sidebar, "On this page", previous/next and the screenshot zoom
assets/img/             logo and favicon
AGENTS.md               the writing rules for every guide (CLAUDE.md only points to it)
job-card/*.html         the Job Card guide pages
job-card/img/*.png      its screenshots
pharmacy/*.html         the Pharmacy guide pages, screenshots in pharmacy/img/
open-orders/*.html      the Open Orders by Item guide pages, screenshots in open-orders/img/
.nojekyll               serve the files as they are (no Jekyll)
```

## Adding a guide or a page

Follow the steps in [`AGENTS.md`](AGENTS.md#adding-a-guide-or-a-page).

## Previewing locally

Serve the folder from a local web server, for example `python -m http.server 8000`, then open
`http://localhost:8000/`.

## Publishing

In the repository's **Settings → Pages**, set the source to **Deploy from a branch**, branch `main`, folder `/ (root)`.
This repository is not named `<owner>.github.io`, so GitHub serves it as a project site under
`https://<owner>.github.io/bisage-guides/`. All the links are relative, so it works at that address.

The screenshots come from a demonstration company: the names, numbers and vehicles in them are sample data.
