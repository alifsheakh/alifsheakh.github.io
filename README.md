# alifsheakh.github.io

Research portfolio of **Md. Alif Sheakh**. Plain HTML/CSS/JS, so there's nothing to build.

## Publish
1. On GitHub (account **alifsheakh**) create a public repository named exactly `alifsheakh.github.io`.
2. Add file → Upload files → drag in everything from this folder, including `assets`. Commit.
3. Settings → Pages → Deploy from a branch → `main` (or `master`) / root → Save.
4. Live in 1–3 minutes at https://alifsheakh.github.io

## Automatic updates
Publications, citations, h-index and i10-index load live from OpenAlex using ORCID 0009-0006-5845-5210.
Keep every new paper on ORCID. Papers under review go in `FALLBACK` in `assets/pubs.js` (type:"review").

## Settings
- Theme: dark by default; visitors can switch to the light (cream) theme with the moon/sun button, and the choice is remembered
- Motion: on the home page the photo is revealed by a green scan line sweeping top to bottom, like an X-ray or MRI pass, and pointing at it sends one more scan across; each published paper orbits the photo as a dot (bigger = more citations, filled = first author; hover to see it, click to open it); numbers roll like an odometer; selected papers slide sideways as you scroll; hovering a paper title shows a preview card. **Pause animations** in the footer stops the looping motion (remembered); devices that ask for reduced motion get a still page
- Page changes cross-fade in Chrome and Edge; other browsers simply load the next page
- Photo: replace `assets/photo.jpg` (square, about 900×900) to change it on Home and About
- Show the CV: in `assets/main.js` set `const SHOW_CV = true;`
- Links and email: `PROFILE` in `assets/main.js`
- Rotating "Works on" lines: inside `<div class="swap-box">` in `index.html`
- Live numbers refresh every 5 minutes while the page is open (change `refreshMinutes` in `assets/pubs.js`)
