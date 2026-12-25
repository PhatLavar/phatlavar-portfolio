# Contract: Addresses, Commands and Messages

These are promises to visitors and to the owner. Changing one needs a reason.

## Addresses

| Address | Page |
|---|---|
| `/` | Home |
| `/projects/` | Projects |
| `/projects/<folder-name>/` | One project |
| `/journey/` | Journey |
| `/journey/<folder-name>/` | One moment |
| `/writing/` | Writing, only once a post is published |
| `/writing/<folder-name>/` | One post |
| `/files/resume.pdf` | Resume, only when the file exists |
| Anything else | Page not found |

On GitHub Pages, the repository name comes before these unless a custom domain is used.

## Every page has

A unique title, a description, a link-preview image, and a menu showing the current section. The
preview image is the entry's cover or first photo. Pages without one use a shared image.

## Commands

| Command | Result |
|---|---|
| `npm run dev` | Local preview, with drafts labelled |
| `npm run check` | Checks the content and the code |
| `npm run build` | Checks, then makes the site in `dist/` |
| `npm run preview` | Shows the built site exactly as visitors get it |
| `npm test` | Runs the browser and accessibility tests |

## Content messages

Each problem is one line with the file, the setting and the fix:

```text
content/journey/2026-03-pokemon-cards/index.mdx
  photos[1].src: can't find ./images/photo-2.webp
```

All problems are listed together. Any problem in a published entry or in `data/` stops the build.
In drafts, `[Mock]` text is allowed, but settings and image links must still work.
Image files over 500 KB give a warning only.
