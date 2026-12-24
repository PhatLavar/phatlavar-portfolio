# Feature Specification: Portfolio Structure and Content

**Feature Branch**: not created (the owner manages Git)

**Created**: 2026-12-25

**Status**: Draft

**Input**: User description: "Portfolio site structure and content: Home, Projects (capstone pinned
first as the special project), Journey (one timeline mixing career, certificates, IELTS, graduation
and Pokémon TCG photo stories, replacing About), Writing (hidden from the menu until the first
published post) and Resume (opens the PDF). The owner can add entries without touching code. Drafts
never appear on the live site. English first, with a possible language switch later."

## Pages at a Glance

| Page | Its job | What it shows, in order |
|---|---|---|
| Home | Make visitors want to know more | Who the owner is, featured projects, featured moments, latest writing (once there is some), contact links |
| Projects | Show what the owner builds | The special project, then the rest from newest to oldest |
| Project page | Tell one project's story | Key facts, main image, links, then the story in its own structure |
| Journey | Show the whole person | Short intro, key facts and skills, then one timeline of photo moments with filters |
| Writing | Show how the owner thinks | Posts from newest to oldest |
| Writing page | Be comfortable to read | The post, its topics and its date |
| Resume | Give the formal version | Opens the PDF |

**Main menu**: Projects · Journey · Writing (after the first published post) · Resume. The owner's
name links to Home.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Recruiter gets the picture quickly (Priority: P1)

A recruiter opens the site from a CV or LinkedIn. They quickly learn who the owner is, see the
strongest work, open a project and find the resume and contact links.

**Why this priority**: The owner's main goal is for recruiters to see what they have learned and
want to know more.

**Independent Test**: With one published project and a resume file, give the Home address to someone
new. Ask them who the owner is, what their best project is, and how to get the resume.

**Acceptance Scenarios**:

1. **Given** a visitor opens Home, **When** the page appears, **Then** the owner's name, areas of
   interest and a way to explore the work are visible without scrolling, on phone and desktop.
2. **Given** a visitor is on any page, **When** they look for the resume, **Then** they can open it
   from the main menu.
3. **Given** a visitor is on any page, **When** they reach the bottom, **Then** they find the
   owner's contact links.
4. **Given** published projects are marked as featured, **When** a visitor views Home, **Then** those
   projects appear there and each links to its own page.

---

### User Story 2 - Owner adds content without touching code (Priority: P1)

The owner copies a template folder, adds text and images, and publishes. The entry appears in the
right places by itself.

**Why this priority**: The site is meant to grow for years, and one person maintains it.

**Independent Test**: Following only the content guide, the owner adds a Journey moment with two
photos and sees it on the site, with no other file changed.

**Acceptance Scenarios**:

1. **Given** a complete new entry that is not a draft, **When** the site is published, **Then** it
   appears in its section, in the right position, with its images.
2. **Given** an entry marked as a draft, **When** the site is published, **Then** its text, images
   and address are absent from the live site.
3. **Given** an entry marked as a draft, **When** the owner previews the site on their own computer,
   **Then** it is visible and clearly labelled as a draft.
4. **Given** an entry with a missing required setting or a broken image link, **When** the owner
   tries to publish, **Then** publishing stops, the live site stays unchanged, and a message names
   the entry and the problem.

---

### User Story 3 - Visitor explores a project in depth (Priority: P2)

An engineer, researcher or curious visitor browses the projects and reads one in detail, starting
with the special project.

**Why this priority**: Real work is the strongest evidence of ability.

**Independent Test**: With two published projects that use different sections, open both and confirm
that each reads naturally in its own structure.

**Acceptance Scenarios**:

1. **Given** several published projects, **When** a visitor opens Projects, **Then** the special
   project is first and visibly more prominent, and the others follow from newest to oldest.
2. **Given** a visitor opens a project, **When** the page appears, **Then** they see its summary,
   the owner's role, dates, tags and main image before the detailed story.
3. **Given** a project has code, demo or report links, **When** a visitor views it, **Then** only the
   links that exist are shown.
4. **Given** two projects with different sections, **When** a visitor reads them, **Then** neither
   shows empty or forced sections.

---

### User Story 4 - Visitor gets to know the person (Priority: P2)

A visitor opens Journey and scrolls through one timeline where career, certificates, milestones and
Pokémon cards sit together as square photos with short stories.

**Why this priority**: The site is the owner's way to express themself, and this is what makes it
memorable.

**Independent Test**: With one published moment in each category, scroll the timeline, use every
filter and open a moment that has several photos.

**Acceptance Scenarios**:

1. **Given** moments from different categories, **When** a visitor opens Journey, **Then** they
   appear in one timeline from newest to oldest, each with its category shown.
2. **Given** a visitor arrives on Journey, **When** the page appears, **Then** a short intro and key
   facts come before the timeline.
3. **Given** the timeline, **When** a visitor picks a category, **Then** only matching moments are
   shown, and one action brings everything back.
4. **Given** a moment has several photos, **When** a visitor opens it, **Then** they can see every
   photo and read the full story.
5. **Given** a visitor copies the link to one moment, **When** someone opens it, **Then** they arrive
   at that moment.

---

### User Story 5 - Reader finds the owner's writing (Priority: P3)

Once the owner publishes a first post, visitors can find the Writing section and read comfortably.

**Why this priority**: There are no posts yet, but the first one should need no extra setup.

**Independent Test**: Publish the site with no posts and confirm there is no sign of Writing. Publish
one post and confirm Writing appears in the menu and on Home.

**Acceptance Scenarios**:

1. **Given** no published posts, **When** a visitor uses the site, **Then** nothing links to Writing.
2. **Given** a first post is published, **When** a visitor opens the site, **Then** Writing is in the
   main menu and the post is on Home, with no other change by the owner.
3. **Given** a visitor reads a post on a phone, **When** they scroll, **Then** the text fits the
   screen without sideways scrolling.

### Edge Cases

- **Nothing featured**: Home leaves that section out instead of showing an empty one.
- **Unused category**: a Journey filter with no published moments is not shown.
- **Two special projects**: publishing stops and names both.
- **Same date**: entries sort by title, so the order never changes by itself.
- **Placeholder text left in**: publishing stops if anything due to go live still contains `[Mock]`,
  including the site details.
- **No resume file yet**: the Resume link is left out instead of leading to an error.
- **Unknown address**: visitors see a friendly page with a way back to Home.
- **Long titles, or many tags or photos**: the layout still works on a small phone.
- **Photo that isn't square**: it is shown in a square frame without being stretched.

## Requirements *(mandatory)*

### Functional Requirements

**Navigation and pages**

- **FR-001**: The site MUST provide Home, Projects, Journey and Writing sections, and a page for each
  published project and post.
- **FR-002**: The main menu MUST show Projects, Journey and Resume on every page, and MUST show where
  the visitor currently is.
- **FR-003**: Writing MUST stay out of the menu and Home until at least one post is published, and
  MUST then appear automatically.
- **FR-004**: Resume MUST open the owner's PDF at an address that stays the same when the file is
  replaced. The link MUST be left out while no file exists.
- **FR-005**: Every page MUST show the owner's contact links.
- **FR-006**: Unknown addresses MUST lead to a helpful page with a link to Home.

**Home**

- **FR-007**: Home MUST introduce the owner by name, areas of interest and a short intro, without
  tying them to one job title.
- **FR-008**: Home MUST show featured projects and moments, plus the latest writing once it exists,
  and MUST link to each full section.

**Projects**

- **FR-009**: Projects MUST show the special project first and more prominently, then the others from
  newest to oldest, all in one list.
- **FR-010**: Each project in the list MUST show its title, description, year, category, tags and
  main image.
- **FR-011**: Each project page MUST show its key facts and available links, then its story in
  whatever structure the owner wrote.

**Journey**

- **FR-012**: Journey MUST begin with a short intro, key facts and grouped skills, without skill
  percentages.
- **FR-013**: Journey MUST show all published moments in one timeline, from newest to oldest, with
  square photos.
- **FR-014**: Visitors MUST be able to filter moments by category and return to all of them.
- **FR-015**: Visitors MUST be able to open a moment to see all its photos and its full story, and
  share a direct link to it.

**Content**

- **FR-016**: All entries MUST come from the content folders and settings described in
  `content/README.md`. Shared details MUST come from the files in `data/`.
- **FR-017**: Adding, editing or removing an entry MUST update every list, page and filter that uses
  it, with no other file changed.
- **FR-018**: Drafts and templates, including their images, MUST NOT be present anywhere on the live
  site. Drafts MUST be visible and labelled in the owner's local preview.
- **FR-019**: Publishing MUST stop with a clear message naming the entry and the problem when a
  required setting is missing or invalid, an image is missing or has no description, more than one
  project is special, or placeholder text would go live.
- **FR-020**: Location and device details stored inside photos MUST be removed from the images shown
  on the live site.

**Quality**

- **FR-021**: Every page MUST work on phone, tablet and desktop, in light and dark modes, and with a
  keyboard alone.
- **FR-022**: Every page MUST have its own title, description and link preview.
- **FR-023**: The site MUST be in English. Interface wording MUST be kept separate from page layout,
  so another language can be added later without redesigning pages.

### Key Entities

- **Project**: something the owner built. It has a title, description, dates, category, role, tags,
  main image, optional links and a free-form story. At most one is special.
- **Moment**: one point on the Journey timeline. It has a title, description, dates, category
  (career, learning, milestone or collecting), one or more square photos, an optional place and a
  story.
- **Post**: a piece of writing. It has a title, description, date, type, topics, an optional main
  image and text.
- **Site details**: the owner's name, nickname, tagline, intro, contact links and grouped skills.
- **Resume**: one PDF file that the owner replaces when it changes.

The exact settings are defined in `content/README.md`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: At least 4 out of 5 first-time visitors can say who the owner is and name their main
  project within 30 seconds of opening Home.
- **SC-002**: At least 4 out of 5 first-time visitors can find the resume within 10 seconds.
- **SC-003**: With text and images ready, the owner can add a Journey moment in under 10 minutes,
  using only the content guide and editing no other file.
- **SC-004**: No draft or placeholder text or images can be found on the live site.
- **SC-005**: Every mistake listed in FR-019 stops publishing, and the message names the right entry.
- **SC-006**: Every page meets WCAG 2.2 level AA, and Home, Projects, Journey and a project page meet
  the "good" Core Web Vitals thresholds, as the constitution requires.
- **SC-007**: The site stays usable, with no redesign, when it holds 30 projects, 100 posts and 100
  moments.

## Approved Exception

The constitution says Writing must stay easy to reach from Home and the main menu. The owner approved
one exception on 2026-12-25: Writing stays hidden until the first post is published, because an empty
section looks unfinished. The exception ends by itself with that first post.

## Out of Scope

- Visual style, colours, animation and signature moments, which belong to the visual design checkpoint
- The choice of technology and hosting, which belongs to the technical plan
- A second language and the language switch
- The capstone's interactive audio demo
- Search, comments, a contact form, testimonials, adverts and visitor accounts

## Assumptions

- The owner will replace the mock entries with real content before launch. Launch needs at least one
  published project, one published moment and a real intro.
- GitHub and LinkedIn are enough for contact at first. An email address is added only if the owner
  chooses to make one public.
- Key facts on Journey are studies, internship and current focus. The owner will confirm the wording.
- The owner has permission to show every photo, and to name teammates and supervisors.
- The repository is public, so drafts are hidden from the website but not from people who browse the
  repository.
