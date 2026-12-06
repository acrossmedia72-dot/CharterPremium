# Charter Premium — Invest in Mumbai

Static, dependency-free site (HTML/CSS/JS). Deployed on Vercel with no build step.

- `index.html` — page
- `assets/js/skyline.js` — procedural Mumbai skyline (SVG)
- `assets/js/main.js` — intro + scroll animation (GSAP, ScrollTrigger, Lenis in `assets/vendor`)
- `assets/css/style.css` — styles; fonts self-hosted in `assets/fonts`

Edit the four featured properties in the `PROPS` array at the top of `assets/js/main.js`; put photos in `assets/img/`.

Run locally: `npx http-server .` and open http://localhost:8080
