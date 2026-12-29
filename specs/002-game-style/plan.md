# Plan: Game-Style Redesign

**Date**: 2026-12-29 | **Replaces**: the visual design in [001](../001-portfolio-structure/plan.md).
Its content, addresses and technical decisions still apply.

## Goal

A cyber, slightly cartoon, game-like look that stays simple and modern. The site is still a portfolio:
visitors should find who the owner is, the best projects and contact links as quickly as before.

## Decisions made by the owner

| Topic | Choice |
|---|---|
| Home layout | A board of panels at the top, full-width sections below |
| Beside the name | Four tiles: the owner's photo with resume and contact links, then the newest project, post and moment. These replaced the flipping cards |
| Panels, cards, buttons | Square corners, dark outline, solid offset shadow, one shared gap, pictures flush to the edges. Rounded corners were tried first and dropped |
| Neon | Night only, in the existing light blue |
| Scenery | None. Hills, sun, moon, clouds and the Journey path were tried and dropped: the owner wants a layout arranged like a game menu, not game graphics. The icons, the pushpin and the card's tilt stay |
| Top box | Flat light blue with faint dots |
| Name box | A start-menu list with Contact me and Get my CV. It doesn't repeat the pages in the main menu |
| Home order | Name and tiles, At a glance, Works with (moved from Journey), Things I built, Latest writing |
| Title font | Squared and techy, with Vietnamese letters. Tektur was picked to fit this |
| Scope | Every page. Only Home gets a new layout |
| Colours | Unchanged. New parts only reuse colours the site already had |

## What the references gave us

Only general ideas were used. No artwork, icons, text or code was copied.

| Reference | Idea used | Not used |
|---|---|---|
| dumbhacks.org | Outlines, solid shadows, squared titles, coloured bands | Its fonts, yellow and black colours, wording |
| Downloaded template | Icon menu, panels with gaps between them | Its drawings, icons, green and orange colours |

The menu icons are drawn for this site in `Icon.astro`.

## Neon and the constitution

Principle III rules out *excessive* neon. The glow stays inside that rule: it appears at night only, in
one colour, on edges only. It never sits behind text, pulses or loops.

## Checks

- Home keeps the chosen order
- Accessibility (WCAG 2.2 AA) in day and night, on phone, tablet and desktop
- At most 10 KB of JavaScript and 20 KB of CSS per page, compressed
- Nothing moves with reduced motion
