# Erod

Personal site for Erod: projects, gaming, gear, a homelab, a now page, and markdown notes. It is a static site, published to GitHub Pages and meant to be served at [https://erod.dev](https://erod.dev).

## Run it locally

You need Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Open the URL Astro prints. The dev server uses port **43123**.

```bash
npm run build
npm run preview
```

The built files are in `dist/`.

## Edit the content

Visible copy for the home page lives in [`src/data/site.ts`](src/data/site.ts).

- Projects, gaming, gear, the homelab stack, and contact links are in that file.
- The YouTube card uses `gaming.youtube.href`. Leave it blank until the channel URL is ready, then paste the full URL there.
- Keep the homelab section free of IP addresses, hostnames, and other private network details.
- Do not name an employer, and do not add an email address or a phone number.
- Do not link to a Plex hub.

## Photo

The hero shows an E until a photo is added. Put the picture at [`public/me.jpg`](public/me.jpg) and rebuild. That one file replaces the initial. Use a jpg, and keep the name `me.jpg`.

## Now

[`src/pages/now.md`](src/pages/now.md) is the `/now` page. Edit the list there. `updated` in the top of the file is the "Last updated" line.

## Notes

Notes are markdown files in [`src/content/notes`](src/content/notes).

Each file starts with:

```yaml
title: A title
description: One sentence for the index and the link preview.
pubDate: 2026-12-01
```

`replace-this-note.md` is a sample. Edit it or delete it and add your own file. The home page lists the latest notes, and the full list is at `/notes`.

## Deploy

A push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes `dist`. This is a user site, so it is served at the domain root.

`public/CNAME` contains `erod.dev` and is copied into the build. GitHub Pages still needs the custom domain saved under Settings, Pages, because a site published by Actions does not take its domain from that file alone. Save `erod.dev` there before pointing DNS at the site.

The site is dark. There is no theme switch.
