# Data Model

The owner-facing description of every setting is [content/README.md](../../content/README.md). This
file adds the rules the site applies. If they disagree, the guide wins and this file is corrected.

## Rules for all entries

| Rule | Behaviour |
|---|---|
| Address | The folder name. Lowercase letters, numbers and hyphens only |
| Dates | `"YYYY-MM-DD"`, a real date. `endDate` can't be before `date` |
| Order | Newest `date` first, then by title |
| Unknown setting | Stops the build, which catches spelling mistakes |
| `_templates/` | Never read by the site |

**Draft states**: `draft: true` appears only in the local preview, with a "Draft" label.
`draft: false` appears everywhere. Changing it back removes the entry at the next publish.

## Project

Settings: `title`, `description`, `date`, `category`, `role`, `tags`, `cover`, `draft`, and optional
`endDate`, `special`, `featured`, `links`.

- At most one published project is `special`. It comes first on Projects and Home.
- Home shows the special project, then the two newest featured ones.
- Without `endDate`, the page says "to now".
- "Next project" follows the Projects order and returns to the start after the last one.

## Moment

Settings: `title`, `description`, `date`, `category`, `photos`, `draft`, and optional `place`,
`endDate`, `featured`.

- `photos` has at least one item. The first is used on cards.
- Moments are grouped by the year of `date`.
- Home shows the five newest featured moments. With fewer, the hand has fewer cards. With none, it is
  left out.
- A card's back shows `place`, or the category when there is no `place`.
- "Newer" and "Older" are left out at each end of the timeline.

## Post

Settings: `title`, `description`, `date`, `type`, `topics`, `draft`, and optional `cover`.

- The Writing menu link and the Home section appear once one post is published.
- Home shows the three newest posts.

## Shared data

| File | Contents |
|---|---|
| `data/site.yaml` | Name, nickname, tagline, intro, links |
| `data/text.yaml` | Interface words. The build adds readable category and type names |
| `data/skills.yaml` | Groups of skills, shown at the top of Journey |

A missing value stops the build and names the file and the setting.
