# Renault Bézier Curve Demo

<p>
  A school project telling the story of <strong>Bézier curves at Renault</strong> using <strong>HTML5</strong>, <strong>CSS</strong>, and <strong>Vanilla JavaScript</strong>.
  <br>
  While you scroll, a Bézier curve draws itself down the page with De Casteljau's algorithm, passing through a timeline from the maths behind the curves to Renault's logo today.
</p>

---
## ⚠️ Disclaimer

This project is created strictly for educational purposes as part of a school assignment. It is not an official Renault website and is not affiliated with or endorsed by Renault.

## Live Demo

You can **[check out the website](https://andrejzega.github.io/Renault-BezierCurveDemo/)** right here on GitHub through GitHub Pages.

---

## Features

- **Scroll-drawn curve (`js/script.js`)**: A cubic Bézier curve traced with De Casteljau's algorithm and drawn on a canvas with `bezierCurveTo()`. It splits into two branches and joins again.
- **Timeline (`index.html`)**: Bézier curves at Renault, from Bernstein's polynomials (1912) and Pierre Bézier's UNISURF to the 2021 logo.
- **Logo with `bezierCurveTo()` (`js/logo.js`)**: The Renault logo drawn on a canvas, one `bezierCurveTo()` per edge.
- **Logo with `<svg>`**: The same logo as an inline SVG path, also used in the navbar.
- **Raster vs. vector**: A JPG and an SVG copy of the logo side by side, with a magnifier button that zooms into an edge to show the difference.
- **Logo traced in GIMP (`img/logo/`)**: The original logo was outlined with the Paths tool in GIMP and exported as SVG and JPG.
- **Navbar alerts (`js/navbar.js`)**: The example search and menu buttons open SweetAlert2 popups.
- **Responsive Design**: Clean layout that adapts to both mobile and desktop screens.

---

## Preview

![Showcase picture](docs/showcase.png)

## Project Structure

```text
Renault-BezierCurveDemo/
├── css/
│   ├── fonts/                  # osifont and Literata web fonts
│   └── style.css               # Stylesheet for the layout and timeline
├── docs/                       # Contains documentation pictures for this README.md
├── img/
│   ├── logo/                   # Original logo, GIMP project (.xcf) and its SVG/JPG exports
│   └── ...                     # Timeline pictures and favicon
├── js/
│   ├── logo.js                 # Logo drawn with bezierCurveTo() and the zoom button
│   ├── navbar.js               # SweetAlert2 popups for the navbar buttons
│   └── script.js               # Scroll-drawn Bézier curve (De Casteljau)
└── index.html                  # Main page
```

---

## Used Technologies

- **HTML5** – Website structure, inline SVG
- **CSS3** – Responsive layout, styling, zoom animation
- **Vanilla JavaScript** – Canvas drawing with `bezierCurveTo()`, De Casteljau's algorithm
- **SweetAlert2** – Popups for the navbar buttons
- **GIMP** – Tracing the logo with the Paths tool

## Credits

- Pictures from Wikimedia Commons: Bernstein polynomials by VisorZ (CC BY-SA 4.0), Billancourt postcard (Archives des Hauts-de-Seine, Licence Ouverte), Bézier animation by Phil Tregoning (public domain), Bézier surface by Wojciech Muła (CC BY-SA 3.0), street sign by Chabe01 (CC BY-SA 4.0).
- Fonts: [osifont](https://github.com/hikikomori82/osifont) (LGPL 3 with font exception) and [Literata](https://github.com/googlefonts/literata) (SIL Open Font License).
