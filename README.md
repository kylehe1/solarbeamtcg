# Solar Beam TCG

Website for Solar Beam TCG — a Southern California Pokemon card vending group selling sealed product, graded slabs, and singles at shows.

**Live site:** _add your URL here once deployed_

---

## Structure

```
index.html          shell page — empty <div id="app">, loads scripts/site.js
styles.css           all styling, theme colors/fonts as CSS variables on .site
scripts/
  site.js            orchestrator — imports every section, stitches them
                      together, injects the result into #app
  hero.js            "SOLAR BEAM TCG" banner section
  about.js           "About us" section — intro copy + team members
  cards.js           "Most valuable cards" grid
  stock.js           "Sealed in stock" grid — the part you edit most often
  shows.js           "Where to find us" — upcoming/past shows
  socials.js         "Find us online" row
  footer.js          footer bar
images/
  hero/              hero banner photo
  about/             team/event-table photo
  team/              individual team member headshots
  cards/             card scan photos
  stock/             product photos
```

Each section file exports one function that returns an HTML template
string. `site.js` calls them all, in page order, and injects the combined
markup into `#app`.

## Editing content

Everything editable lives in plain JS arrays/objects near the top of each
section file, no HTML needs to be touched for routine updates.

- **Stock** (`scripts/stock.js`): edit the `products` array. Fields:
  `ph` (placeholder label), `img` (optional photo path), `title`, `meta`,
  `price`, `status`, `low` (true = orange dot, false = green dot).
- **Cards** (`scripts/cards.js`): edit the `cards` array. Fields: `title`,
  `grade`, `meta`, `price`, `img` (optional card scan path).
- **About** (`scripts/about.js`): edit the two intro paragraphs directly,
  and the `team` array (`name`, `role`, `bio`, `img`). `ABOUT_IMG` at the
  top of the file sets the team/event-table photo.
- **Hero** (`scripts/hero.js`): edit the tagline/headline text directly.
  `HERO_IMG` at the top of the file sets the banner photo.
- **Shows** (`scripts/shows.js`): edit the `upcoming` and `past` arrays.
  Move a show from `upcoming` to `past` once it's over.
- **Socials** (`scripts/socials.js`): edit the `socials` array (`icon`,
  `platform`, `handle`).
- **Footer** (`scripts/footer.js`): static text, edit directly.

## Adding images

Every photo spot starts as a striped placeholder box and falls back to it
until you supply a real image.

1. Save the actual image file (not a hotlinked URL) with a simple,
   lowercase name, e.g. `booster-box.jpg`.
2. Drop it into the matching folder under `images/`:
   - `images/stock/` — product photos
   - `images/cards/` — card scans
   - `images/team/` — team member headshots
   - `images/about/` — team/event-table photo
   - `images/hero/` — hero banner photo
3. Point the relevant field at it:
   - Stock product → its `img` field in `scripts/stock.js`
   - Card → its `img` field in `scripts/cards.js`
   - Team member → their `img` field in `scripts/about.js`
   - About photo → `ABOUT_IMG` in `scripts/about.js`
   - Hero photo → `HERO_IMG` in `scripts/hero.js`
4. Save and refresh — the placeholder is replaced by the photo, cropped
   to fill the same box.

Leaving a field as `null` keeps the placeholder, so photos can be added
one at a time.
