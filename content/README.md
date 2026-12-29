# How to add content

Every entry is **one folder**. Its text and its images live together, so they stay connected.

```text
content/
├── _templates/                     copy from here, never published
├── projects/
│   └── chord-practice-system/      folder name = web address
│       ├── index.mdx               the text and its settings
│       └── images/
│           └── cover.webp
├── journey/
│   └── 2026-06-internship/         start with year-month to keep folders in order
│       ├── index.mdx
│       └── images/
└── writing/
    └── my-first-post/
        ├── index.mdx
        └── images/

data/
├── site.yaml                       name, intro, photo, links
├── text.yaml                       headings, buttons and short text on every page
└── skills.yaml                     technologies, in groups
```

| Folder | Where it appears |
|---|---|
| `content/projects/` | Projects list, and a page at `/projects/<folder-name>` |
| `content/journey/` | One card on the Journey timeline, and a page at `/journey/<folder-name>` |
| `content/writing/` | Writing list, and a page at `/writing/<folder-name>` |

The resume will be a single file at `public/files/resume.pdf`. Replace it to update it. Once it's there,
links to it appear in the menu, on your photo and under your name. It opens in a new tab, where it can be
downloaded.

Your photo on Home goes in `data/`, such as `data/photo.webp`. Then fill in `photo` in `data/site.yaml`.
Until then, a simple drawn figure shows instead.

## Add an entry in 4 steps

1. Copy the matching folder from `content/_templates/` into `projects`, `journey` or `writing`.
2. Rename it using lowercase letters, numbers and hyphens, such as `my-new-app`.
3. Put your images in its `images/` folder.
4. Fill in `index.mdx`. When it's ready to go public, change `draft: true` to `draft: false`.

## Change the words on a page

| To change | Edit |
|---|---|
| Your name, nickname, intro, photo or contact links | `data/site.yaml` |
| Headings, buttons, short page intros or quick facts | `data/text.yaml` |
| Your skills, and the ones to highlight (`best`) | `data/skills.yaml` |
| Names of categories and post types | `labels` in `data/text.yaml` |
| Anything about one project, moment or post | That entry's `index.mdx` |

## Choose the images on cards

Every card image is one you add. Only the small icons are drawn by code.

| Card | Image | Words |
|---|---|---|
| Latest project on Home | The newest project's `cover` | `title`, `category` and `date` |
| Latest writing on Home | The newest post's `cover`. Without one, its `description` shows | `title`, `type` and `date` |
| Latest moment on Home | First photo of the newest journey entry | `title`, `place` (or `category` if there is none) and `date` |
| Journey card | First photo of the entry | `title` and `category` |
| Project card | The project's `cover` | `title`, `description`, `category`, `date` and `tags` |

The three latest tiles on Home pick the newest entry by `date`, so they update by themselves.

## See your changes

You need [Node.js 24](https://nodejs.org/en/download). Run `npm install` once, then:

| Command | What it does |
|---|---|
| `npm run dev` | Opens a preview at `http://localhost:4321/phatlavar-portfolio/`. Drafts show with a yellow label |
| `npm run check` | Lists anything to fix before publishing, with the file name |

Stop the preview with `Ctrl + C`.

## Connect an image

Paths start with `./images/` because the images sit next to the text.

As the cover or a photo, in the settings at the top of the file:

```yaml
cover:
  src: ./images/cover.webp
  alt: Charizard card in a clear case on a desk
```

Anywhere inside the text:

```md
![Charizard card in a clear case on a desk](./images/card.webp)
```

`alt` describes the image for people who can't see it. Every image needs one.

To show a caption under an image in the text, add it in quotes:

```md
![Charizard card in a clear case on a desk](./images/card.webp "My first Charizard")
```

## Settings

Write dates as `"YYYY-MM-DD"`. If you don't know the day, use `01`.
Delete any optional setting you don't need.

### All entries

| Setting | Required | Meaning |
|---|---|---|
| `title` | yes | Name shown on the card and page |
| `description` | yes | One short sentence for cards and link previews |
| `date` | yes | Start date, or publish date for writing. Newest comes first |
| `draft` | yes | `true` keeps it off the live site |

### Projects

| Setting | Required | Meaning |
|---|---|---|
| `category` | yes | `software`, `ai-ml`, `research` or `game` |
| `role` | yes | What you did |
| `tags` | yes | A few technologies or topics |
| `cover` | yes | Main image, with `src` and `alt` |
| `endDate` | no | Leave out if it's ongoing |
| `special` | no | `true` puts it first with a larger card. Use it on one project only |
| `featured` | no | `true` also shows it on Home |
| `links` | no | Any of `github`, `demo` and `report` |

### Journey

| Setting | Required | Meaning |
|---|---|---|
| `category` | yes | `career`, `learning`, `milestone` or `collecting` |
| `photos` | yes | One or more square photos, each with `src` and `alt`. The first is the main one |
| `place` | no | Company, school or location |
| `endDate` | no | For something that lasted a while |

The text can be one line or a full story.

### Writing

| Setting | Required | Meaning |
|---|---|---|
| `type` | yes | `learning-note`, `article` or `tutorial` |
| `topics` | yes | A few subjects |
| `cover` | no | Main image, with `src` and `alt` |

## Image tips

- **Journey photos:** square (1:1), about 1600 × 1600 pixels.
- **Your photo:** square (1:1), at least 800 × 800 pixels.
- **Covers for projects and writing:** wide (16:9), about 1600 × 900 pixels.
- Use `.webp` or `.jpg`, ideally under 500 KB each.

## Before you push

- **`draft: true` is not private.** It only hides an entry from the website. While the GitHub repo
  is public, anyone can still see the files there.
- Phone photos can contain your location. Remove it first. In Windows: right-click the photo →
  Properties → Details → Remove Properties and Personal Information.
- Cover ID numbers, birth dates and addresses on certificates and score reports.

## Writing tips

- In the text, `<` and `{` are special in MDX. Write `\<` and `\{` to show them as normal characters.
- If a setting contains a colon followed by a space, put the whole value in quotes.
