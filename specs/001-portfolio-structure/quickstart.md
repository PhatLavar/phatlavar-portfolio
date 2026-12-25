# Quickstart: Checking the Finished Site

Run these after the build stage. Addresses, commands and messages are defined in
[contracts/site.md](./contracts/site.md).

## Before you start

Install Node.js 24, then run `npm install` once in the project folder.

## Checks

| # | Do this | Expect | Covers |
|---|---|---|---|
| 1 | Run `npm run dev` | Mock entries appear, each labelled as a draft | FR-018 |
| 2 | Copy the journey template, add two photos, fill it in | It appears on Journey and has its own page | FR-015, FR-017, SC-003 |
| 3 | Run `npm run build`, then search `dist/` for a draft's title and image names | Nothing found | FR-018, SC-004 |
| 4 | Break an entry: remove `title`, misspell an image, leave `[Mock]` in, or mark two projects `special` | The build stops and names the entry each time | FR-019, SC-005 |
| 5 | Publish a photo with location details, then inspect the version in `dist/` | No location or camera details | FR-020 |
| 6 | Build with no posts, then with one | Writing is absent, then in the menu and on Home | FR-003 |
| 7 | Build with and without `public/files/resume.pdf` | The Resume link appears only with the file | FR-004 |
| 8 | Use every page with the keyboard only, in day and night | Everything is reachable, with visible focus | FR-021 |
| 9 | Turn on reduced motion in the system settings | Cards are in place and nothing moves | Constitution IV |
| 10 | Run `npm test` | All pass at phone, tablet and desktop sizes | SC-006 |
| 11 | Measure Home, Projects, Journey and a project page with Lighthouse | "Good" loading and layout results. Response time is checked by hand | SC-006 |
| 12 | Build with 30 projects, 100 posts and 100 moments made for the test | It builds, and lists stay usable on a phone | SC-007 |
| 13 | Open every address in the contract, plus one that doesn't exist | Each page works, and the wrong one offers a way Home | FR-001, FR-006 |
| 14 | On every page, look at the menu and the footer | The menu shows where you are, and contact links are at the bottom | FR-002, FR-005 |
| 15 | Read Home from top to bottom, then remove every `featured` setting | Name, interests, intro, featured work and links to each section. Empty sections disappear | FR-007, FR-008 |
| 16 | Open Projects and two projects with different sections | Special project first, then newest to oldest, with full card details. Each story keeps its own structure and only real links show | FR-009, FR-010, FR-011 |
| 17 | Open Journey and use every filter, then "All" | Intro, facts and skills come first. Moments run newest to oldest with square photos, and filters match | FR-012, FR-013, FR-014 |
| 18 | Change a word in `data/text.yaml` and a link in `data/site.yaml` | Every page updates with no code change | FR-016, FR-023 |
| 19 | Compare page titles, descriptions and preview images in `dist/` | Every page has its own | FR-022 |

SC-001 and SC-002 need five people who haven't seen the site.
