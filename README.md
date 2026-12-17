<!-- ak-author -->
<p align="center">
  <a href="https://eng-amer-karim.vercel.app"><img src="author.png" width="88" height="88" alt="Eng. Amer Karim"></a><br>
  <a href="https://eng-amer-karim.vercel.app"><b>Eng. Amer Karim</b> — Senior 2027 · One Day or Day One</a>
</p>

---

# Kasper Template - Amer Karim

A responsive one-page agency template rebuilt from scratch with plain HTML, CSS and JavaScript.
No framework, no build step: open `index.html` and the page runs.

Live: https://amerkarim114-hab.github.io/Kasper-Template/

## Sections

Header with search and mobile menu, landing slider, services, design strip, filterable
portfolio, showreel video, about, animated stats, testimonials, skill bars, quote,
pricing, newsletter, contact form, footer.

## Files

```
index.html   markup and content
style.css    design tokens, layout, components, responsive rules
main.js      navigation, slider, filter, counters, reveal, forms
images/      photography and video used by the page
```

## What the JavaScript does

- Mobile menu toggle with `aria-expanded`, Escape to close.
- Sticky header after 60px of scroll and active-link highlighting per section.
- Landing background slider: arrows, bullets, 7s autoplay, pauses with reduced motion.
- Portfolio filter (All / App / Photography / Web / Print) plus a header search box.
- Counters and skill bars animate the first time they scroll into view.
- Newsletter and contact forms validate in the browser; the contact form opens the
  visitor's mail app with the message prefilled, so the site needs no server.

## Accessibility and performance

- Skip link, landmark elements, one `h1`, labelled controls, visible focus rings.
- `prefers-reduced-motion` switches off autoplay, reveal and counter animation.
- Images are lazy-loaded and decoded async; the video only preloads metadata.

## Notes

All copy is written for this build. Photography and video are the template's sample media.
Icons come from Font Awesome 6 and type from Google Fonts.

Built by Amer Karim, Cairo.
