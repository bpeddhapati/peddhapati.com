# peddhapati.com

Personal website of Bhaskar Peddhapati: **https://www.peddhapati.com**

Plain HTML, CSS and JavaScript, hosted on GitHub Pages. There is nothing to install or build.

## Pages

| File | Address | What it is |
|---|---|---|
| `index.html` | `/` | Landing page: portrait, name, menu and logo |
| `about-me.html` | `/about-me.html` | Personal and professional bio |
| `flickr-albums.html` | `/flickr-albums.html` | Photo albums; each tile opens an album on Flickr |
| `gallery.html` | `/gallery.html` | Favorite photos, with a photo viewer and links to Flickr |
| `theaters.html` | `/theaters.html` | "home theaters": photos of the previous and current home theaters, with a photo viewer. Not linked from any other page yet |
| `transformations.html` | `/transformations.html` | "transforming spaces": before-and-after sliders of four renovated rooms, with a larger view. Not linked from any other page yet |
| `404.html` | any missing address | "Page not found" page, shown automatically by GitHub Pages |

## Shared files

| File | What it does |
|---|---|
| `scripts/site.css` | Colors, fonts, page layout, photo tiles and small-screen rules. Used by every page except `404.html`, which has its own styles |
| `scripts/site.js` | Top bar, footer (the year updates itself) and Escape key to return home. Used by every page except `index.html` and `404.html` |

Styles used by only one page are in the `<style>` block at the top of that page.

## Images

| File or folder | Used for |
|---|---|
| `images/bp-portrait.webp` | Landing page portrait and browser tab icon |
| `images/bp-logo.png` | Photography logo on the landing page and 404 page |
| `images/share-image.jpg` | Preview image when a link is shared (LinkedIn, iMessage, WhatsApp); 1200 × 630 |
| `images/share-gallery.jpg` | Preview image when the Gallery link is shared; 1200 × 630 |
| `images/apple-touch-icon.png` | Icon when the site is saved to an iPhone home screen; 180 × 180 |
| `pictures/gallery/small/` | Gallery tiles, 800 px wide |
| `pictures/gallery/large/` | Gallery photo viewer, up to 3600 px wide. Same file names as in `small/` |
| `pictures/home-theater/` | Photos on the home theaters page |
| `pictures/before-after/small/` | Slider tiles on the transforming spaces page, 1400 px wide |
| `pictures/before-after/large/` | Larger view on the transforming spaces page, up to 3600 px wide |

Before-and-after files are named after the original photo, plus the width in pixels: `NewGarageAfter-DSC_6989-Edited-1400px.jpg`.

Album covers on the Photo Albums page load directly from Flickr and are not stored here.

## Common changes

**Edit the bio:** change the text in `about-me.html`.

**Change the menu:** edit the list inside `<nav class="side-nav">` in `index.html`.

**Change the top bar or footer:** edit `scripts/site.js`. Every inner page updates.

**Change the colors:** edit the values under `:root` at the top of `scripts/site.css`. The landing page's black background is set in `index.html`.

**Add a Flickr album:** in `flickr-albums.html`, copy one `<a class="tile" ...>` line and change:
- `href`: the album's address on Flickr
- `data-img`: the cover photo's address, ending in `_b.jpg`
- `--c`: the color shown while the cover loads
- the name inside `<span class="name">`

**Add a Gallery photo:**
1. Save two copies with the same file name: 800 px wide in `pictures/gallery/small/`, and up to 3600 px wide in `pictures/gallery/large/`.
2. Add an entry to the `PHOTOS` list in `gallery.html`. `flickr` is the number in the photo's Flickr address:

   ```js
   { file: "my-photo.jpg", flickr: "12345678901", title: "My title",
     desc: "My description." },
   ```

**Add a home theater photo:**
1. Put the photo in `pictures/home-theater/`.
2. Add an entry to the `PHOTOS` list in `theaters.html`. Neighboring photos with the same `group` share a heading:

   ```js
   { file: "my-photo.jpg", caption: "My title", group: "Our Previous Home Theater",
     desc: "My description." },
   ```

**Add a before-and-after:**
1. Crop both photos to 16:9. Save each one 1400 px wide in `pictures/before-after/small/`, and up to 3600 px wide in `pictures/before-after/large/`.
2. Add an entry to the `SPACES` list in `transformations.html`:

   ```js
   { before: { small: "RoomBefore-1400px.jpg", large: "RoomBefore-3600px.jpg" },
     after:  { small: "RoomAfter-1400px.jpg", large: "RoomAfter-3600px.jpg" },
     caption: "My title",
     desc: "My description." },
   ```

For all three pages:
- Photos appear in the order listed.
- Don't use spaces in file names.
- Remove location and camera details from photos before uploading them.
- Right-clicking and dragging photos is turned off. This discourages casual saving, but can't fully prevent it.

**Change the link preview:** edit the `og:` and `twitter:` lines near the top of the page. LinkedIn keeps old previews for a while; refresh them at https://www.linkedin.com/post-inspector/.

## Publishing

Upload changed files to the `bpeddhapati/peddhapati.com` repository. The site usually updates within a few minutes.

- Keep each file in the same place as here; the pages depend on these names and folders.
- Only the `.html` files and this README sit at the root. Everything else is in `images/`, `pictures/` or `scripts/`.
- Upload the `images/` and `scripts/` folders along with the pages. Without them the pages won't display properly.
- File names are case-sensitive on the live site: `Photo.jpg` and `photo.jpg` are different files.
- Don't delete the `CNAME` file in the repository. It connects the site to www.peddhapati.com.
- Don't upload original photos, backups or `.DS_Store` files. The repository is public, and deleted files stay in its history.

## Visitor statistics

The site uses [Umami Cloud](https://cloud.umami.is) to count visits: which pages, when, where visitors came from, and their approximate location and device. Visitors are anonymous, and Umami doesn't use cookies. Sign in to Umami to see the numbers.

Every `.html` page has this line just before `</head>`:

```html
<script defer src="https://cloud.umami.is/script.js" data-website-id="af84176d-d68f-4768-b963-0a12d8840623"></script>
```

- **Adding a page:** copy the same line into it, or its visits won't be counted.
- The website ID is meant to be public. Never put an Umami password or API key in these files.
- Ad blockers stop some visits from being counted.
- Opening a page straight from your computer can also count as a visit.

## Domain

The domain is registered at GoDaddy, and its DNS points to GitHub Pages:

| Type | Name | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `bpeddhapati.github.io` |

- In GitHub, under Settings → Pages, the custom domain is `www.peddhapati.com` and Enforce HTTPS is on. GitHub renews the certificate.
- Other subdomains are forwarded separately in GoDaddy. Leave their records alone when changing the ones above.
- Don't turn on GoDaddy forwarding for the main domain; it would replace these records.

## Older links

`/#about` and `/#albums` were used before the site was split into pages. `index.html` sends them to `about-me.html` and `flickr-albums.html`.
