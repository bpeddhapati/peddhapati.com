# peddhapati.com

Personal website of Bhaskar Peddhapati: **https://www.peddhapati.com**

Plain HTML, CSS and JavaScript, hosted on GitHub Pages. There is nothing to install or build.

## Pages

| File | Address | What it is |
|---|---|---|
| `index.html` | `/` | Landing page: portrait, name, menu and logo |
| `about-me.html` | `/about-me.html` | Personal and professional bio |
| `flickr-albums.html` | `/flickr-albums.html` | Photo albums; each tile opens an album on Flickr |
| `projects.html` | `/projects.html` | "building things": home theater and renovation photos, with a photo viewer. Not linked from any other page yet |
| `404.html` | any missing address | "Page not found" page, shown automatically by GitHub Pages |

## Shared files

| File | What it does |
|---|---|
| `scripts/site.css` | Colors, fonts, page layout, photo tiles and small-screen rules. Used by every page except `404.html`, which has its own styles |
| `scripts/site.js` | Top bar, footer (the year updates itself) and Escape key to return home. Used by About Me, Photo Albums and Projects |

Styles used by only one page are in the `<style>` block at the top of that page.

## Images

| File or folder | Used for |
|---|---|
| `images/bp-portrait.webp` | Landing page portrait and browser tab icon |
| `images/bp-logo.png` | Photography logo on the landing page and 404 page |
| `images/share-image.jpg` | Preview image when a link is shared (LinkedIn, iMessage, WhatsApp); 1200 × 630 |
| `images/apple-touch-icon.png` | Icon when the site is saved to an iPhone home screen; 180 × 180 |
| `images/headshot.jpg` | Source photo for `images/apple-touch-icon.png`; not used by any page |
| `pictures/home-theater/` | Photos shown on the Projects page |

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

**Add a project photo:**
1. Put the photo in `pictures/home-theater/`. Don't use spaces in the file name.
2. Add a line to the `PHOTOS` list in `projects.html`:

   ```js
   { file: "my-photo.jpg", caption: "My caption", group: "Transforming Spaces" },
   ```

Photos appear in the order listed. Neighboring photos with the same `group` share a heading. A photo whose file is missing is left out of the page.

**Change the link preview:** edit the `og:` and `twitter:` lines near the top of the page. LinkedIn keeps old previews for a while; refresh them at https://www.linkedin.com/post-inspector/.

## Publishing

Upload changed files to the `bpeddhapati/peddhapati.com` repository. The site usually updates within a few minutes.

- Keep each file in the same place as here; the pages depend on these names and folders.
- Only the `.html` files and this README sit at the root. Everything else is in `images/`, `pictures/` or `scripts/`.
- Upload the `images/` and `scripts/` folders along with the pages. Without them the pages won't display properly.
- File names are case-sensitive on the live site: `Photo.jpg` and `photo.jpg` are different files.
- Don't delete the `CNAME` file in the repository. It connects the site to www.peddhapati.com.
- `backups/` and `.DS_Store` files don't need to be uploaded.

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
