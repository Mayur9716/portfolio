# Mayur Kumar — Portfolio

A one-page portfolio for GitHub Pages. It has no build step or framework, and nothing to install.

- **Desktop:** the page matches the approved design exactly and scales to fit the window.
- **Phones (under 900 px wide):** the same artwork is stacked into one column, and the project index becomes a list.
- **Interactive parts:**
  - The filter buttons (All, Calling, Dashboards, Web, Data) dim non-matching cards and rows on desktop and hide them on phones.
  - Cards and index rows open their project link when you set one. On desktop they also brighten on hover.
  - The sidebar navigation scrolls to Selected Work and Project Index, and opens the **Capabilities** and **Contact** panels.
  - The headline numbers count up when the page loads, and the text fades in.

---

## Publish it

1. On GitHub, create a new **public** repository named `portfolio`.
   Don't use `mayur9716.github.io`, because that repository already hosts the attendance page.
2. Open the new repository and click **uploading an existing file**. Drag in **everything inside this folder**: `index.html`, `README.md`, `.nojekyll` and the `assets` folder. Then click **Commit changes**.
3. Go to **Settings → Pages → Build and deployment**. Choose **Deploy from a branch**, set it to **main** and **/ (root)**, and click **Save**.
4. After a minute or two the site is live at **https://mayur9716.github.io/portfolio/**

> `.nojekyll` is a hidden file and may not show in your file browser. The site works without it.

---

## Edit your details and links

Open `index.html` and find the block marked **EDIT HERE**, near the bottom:

```js
const CONFIG = {
  email:    "",                          // your email; leave "" to hide it
  github:   "https://github.com/mayur9716",
  linkedin: "",
  resume:   "",                          // link to a PDF résumé
  links: {
    "callflow": "", "calling-queue": "", "attendance": "", "election-atlas": "",
    "worklog": "", "hackathon": "", "petition": "", "assessment": "", "police-directory": ""
  }
};
```

- **Contact:** anything you fill in appears in the Contact panel, and empty values are hidden.
- **Project links:** paste a URL (live site, GitHub repo or case study) next to a project. That card or row becomes clickable. Projects without a link stay unclickable, so visitors never reach a dead end.

You can edit `index.html` directly on GitHub: open the file, click ✏️, make the change, then **Commit changes**. The site updates within a minute or two.

## Edit the wording

All the text on the page is real HTML text in `index.html`. Search for a phrase (for example `Zero running cost`) and change it.

Each line of text sits at a fixed spot on the design. Keep replacement text about the same length as the original so it stays inside its card or column.

## What's fixed in the artwork

The background (`assets/portfolio-bg.webp`) holds the artwork from the approved design: the sunset, the sidebar mountain, the glass cards, the device screens and the icons. The four card pictures belong to CallFlow, the Calling Queue, the Attendance System and Election Atlas India.

If you put a different project in one of those four slots, it needs a new picture made for that slot. Text changes don't.

## Files

```
index.html                  the page (layout, styles, behaviour, content)
assets/portfolio-bg.webp    background artwork (desktop)
assets/card-1..4.webp       card artwork cut out for the phone layout
assets/og.jpg               preview image used when the link is shared
assets/fonts/*.woff         Inter fonts (SIL Open Font License, see OFL.txt)
```
