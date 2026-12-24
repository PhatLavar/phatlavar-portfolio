# Phatlavar Portfolio Constitution

## Core Principles

### I. Personal Expression, Backed by Evidence

- The site MUST express the whole person: career, projects, hobbies, journey and learning. It MUST
  NOT read as only an online CV.
- Projects show "what I build" and writing shows "how I think". Both MUST stay easy to reach from
  the homepage and the main navigation.
- Claims about ability MUST be supported by work, experiments or writing. Skill percentages and
  technology-logo walls MUST NOT be used.
- The owner's identity MUST NOT be tied to one permanent job title.
- Facts, quotes, results and testimonials MUST be real and supplied or confirmed by the owner.
  Placeholder content MUST be clearly marked and MUST NOT be published.

Rationale: the site is a long-lived personal platform, and it has to stay true as the owner's
interests and career change.

### II. Content Outlives the Design

- Content MUST be stored separately from presentation. Replacing the whole UI MUST NOT require
  rewriting projects, articles or data.
- Long-form content MUST live in portable text files with metadata. Short, repeated or sortable
  information MUST live in structured data files.
- Adding a content file MUST create its page and its listing entry automatically. Routine updates
  MUST NOT require editing UI components.
- Case studies MUST be able to choose their own structure from reusable blocks. One fixed template
  MUST NOT be forced on every project.
- Every metadata field MUST have a current use.

Rationale: the projects and writing are the lasting asset, while the interface is replaceable.

### III. Calm Base, Deliberate Personality

- The design MUST feel like an engineer's notebook × research publication × modern product website:
  minimal, technical, thoughtful and content-first.
- Typography, spacing, layout and hierarchy MUST carry most of the visual identity.
- A small number of bold or playful signature moments are encouraged. Each one MUST express
  something specific about the owner or the work, and MUST NOT block or delay access to content.
- Light and dark modes MUST each be designed intentionally, sharing one accent identity.
- Motion MUST be subtle and functional outside signature moments. Scroll hijacking, cursor trails,
  floating particles, Matrix-style effects, excessive neon or glass effects, and loading
  animations that delay content MUST NOT be used.

Rationale: personality is memorable when it is specific and rare, and generic effects make
portfolios look alike.

### IV. Readable, Accessible and Fast

- Pages MUST meet WCAG 2.2 level AA, including keyboard navigation, visible focus, sufficient
  contrast, semantic HTML and image alt text.
- Reduced-motion preferences MUST be respected everywhere, including signature moments.
- Key pages MUST meet the "good" Core Web Vitals thresholds.
- Mobile, tablet and desktop layouts MUST each be designed deliberately. Article pages MUST be
  comfortable to read on a phone.
- A recruiter MUST be able to find who the owner is, their strongest work, the resume and contact
  details within a short visit. Engineers and researchers MUST be able to go deeper, and general
  visitors MUST be able to browse without technical knowledge.

Rationale: accessibility and performance are part of the design, not cleanup work.

### V. Simple Enough for One Person

- The simplest approach that keeps long-term growth possible MUST be chosen.
- Databases, authentication, CMS infrastructure, custom APIs and elaborate abstractions MUST NOT be
  added unless an approved requirement cannot be met without them.
- Each new dependency MUST solve a clear, stated problem.
- Search, pagination, filtering and rich content components MUST wait until real content needs
  them. The design MUST leave room to add them later.

Rationale: one person maintains this site, and it has to stay easy to update for years.

## Product and Technical Constraints

- **Hosting**: the site MUST build to static files, MUST NOT need a server at runtime, and MUST be
  able to move between hosts without a major rewrite.
- **Technology**: the stack is open. Next.js, React, TypeScript, MDX and GitHub Pages are the
  starting candidates. The technical plan MUST compare them with realistic alternatives and explain
  the choice.
- **Structure**: the starting point is Home, Projects, Writing, About and a Resume link. Navigation
  MUST stay small, and a new top-level page MUST have a clear UX reason. Where hobbies and journey
  live MUST be decided at the Structure and UX checkpoint.
- **Resume**: it MUST be a static file at a stable URL, updated by replacing the file.
- **Capstone**: the Audio-based Music Analysis System is an important showcase. The site MUST be
  able to support its future audio and interactive demos, but MUST NOT be designed around it alone.
- **Assets**: large audio, video, datasets and model weights MUST NOT be stored in the repository.
- **Monetization**: it MUST be off by default and MAY only ever apply to Writing. Home, Projects and
  About MUST stay free of ads.
- **Sharing**: every public page MUST have a title, a description and social preview metadata.

## Workflow and Checkpoints

Work moves through four checkpoints. The owner MUST approve each one before the next begins.

1. **Structure and UX**: discovery, sitemap, page roles, visitor journeys and wireframes.
2. **Visual design**: visual direction, signature moments, design system and key screens in light
   and dark modes, for mobile and desktop.
3. **Technical plan**: stack comparison, content schemas, asset strategy and deployment.
4. **Build and verify**: implementation, then review before launch.

- Production code MUST NOT be written before checkpoints 1 to 3 are approved. Throwaway prototypes
  that help a decision are allowed.
- Important decisions MUST be presented with their reasons and trade-offs.
- Questions already answered by the brief or this constitution MUST NOT be asked again.
- Reference websites MUST be analyzed for their underlying principles, not copied.
- Before launch, review MUST cover responsive behavior, accessibility, performance, navigation,
  links, metadata, deployment, and the workflows for adding a project, adding an article and
  updating the resume.

## Governance

- This constitution takes precedence over `my-portfolio-concepts.md` where they differ. The brief
  remains the detailed reference for everything else.
- Amendments MUST be approved by the owner and recorded here with a new version and date.
- Versions follow semantic versioning: MAJOR for removing or redefining a principle, MINOR for
  adding or materially expanding one, and PATCH for clarifications.
- Every specification, plan and task list MUST be checked against these principles. An exception
  MUST be written down with its reason and approved by the owner.

**Version**: 1.0.0 | **Ratified**: 2026-12-25 | **Last Amended**: 2026-12-25
