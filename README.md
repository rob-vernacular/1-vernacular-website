# vernacular.cc

Culture is the barrier nobody briefs for.

Static site, no build step: the homepage plus four inner pages. Sea Level brand: carbon, chalk, tide #14C2B0, deep #0A3440. Archivo Expanded 800, IBM Plex Sans Arabic, IBM Plex Mono. The waterline sits at 25.20% from the base of every format.

- `index.html` homepage, `css/site.css`, `js/site.js`
- `fractional-cmo/`, `corridor/`, `culture/`, `studio/` inner pages, `404.html`, styled by `css/pages.css`, no script needed
- `assets/data/cities.json` real elevation for the three city maps (AWS Terrain Tiles), loaded when that section comes near
- `assets/img/v01-v12` graded Unsplash frames, credited on the page
- Sister studio: https://studio2355.com

## Search and AI

- Copy lives in the HTML. Scripts only animate it, because most AI crawlers do not run scripts.
- A new page needs its own title, description, canonical, JSON-LD and a line in `sitemap.xml`. Addresses end in a slash, because GitHub Pages redirects to that form.
- `culture/` carries dated facts (Ramadan, Eid, permit rules). Update it every autumn.
- Bump `?v=` on the CSS and JS links in every page when those files change.
