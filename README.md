# Renault Bézier Curve Demo

<p>
  A school project telling the story of <strong>Bézier curves at Renault</strong> using <strong>HTML5</strong>, <strong>CSS</strong>, and <strong>Vanilla JavaScript</strong>.
  <br>
  While you scroll, a Bézier curve draws itself down the page with De Casteljau's algorithm, passing through a timeline from the maths behind the curves to Renault's logo.
</p>

---
## ⚠️ Disclaimer

This project is created strictly for educational purposes as part of a school assignment. It is not an official Renault website and is not affiliated with or endorsed by Renault.

## Live Demo

You can **[check out the website](https://andrejzega.github.io/Renault-BezierCurveDemo/)** right here on GitHub through GitHub Pages.

---

## Features

- **Scroll-drawn curve**: A cubic Bézier curve traced with De Casteljau's algorithm and drawn on a canvas with `bezierCurveTo()`.
- **Timeline (`index.html`)**: Bézier curves at Renault, from Bernstein's polynomials (1912) and Pierre Bézier's UNISURF to the 2021 logo.
- **Scroll arrows**: Pulsing arrows at the top of the page invite you to scroll.
- **Bernstein graph as SVG**: The 1912 graph is redrawn as an SVG file, with every polynomial made of cubic Bézier pieces.
- **Logo with `bezierCurveTo()`**: The Renault logo in the navbar is drawn on a canvas, one `bezierCurveTo()` per edge.
- **Logo with `<svg>`**: The same logo as an inline SVG path.
- **Interactive logo**: The same logo drawn large with `bezierCurveTo()`. Dragging a corner point bends the straight edges into curves before they spring back. A slider changes the colour.
- **Raster vs. vector**: The original PNG logo and the SVG copy side by side, with a magnifier button that zooms into an edge to show the difference.
- **Traced in GIMP**: The original logo was outlined with the Paths tool in GIMP. Its points are used in `js/script.js` and the `<svg>` tag.
- **Back to top**: A button at the end of the page scrolls smoothly back to the top.
- **Favicon**: A transparent SVG favicon that is black in light mode and white in dark mode.
- **Responsive Design**: Clean layout that adapts to both mobile and desktop screens.

---

## Preview

![Top of the page](docs/top.png)

![Showcase picture](docs/showcase.png)

## Project Structure

```text
Renault-BezierCurveDemo/
├── css/
│   ├── fonts/                  # Mona Sans web font
│   └── style.css               # Stylesheet for the layout and timeline
├── docs/                       # Contains documentation pictures for this README.md
├── img/
│   ├── logo/                   # Original logo
│   └── ...                     # Timeline pictures, Bernstein graph (SVG) and favicon
├── js/
│   └── script.js               # Scroll curve, logos, zoom, back to top button and the interactive diamond
└── index.html                  # Main page
```

---

## Used Technologies

- **HTML5** – Website structure, inline SVG
- **CSS3** – Responsive layout, styling, zoom and arrow animations
- **Vanilla JavaScript** – Canvas drawing with `bezierCurveTo()`, De Casteljau's algorithm
- **GIMP** – Tracing the logo with the Paths tool

## Credits

- Pictures from Wikimedia Commons: Bernstein polynomials redrawn after the graph by VisorZ (CC BY-SA 4.0), Billancourt postcard (Archives des Hauts-de-Seine, Licence Ouverte), Bézier animation by Phil Tregoning (public domain), Bézier surface by Wojciech Muła (CC BY-SA 3.0), street sign by Chabe01 (CC BY-SA 4.0).
- Font: [Mona Sans](https://github.com/github/mona-sans) (SIL Open Font License).
