// ---------- The Renault logo, drawn with bezierCurveTo ----------
// The points come from the path traced in GIMP with the Paths tool
// (exported as img/logo/renault-logo-gimp.svg).
// bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y): two control points, then the end point.
// The logo has only straight edges, so each control point sits on a corner
// of the logo, and every Bézier curve comes out as a straight line.

const logoCanvas = document.getElementById("logo-canvas");
const logoCtx = logoCanvas.getContext("2d");

// The traced logo is 1280 x 1684 units, the same size as the picture in GIMP.
const LOGO_WIDTH = 1280;
const LOGO_HEIGHT = 1684;

function drawLogo(ctx) {
  ctx.beginPath();

  // First shape: the left and bottom part of the diamond.
  ctx.moveTo(448, 0);
  ctx.bezierCurveTo(448, 0, 576, 0, 576, 0);
  ctx.bezierCurveTo(576, 0, 127, 842, 127, 842);
  ctx.bezierCurveTo(127, 842, 512, 1561, 512, 1561);
  ctx.bezierCurveTo(512, 1561, 896, 842, 896, 842);
  ctx.bezierCurveTo(896, 842, 671, 421, 671, 421);
  ctx.bezierCurveTo(671, 421, 735, 302, 735, 302);
  ctx.bezierCurveTo(735, 302, 1022, 842, 1022, 842);
  ctx.bezierCurveTo(1022, 842, 576, 1684, 576, 1684);
  ctx.bezierCurveTo(576, 1684, 448, 1684, 448, 1684);
  ctx.bezierCurveTo(448, 1684, 0, 842, 0, 842);
  ctx.bezierCurveTo(0, 842, 448, 0, 448, 0);
  ctx.closePath();

  // Second shape: the top and right part of the diamond.
  ctx.moveTo(704, 0);
  ctx.bezierCurveTo(704, 0, 832, 0, 832, 0);
  ctx.bezierCurveTo(832, 0, 1280, 842, 1280, 842);
  ctx.bezierCurveTo(1280, 842, 832, 1684, 832, 1684);
  ctx.bezierCurveTo(832, 1684, 704, 1684, 704, 1684);
  ctx.bezierCurveTo(704, 1684, 1153, 842, 1153, 842);
  ctx.bezierCurveTo(1153, 842, 768, 123, 768, 123);
  ctx.bezierCurveTo(768, 123, 384, 842, 384, 842);
  ctx.bezierCurveTo(384, 842, 608, 1263, 608, 1263);
  ctx.bezierCurveTo(608, 1263, 544, 1382, 544, 1382);
  ctx.bezierCurveTo(544, 1382, 256, 842, 256, 842);
  ctx.bezierCurveTo(256, 842, 704, 0, 704, 0);
  ctx.closePath();

  ctx.fillStyle = "white";
  ctx.fill();
}

// The logo fills 80 % of the canvas height and sits in the middle.
const scale = (logoCanvas.height * 0.8) / LOGO_HEIGHT;
logoCtx.translate((logoCanvas.width - LOGO_WIDTH * scale) / 2, (logoCanvas.height - LOGO_HEIGHT * scale) / 2);
logoCtx.scale(scale, scale);
drawLogo(logoCtx);


// ---------- Zoom button for the JPG and SVG logos ----------
// The class "zoomed" makes CSS enlarge both logos 14 times (see style.css).

const zoomRow = document.getElementById("zoom-row");
const zoomButton = document.getElementById("zoom-button");

zoomButton.addEventListener("click", function () {
  zoomRow.classList.toggle("zoomed");

  if (zoomRow.classList.contains("zoomed")) {
    zoomButton.textContent = "Zoom out";
    zoomButton.setAttribute("aria-pressed", "true");
  } else {
    zoomButton.textContent = "Zoom in on an edge";
    zoomButton.setAttribute("aria-pressed", "false");
  }
});
