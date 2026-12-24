# Personal Portfolio — Design & Development Brief

> Master prompt for designing and developing my long-term personal portfolio.

## Role

I want to design and eventually build a personal portfolio website that I can use and continuously expand for many years.

I do **not** want this to be just an online CV or a generic developer portfolio template. I want it to become my personal engineering space: a place that demonstrates both **what I build** and **how I think**.

I want you to work with me as a combination of:

- Product Designer
- UX Designer
- UI Designer
- Design System Designer
- Software Engineer / Frontend Architect

Do not immediately start coding the final website.

I want us to progressively work through:

**Information Architecture → UX → Wireframes → Visual Direction → Design System → High-Fidelity UI → Responsive Design → Technical Architecture → Implementation**

At each stage, explain important design decisions and trade-offs instead of making arbitrary choices.

---

## 1. Long-Term Goal

The portfolio should work for me now as a student / early-career developer, but it should not feel obsolete when I later gain:

- professional experience
- internships or jobs
- larger software projects
- AI/ML projects
- research projects
- technical writing
- publications or research notes
- open-source contributions
- testimonials
- other professional work

The architecture should allow the portfolio to evolve without requiring a redesign every year.

The website should feel like:

**Engineer’s notebook × research publication × modern product website**

rather than a flashy developer template.

---

## 2. Primary Audiences

Design the UX primarily for:

### Recruiters

They should quickly understand:

- who I am
- what I work on
- what technologies/domains I have experience with
- what my strongest projects are
- where to find my resume
- how to contact me

They should be able to understand the important parts of the portfolio within a short visit.

### Engineers / Technical Interviewers

They should be able to go deeper and understand:

- how I approach problems
- engineering decisions
- architecture
- implementation
- trade-offs
- experiments
- technical challenges
- results
- what I learned

### Researchers / Technical Readers

For research-oriented projects and writing, they should be able to understand:

- the problem being investigated
- relevant research
- approaches considered
- experiments
- results
- conclusions
- related technical notes

### General Visitors

They should still be able to browse the site without needing deep technical knowledge.

---

## 3. Core Information Architecture

Start with approximately this structure:

```text
/
├── Home
├── Projects
│   └── /projects/[slug]
├── Writing
│   └── /writing/[slug]
├── About
└── Resume
```

The main navigation should remain intentionally small.

Possible navigation:

```text
[ Name ]

Projects
Writing
About

[ Resume ↗ ]
```

Do not create unnecessary standalone pages for things like:

- Skills
- Education
- Experience
- Contact
- Testimonials

unless there is a strong UX reason.

These can initially live within Home/About or other appropriate contexts.

---

## 4. Homepage

The homepage should act as a concise overview rather than contain everything.

Possible information hierarchy:

```text
Hero
↓
Selected / Featured Work
↓
Currently / Current Focus
↓
Selected Writing
↓
Short About
↓
Footer / Contact
```

The hero should communicate who I am without locking me permanently into one job title.

For example, I prefer something flexible like:

```text
NAME

Software Engineering · AI/ML · Music Technology
```

rather than permanently branding myself as:

```text
AI Engineer
```

or:

```text
Full-Stack Developer
```

My interests and career direction may evolve.

Primary CTAs could include:

```text
Explore My Work
Resume ↗
```

Avoid cluttering the homepage with every project, technology, certificate, or personal detail.

---

## 5. Projects

Projects should be one of the most important parts of the website.

The Projects page should be automatically generated from project content.

Potential filtering:

```text
All
Software
AI / ML
Research
```

Do not overcomplicate filtering until enough projects exist to justify it.

Each project preview should communicate:

- project name
- short description
- year
- category
- selected technologies/topics
- optional visual
- link to case study

Projects should demonstrate actual abilities rather than simply displaying technology logos.

---

## 6. Project Case Studies

Important projects should have dedicated case-study pages.

A project case study may contain sections such as:

```text
Overview
Problem
Context
Research
Approach
System Design
Architecture
Implementation
Engineering Decisions
Experiments
Results
Challenges
Lessons Learned
Future Work
```

However:

**Do not force every project into exactly the same structure.**

Different projects require different storytelling.

For example:

### AI / Research project

```text
Problem
Research
Approaches Considered
Architecture
Dataset
Experiments
Results
Analysis
Limitations
Lessons
```

### Software Engineering project

```text
Problem
Product / Requirements
System Architecture
Implementation
Engineering Decisions
Database / API Design
Challenges
Performance
Results
Lessons
```

The system should provide reusable building blocks while allowing each project to compose its own narrative.

---

## 7. Current Important Project

One important project that the portfolio should eventually showcase is my capstone:

**Audio-based Music Analysis System**

The system combines:

- Automatic Chord Recognition (ACR)
- Music Structure Analysis (MSA)

The intended flow is roughly:

```text
Audio
  │
  ├── Automatic Chord Recognition
  │
  └── Music Structure Analysis
          │
          ↓
      Song Timeline
          │
          ↓
Section Selection
          │
          ↓
Audio Playback
+
Time-Synchronized Chord Display
```

My work on this project includes research activities such as:

- reading research papers
- comparing approaches
- reproducing architectures/experiments where possible
- investigating datasets
- understanding model design
- eventually integrating selected approaches into a complete system

Therefore, its project page should eventually be capable of supporting:

- architecture diagrams
- experiment tables
- research references
- figures
- audio playback
- chord timelines
- interactive demonstrations
- code snippets
- screenshots
- results

Do not design the entire portfolio specifically around this project, though. The portfolio must remain general enough for future projects.

---

## 8. Writing / Research Notes

I want a unified:

```text
/writing
```

section.

It may contain:

- research notes
- technical articles
- engineering write-ups
- tutorials
- learning notes
- experiment reports

Do not necessarily create separate top-level sections for all of these.

Instead, use metadata such as:

```yaml
type: research-note
topics:
  - Machine Learning
  - Music Information Retrieval
```

This section should be able to grow into a substantial technical blog over time.

Design article pages for readability first.

Consider:

- typography
- content width
- headings
- table of contents
- figures
- equations if eventually needed
- code
- citations/references
- diagrams
- audio/media
- related articles

---

## 9. About

The About page should provide deeper context without becoming an autobiography.

Possible structure:

```text
Introduction
↓
Interests / Areas of Focus
↓
Experience
↓
Education
↓
Technologies
↓
Elsewhere / Contact
```

Experience should use a timeline or similarly readable structure.

Skills should not use arbitrary proficiency percentages such as:

```text
Python 95%
JavaScript 80%
```

Instead organize technologies meaningfully, for example:

```text
Languages
Python · TypeScript · Java · SQL

AI / ML
PyTorch · scikit-learn · librosa

Web
React · Next.js · Node.js

Tools
Git · Docker · Linux
```

The projects themselves should provide the strongest evidence of technical ability.

---

## 10. Resume

My resume should be stored as a static file, for example:

```text
public/files/resume.pdf
```

The website should link directly to it.

I want the filename/path to remain stable so updating my resume can simply mean replacing the file and redeploying.

The Resume navigation item can open the PDF directly rather than requiring a dedicated Resume page.

---

## 11. Testimonials

Testimonials should be supported but should not dominate the portfolio.

Because testimonials are structured and relatively short, store them as structured data rather than individual MDX documents.

For example:

```text
data/testimonials.ts
```

Possible fields:

```text
name
role
organization
relationship
quote
date
optional avatar
optional external verification/link
```

The UI should render testimonials automatically from this data.

Only include testimonials where they make sense in the UX.

---

## 12. Content-Driven Architecture

One of the most important technical requirements is:

**Content should be separated from presentation.**

I want to use MDX for long-form content.

For example:

```text
content/
├── projects/
│   ├── project-a.mdx
│   ├── project-b.mdx
│   └── ...
│
└── writing/
    ├── article-a.mdx
    ├── article-b.mdx
    └── ...
```

Adding:

```text
content/projects/new-project.mdx
```

should automatically create:

```text
/projects/new-project
```

and automatically allow it to appear in project listings according to its metadata.

I should **not** need to manually create a React page for every project or article.

---

## 13. MDX Metadata

Design a robust but not unnecessarily complicated frontmatter schema.

A project may eventually contain metadata such as:

```yaml
---
title: "Project Name"
description: "Short project description"
year: 2026
date: "2026-09-30"

type: "research"

tags:
  - AI/ML
  - Music Information Retrieval

featured: true
order: 1
draft: false

thumbnail: "/projects/example/cover.webp"

github: "..."
demo: "..."
---
```

Writing may use something like:

```yaml
---
title: "Article Title"
description: "..."
date: "2026-10-01"

type: "research-note"

topics:
  - Machine Learning
  - Audio

draft: false
---
```

Improve these schemas where appropriate.

Avoid adding metadata without a real use case.

---

## 14. Structured Data

Short structured information should not use MDX unnecessarily.

Use something like:

```text
data/
├── experience.ts
├── education.ts
├── skills.ts
├── testimonials.ts
├── social.ts
└── site.ts
```

Use structured data for information that is:

- short
- repeated
- sortable
- filterable
- not long-form content

---

## 15. Reusable MDX Components

MDX should support reusable rich components.

Potential components include:

```text
ArchitectureDiagram
SystemDiagram
Figure
Gallery
Callout
CodeBlock
ExperimentTable
AudioPlayer
ChordTimeline
VideoEmbed
Demo
Citation
Metrics
Comparison
```

Do not build all of these immediately.

Design the architecture so they can be introduced as needed.

MDX should allow project pages to compose components differently.

---

## 16. Technical Architecture

My current preferred stack is approximately:

```text
Next.js
React
TypeScript
MDX
GitHub
GitHub Pages
GitHub Actions
```

The site should be compatible with **static generation/static export** so it can run on GitHub Pages.

Avoid unnecessarily depending on server-side features.

The architecture should allow migration to another hosting provider later without requiring a major rewrite.

A possible project structure is:

```text
portfolio/
│
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   │
│   ├── projects/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   │
│   ├── writing/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   │
│   ├── about/
│   │   └── page.tsx
│   │
│   └── not-found.tsx
│
├── components/
│   ├── layout/
│   ├── ui/
│   ├── project/
│   ├── writing/
│   └── mdx/
│
├── content/
│   ├── projects/
│   └── writing/
│
├── data/
│
├── lib/
│
└── public/
    ├── files/
    │   └── resume.pdf
    ├── projects/
    └── images/
```

Treat this as a starting point, not an immutable requirement.

If there is a better architecture, explain why before changing it.

---

## 17. GitHub Pages

The site should initially be deployable through:

```text
GitHub Repository
       ↓
GitHub Actions
       ↓
Next.js Static Build
       ↓
GitHub Pages
```

Account for GitHub Pages deployment details such as project-site base paths if relevant.

Large assets should not unnecessarily live in the repository.

Examples:

- large audio files
- videos
- datasets
- trained model weights

These may eventually use appropriate external storage.

Small static assets can remain in `public/`.

---

## 18. Future Scalability

The portfolio should remain maintainable even if it eventually contains something like:

```text
30+ projects
100+ technical articles
many images
interactive project demos
audio samples
research figures
```

I do not expect this scale immediately, but the architecture should not make future growth painful.

Consider:

- content organization
- taxonomy
- search
- filtering
- pagination
- asset management
- build performance

Only introduce these features when justified.

Avoid premature complexity.

---

## 19. Monetization

I may eventually experiment with monetization for technical writing.

Do **not** design the professional portfolio experience around advertising.

The preferred model is:

```text
Portfolio pages
Home / Projects / About
→ no ads

Writing / technical blog
→ optional monetization in the future
```

The architecture may support metadata such as:

```yaml
monetization: true
```

but monetization should remain disabled unless deliberately enabled.

Ads should never damage readability or the professional impression of the portfolio.

---

## 20. Visual Direction

I want the design to feel:

- minimal
- modern
- technical
- thoughtful
- professional
- engineering-oriented
- research-friendly
- content-first

Think:

**engineer’s notebook × research publication × modern product website**

Typography and spacing should carry much of the visual identity.

Prefer:

- strong typography
- generous whitespace
- clear hierarchy
- restrained borders
- excellent alignment
- good diagrams
- large project visuals where appropriate
- subtle visual details
- responsive layouts

Avoid stereotypical developer portfolio aesthetics such as:

- excessive neon gradients
- floating particles
- unnecessary 3D scenes
- Matrix-style effects
- cursor trails
- excessive glassmorphism
- giant technology-logo walls
- aggressive scroll animations
- loading animations that delay access to content

The site should feel distinctive because of its **content, typography, layout and interaction quality**, not visual gimmicks.

---

## 21. Light / Dark Mode

Design both light and dark modes.

Possible direction:

### Light

- slightly warm/off-white background
- near-black text
- subtle neutral borders
- restrained accent color

### Dark

- near-black background
- slightly warm/off-white text
- subtle surface hierarchy
- same accent identity

Do not simply invert every color.

Both modes should feel intentionally designed.

---

## 22. Motion

Motion should be subtle and functional.

Appropriate examples:

- link transitions
- hover states
- image transitions
- subtle content reveals
- navigation transitions
- theme transitions
- small micro-interactions

Most interactions should feel responsive around the ~150–250ms range where appropriate.

Avoid animation that interferes with navigation, reading, accessibility or performance.

Do not use scroll hijacking.

---

## 23. Responsive Design

Design intentionally for:

```text
Desktop
Tablet
Mobile
```

Do not simply shrink the desktop layout.

Consider how these adapt:

- navigation
- project grids
- typography
- diagrams
- tables
- code blocks
- article TOC
- media
- project metadata
- interactive demos

Mobile reading quality is especially important for Writing pages.

---

## 24. Accessibility & Performance

Treat accessibility and performance as part of the design, not cleanup work.

Consider:

- semantic HTML
- keyboard navigation
- visible focus states
- sufficient contrast
- reduced-motion preferences
- image alt text
- responsive images
- font loading
- layout stability
- page weight
- Core Web Vitals
- readable line lengths

The site should remain fast even as content grows.

---

## 25. SEO & Sharing

Design the content architecture so projects and articles can eventually have:

- page titles
- descriptions
- canonical URLs
- Open Graph metadata
- social preview images
- sitemap
- RSS for writing if useful
- structured metadata where appropriate

Do not let SEO requirements compromise the user experience.

---

## 26. Design System

Eventually define a small but coherent design system covering:

### Foundations

- colors
- typography
- type scale
- spacing
- layout widths
- grid
- breakpoints
- border radius
- borders
- shadows
- motion
- iconography

### Components

- buttons
- links
- tags
- project cards
- article previews
- navigation
- footer
- callouts
- figures
- tables
- code blocks
- timeline
- filters
- theme toggle

Keep the system small enough for one person to maintain.

---

## 27. Important Design Principle

The portfolio should communicate two major things:

```text
PROJECTS
What I build

+

WRITING
How I think
```

Supported by:

```text
ABOUT
Who I am

RESUME
Formal professional information
```

The site should prioritize evidence over claims.

Instead of telling visitors:

> I am excellent at Python.

show projects where Python was meaningfully used.

Instead of:

> I am passionate about machine learning.

show research, experiments and systems involving machine learning.

---

## 28. Content Should Outlive the Design

One of the most important architectural principles is:

**My content should not be tightly coupled to the current UI.**

If I redesign the website several years from now, I should ideally be able to preserve:

```text
content/projects/
content/writing/
data/
public project assets
```

and replace primarily the presentation layer.

Treat my projects and writing as long-lived content.

Treat the UI as replaceable.

---

## 29. How I Want You to Work With Me

Do not attempt to design and implement everything in one response.

Work with me progressively.

When we begin this project, start with:

### Phase 1 — Discovery

Ask me about:

- my goals
- current background
- intended audience
- projects
- content
- visual preferences
- websites I like/dislike
- desired personality
- constraints

Do not ask questions whose answers are already contained in this brief.

### Phase 2 — Information Architecture

Define:

- sitemap
- navigation
- page responsibilities
- content relationships
- URL structure

Explain the reasoning.

Wait for us to agree on the architecture before moving forward.

### Phase 3 — UX

Design:

- recruiter journey
- engineer journey
- project discovery
- article discovery
- information hierarchy
- CTAs
- navigation behavior

Identify potential UX problems.

### Phase 4 — Low-Fidelity Wireframes

Create wireframes for at least:

- Home
- Projects
- Project Detail
- Writing
- Article Detail
- About
- Mobile navigation

Focus on hierarchy and layout rather than colors.

### Phase 5 — Visual Direction

Establish:

- design personality
- typography direction
- color direction
- imagery
- diagrams
- spacing
- visual references
- light/dark mode

If I provide reference websites, analyze what specifically works about them rather than copying them.

### Phase 6 — Design System

Define reusable foundations and components.

### Phase 7 — High-Fidelity UI

Design the actual screens and interactions.

Consider desktop and mobile together.

### Phase 8 — Technical Architecture

Finalize:

- Next.js architecture
- MDX pipeline
- content schemas
- static generation
- asset strategy
- GitHub Pages deployment
- SEO
- performance

Only introduce libraries when they solve a clear problem.

### Phase 9 — Implementation

Only after the previous decisions are sufficiently stable should we implement the production website.

Build reusable components rather than hard-coded pages.

### Phase 10 — Verification

Before considering the portfolio complete, review:

- responsive behavior
- accessibility
- performance
- navigation
- broken links
- MDX authoring workflow
- project creation workflow
- article creation workflow
- resume update workflow
- metadata/SEO
- GitHub Pages deployment

---

## 30. Content Authoring Experience

A major success criterion is that maintaining the website should feel simple.

### Add a project

```text
Create:
content/projects/my-project.mdx

Add assets:
public/projects/my-project/

git commit
git push
```

The project should then appear automatically according to its metadata.

### Add an article

```text
Create:
content/writing/my-article.mdx

git commit
git push
```

### Update resume

```text
Replace:
public/files/resume.pdf

git commit
git push
```

### Update experience/testimonials

Modify the appropriate structured data file.

I want routine content updates to require little or no modification to React components.

---

## 31. Avoid Overengineering

Even though the architecture should scale, this is still a personal portfolio maintained primarily by one person.

Do not introduce things like:

- databases
- authentication
- complex CMS infrastructure
- microservices
- unnecessary APIs
- excessive state management
- elaborate abstractions

unless future requirements genuinely justify them.

Prefer the simplest architecture that preserves good long-term scalability.

---

## 32. References

When I begin the design process, I may provide websites that I like.

I may specify things such as:

- I like the typography from website A.
- I like project presentation from website B.
- I like the navigation from website C.
- I dislike the animations from website D.
- I like the article reading experience from website E.

Use these as design references, not templates to copy.

Identify the underlying design principles that I respond to.

---

## 33. Final Objective

The finished portfolio should make someone feel that they are looking at the evolving body of work of an engineer, rather than a website created only to apply for jobs.

It should be able to evolve naturally from:

```text
Student
↓
Intern / Junior Engineer
↓
Software / ML Engineer
↓
Experienced Engineer
```

without requiring the fundamental architecture to change.

The core idea is:

```text
                MY PORTFOLIO
                      │
          ┌───────────┴───────────┐
          │                       │
       PROJECTS                WRITING
          │                       │
     What I build             How I think
          │                       │
          └───────────┬───────────┘
                      │
                    ABOUT
                      │
                   RESUME
```

Underneath:

```text
Presentation
Next.js + React
        │
Design System
        │
 ┌──────┴──────┐
 │             │
Content       Data
 │             │
MDX        TypeScript
 │             │
Projects     Experience
Writing      Skills
             Testimonials
             Socials
 │
 └──────┬──────┘
        │
   Static Build
        │
  GitHub Pages
```

When I give you this brief, **do not jump directly into implementation**.

Start by reviewing the requirements, identifying any important unresolved design decisions, and then begin **Phase 1: Discovery**.

The objective is not merely to make a beautiful portfolio.

The objective is to build a **long-lived personal platform for my work, research, writing and professional identity**.
