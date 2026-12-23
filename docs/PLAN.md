# NeteInterio website: plan and visual direction

> Changed on 22 December 2026: the brand is now NeteInterio, shown as plain text until there is a logo. Contact details are dummy values. Enquiries go through Web3Forms, not SMTP. The notes below describe the original build under the Nesthetica name.

## What was here
The project folder was empty, so this is a new build on the stack in the brief: React, Vite, TypeScript and Tailwind on the front, Express behind it. There is no database, because nothing on the site needs one.

## What each reference contributes
| Site | Taken from it | Left out |
|---|---|---|
| nesthetica.in | Logo, palette, type, copy, services, projects, FAQs, contact details | nesthetica.com canonicals, three photos carrying another firm's watermark |
| wudiqa.com | Section order, persistent enquiry button, enquiry-led structure | Jobs, card styling, colours |
| dwell.au | Words that darken as you scroll, generous pauses, split headline | Preloader, scroll hijacking |
| prevent.es | An object that comes apart in layers as you scroll, numbered chapters | Security theme, video, colours |

## Brand tokens (read from the live stylesheet)
Paper `#faf7f2`, linen `#f3eee6`, line `#dcd3c5`, ink `#1c1815`, umber `#4a443f`, burgundy `#863640`, wine `#5c1c24`, teal `#0a4a46`, terracotta `#c87a5e`.
Cormorant Garamond for display, Marcellus for numerals and small headings, Poppins for text.

## Signature ideas
1. **The material board comes apart.** Nesthetica's own material photograph is separated into pieces that drift outwards while "We strip away the superfluous..." darkens word by word.
2. **The gable reveal.** Key images open through the house outline in the logo.
3. **Four-stage process.** Numbered stages change the picture beside them while a line draws down the page.

## Motion rules
Reveals use one IntersectionObserver plus CSS. GSAP effects run on every screen size, loading after the page as a section gets close, and are off for visitors who prefer reduced motion. Lenis smooths mouse-wheel scrolling on desktop only. On touch screens the item in the middle of the screen shows its hover state. Motion for React loads only with the project pages. Content is visible without JavaScript.

## Rendering
Every route is prerendered to HTML at build time and then hydrated, so crawlers and link previews get full content and metadata without a rendering server.
