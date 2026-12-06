# Mayur Kumar — Portfolio

A one-page portfolio for GitHub Pages. It has no build step or framework, and nothing to install.

- **Desktop:** the page matches the approved design exactly and scales to fit the window.
- **Phones (under 900 px wide):** the same artwork is stacked into one column, and the project index becomes a list.
- **Project pages:** every card and every Project Index row opens its own page, with a screenshot gallery, the brief (problem, solution and outcome), what was built, how it works, the tech stack and your role.
- **Interactive parts:**
  - The filter buttons (All, Calling, Dashboards, Web, Data) dim non-matching cards and rows on desktop and hide them on phones.
  - Cards and index rows open the project's page. On desktop they also brighten on hover.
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
  resume:   ""                           // link to a PDF résumé
};
```

Anything you fill in appears in the Contact panel, and empty values are hidden.

You can edit `index.html` directly on GitHub: open the file, click ✏️, make the change, then **Commit changes**. The site updates within a minute or two.

## Project pages: text, links and screenshots

Everything on the project pages is in **`projects.js`**, one block per project. Edit the text between the quotes.

- **`live` / `code`:** paste a URL to show an **Open live project** or **View code** button. Leave `""` to hide it.
- **Screenshots:**
  1. On GitHub, open the repository and click **Add file → Upload files**.
  2. Drag in your images, and change the folder path at the top to `assets/projects/<slug>/`, for example `assets/projects/callflow/`.
  3. In `projects.js`, list the file names in that project's `shots` line, in the order you want them shown:
     ```js
     shots: ["1.png", "2.png", "dashboard.jpg"]
     ```
  Until a project has screenshots, its page shows "Screenshot coming soon" tiles. Clicking a screenshot opens it full screen, and the arrow keys move between screenshots.

  Before uploading, blur or crop out names, phone numbers, emails, recording links and logos. The repository is public.

Project slugs: `callflow`, `district-outreach-crm`, `calling-queue`, `attendance`, `view-reader`, `election-atlas`, `national-map`, `hackathon`, `worklog`, `dashboard-of-dashboards`, `calling-data-pipeline`, `messaging-dashboards`.

## Edit the wording on the home page

All the text on the page is real HTML text in `index.html`. Search for a phrase (for example `Zero running cost`) and change it.

Each line of text sits at a fixed spot on the design. Keep replacement text about the same length as the original so it stays inside its card or column.

## What's fixed in the artwork

The background (`assets/portfolio-bg.webp`) holds the artwork from the approved design: the sunset, the sidebar mountain, the glass cards, the device screens and the icons. The six card pictures belong to Call Flow, District Outreach CRM, the Calling Queue, the Attendance System, View Reader and Election Atlas of India.

If you put a different project in one of those six slots, it needs a new picture made for that slot. Text changes don't.

## Files

```
index.html                  the site: home page, project pages, styles and behaviour
projects.js                 project page content (text, links, screenshot lists)
assets/portfolio-bg@2x.webp background artwork (sharp version for large screens)
assets/portfolio-bg.webp    background artwork (standard)
assets/card-1..6.webp       card artwork cut out for the phone layout
assets/art-1..6.webp        illustrations for the project page headers
assets/sidebar-*.webp       sidebar artwork for the project pages
assets/projects/<slug>/     your screenshots (create these folders when you add images)
assets/og.jpg               preview image used when the link is shared
assets/fonts/*.woff         Inter fonts (SIL Open Font License, see OFL.txt)
```
