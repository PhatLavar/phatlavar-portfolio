# Research: Portfolio Site

**Date**: 2026-12-25 | **Plan**: [plan.md](./plan.md)

Versions come from the npm registry on this date. "Tested" means a throwaway build outside this
repository, using a copy of the real `content/` and `data/` folders.

## 1. Site builder

**Decision**: Astro 7, with its MDX and sitemap add-ons.

| | Astro 7 | Next.js 16 | Eleventy 3 | Vite + React |
|---|---|---|---|---|
| Reads our folders and checks settings | Built in | We build it | Reads files, we add checks | We build it |
| Shrinks images during a static build | Built in | Not with its default tool | Add-on | We build it |
| JavaScript sent for one button | 92 bytes, written into the page | About 137 KB compressed | Only what we write | React plus our code |
| Static files on any host | Yes | Yes, with some features off | Yes | Yes, but pages need extra work to be pre-built |
| React available for a later demo | Yes, for that part only | Yes | Possible, by hand | Yes |

The first two JavaScript figures were tested. The rest of the table comes from documentation and
general knowledge of each tool.

**Rationale**: The site is mostly text and images, which is what Astro is built for. It covers the
content rules with the least custom code, and it keeps pages light, as the owner asked.

**Trade-off**: The owner already knows React, and Astro's `.astro` files are new to them. They look
like HTML with a TypeScript block on top, and adding content never touches them. If learning more
Next.js were the main goal, Next.js would be the better choice.

**Alternatives considered**: Next.js suits apps with logins and live data, which this site doesn't
have. Eleventy is light, but needs more custom code for checks and images. Vite with React means
building routing, content and page pre-building ourselves.

## 2. What the test showed

| Question | Result |
|---|---|
| Can content stay in `content/` and `data/` at the top of the repository? | Yes |
| Do draft text or draft images reach the built site? | No trace found, including an image used inside a draft's text |
| Is camera and location data removed from photos? | Yes. A photo with GPS and camera details came out without them |
| Does a wrong setting stop the build and name the entry? | Yes, it named the project and the bad `category` |
| Does a missing cover image stop the build and name the entry? | It stops, but names only the image |
| Does an empty Writing section work? | Yes, and the menu link stayed hidden |
| Does the site work in a sub-folder address, as GitHub Pages needs? | Image and page addresses were correct |

Not tested: the full design, the Journey filters, a real deployment, and a build with 100 entries.

## 3. Content checks

**Decision**: Astro checks the settings. A small script, run before every build, checks what Astro
doesn't: image files and descriptions, `[Mock]` text, and more than one `special` project.

**Rationale**: FR-019 requires every message to name the entry, and the test showed one that doesn't.

**Alternatives considered**: Relying on Astro alone fails FR-019. A CMS breaks principle V.

## 4. Styling and motion

**Decision**: Plain CSS with colour and spacing variables, plus three small scripts: day and night,
card flip, and Journey filters. No Tailwind, React or animation library.

**Rationale**: The approved design already works this way. Movement uses only `transform` and
`opacity`, which browsers draw cheaply.

**Alternatives considered**: Tailwind is familiar to the owner, but adds a tool and would mean
rewriting the design. An animation library adds weight for effects CSS already does.

## 5. Fonts

**Decision**: Bricolage Grotesque and Be Vietnam Pro, served from the site through Fontsource.

**Rationale**: Visitors' browsers make no request to Google, and both fonts use the open OFL licence.

## 6. Hosting

**Decision**: GitHub Pages, published by GitHub Actions on each push to `main`.

**Rationale**: The code is already on GitHub, and there is no extra account to manage. GitHub lists a
1 GB site limit and a soft limit of 100 GB of traffic a month, which is plenty for this site.

**Alternatives considered**: Vercel, Netlify and Cloudflare Pages can serve the same files. Moving
means changing the site address setting and the publishing workflow.

## 7. Versions to pin

- **Node.js 24**. Astro 7 needs 22.23.4 or newer, and the owner's computer has 22.18.0.
- **TypeScript 6**. Astro's checking tool doesn't accept TypeScript 7 yet.

## Sources

- [Astro content collections](https://docs.astro.build/en/guides/content-collections/)
- [Astro on GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
- [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports)
- [Next.js: export with image optimization](https://nextjs.org/docs/messages/export-image-api)
- [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
