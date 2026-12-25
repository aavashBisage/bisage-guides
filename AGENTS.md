# Instructions for AI assistants

Read this before writing or changing a guide. `README.md` has the file layout, previewing and publishing.

## What this is

Step-by-step guides that teach people to use BISage, a business management application (sales, purchase, stock,
accounts and more). Each guide covers one feature or one line of business. It is a public website of plain HTML pages.

BISage also has its own user manual, opened with the `?` button or `F1`, which describes every screen in full. A guide
does a different job: it takes someone who has never seen the feature and gets them through it. Do not copy the manual.

## Who reads it

1. **Beginners who do the daily work**: cashiers, storekeepers, sales staff. They know their own job but have never used
   the feature, and may never have heard its name. Most pages are for them.
2. **Administrators** who switch features on, set them up and give permissions. They get their own pages.

Never mix the two. If a beginner's step depends on setup, say "ask your administrator" and link to the administrator page
if there is one. An administrator page has "(for administrators)" after its title in `NAV`, comes last in its guide, and
carries this directly under its `<h1>`:

```html
<span class="role">For administrators</span>
```

## What every guide contains

Pages in this order. `open-orders/` is the model: read its four pages before writing.

| Page | File | Must have |
|---|---|---|
| Overview | `index.html` | A short everyday story showing the problem the feature solves; when to use it; a "Words used in this guide" table; where to find the screen; links to the other pages |
| Walkthrough | `walkthrough.html` | One example followed from start to finish in numbered steps, with the same names and numbers in the text and the screenshots |
| Details | named for its subject | Fields, filters and columns, for looking things up; it ends with "If something looks wrong" |
| Extra reading (optional) | named for its subject | How it connects to other screens; its first line says the reader can skip it |
| Administrator pages (if needed) | named for its subject | Setup, settings and permissions |

A large feature can have several details pages.

## How to write

- Say what something is **for** before how to use it.
- Explain every business word, BISage word and abbreviation the first time it appears, and in the word list. Assume the
  reader does not know POS, challan, pending, draft or QC.
- Use short sentences and everyday words. Speak to the reader as "you".
- One action per step. Say what the reader should see afterwards.
- Write labels exactly as they appear on screen, inside `<span class="ui">…</span>`.
- Give the full path to a screen: left menu, then each click.
- Show a small example with numbers before any formula or rule.
- Keep rare exceptions out of the walkthrough. Put them on the details page.
- Warn **before** a step that cannot be undone, and say how to undo the ones that can.
- When a button may be missing, say that it is a permission and that the administrator can help.
- Do not leave a gap. If the example needs something first, such as a selling price, show how to do it or link to where it is shown.
- Leave out how the software is built: no database, code or API terms.

## Check the facts in the application

- Click through every step yourself on the test site the maintainer gives you, and take the screenshots there. If you
  were not given one, ask. Never use a live customer site.
- The product's code or manual can help you find things, but does not replace trying the step.
- If you could not try a step, tell the maintainer which one. Do not guess, and do not write the doubt into the page.
- If the application behaves differently from what its manual says, tell the maintainer. Describe what the screen does.

## Screenshots

- Use sample data only. **This repository is public**: no real customers, people, phone numbers, passwords, internal
  addresses or keys, in pictures or text.
- Show only the part of the screen the step is about, large enough to read.
- Mark where to click with a red box, and number the boxes in order when there are several (see `pharmacy/img/`).
- Save as PNG in the guide's own `img/` folder with a descriptive lowercase name, such as `row-open.png`.
- Use this form. The `alt` text says what the picture shows:

```html
<figure><img src="img/row-open.png" alt="A row opened to show two orders" loading="lazy"><figcaption>Optional caption.</figcaption></figure>
```

## Building blocks

Use what `assets/css/style.css` already has, and do not add styles to a page.

| Need | Use |
|---|---|
| Numbered steps | `<ol class="steps">` |
| Helpful note | `<div class="callout tip"><span class="title">Title</span> …</div>` |
| Warning | `<div class="callout warn">…</div>` |
| Links to other pages | `<div class="cards">` with `<a class="card">` |
| Who does the step | `<span class="role">Cashier</span>` |

The sidebar, "On this page" and previous/next links are drawn by `assets/js/site.js`. Do not write them by hand.

## Adding a guide or a page

1. Copy a page from `open-orders/` and replace its `<title>` and everything inside `<main>` above `<div id="pager">`.
2. Give every `<h2>` a unique `id`.
3. Add the page to `NAV` in `assets/js/site.js`, in reading order.
4. For a new guide, also add a card to the home page `index.html`, and a row to the table and a line to the layout in `README.md`.
5. Use relative links only, and match upper and lower case exactly: GitHub Pages is strict about it.

## Before you say it is done

- [ ] Someone who has never heard of the feature could follow the walkthrough without help.
- [ ] Every special word is explained.
- [ ] Every step was tried in the application, or the maintainer was told which were not.
- [ ] Numbers in the text match the screenshots.
- [ ] Links and images work, and the page reads well on a phone and in dark mode.
- [ ] Nothing private is in the text or pictures.

Do not commit or push unless you are asked: whatever reaches `main` is published on the live site.

## State of the existing guides

Update this table when a guide changes.

| Guide | Follows these rules? |
|---|---|
| Open Orders by Item | Yes, the model for structure and wording. Its screenshots have no red boxes yet, and its steps were checked against the code and manual, not in the application |
| Pharmacy | Mostly. The walkthrough does not show how to set the selling price, and administrator topics are mixed into daily pages |
| Job Card | Yes. Its extra page is “Gate Pass (optional)”. The screenshots of the estimate were taken before the **Disc %** column was added, and the steps have not been tried in the app since the rewrite |
