const logoCanvas = document.getElementById("logo-canvas");
const logoCtx = logoCanvas.getContext("2d");

const LOGO_WIDTH = 1280;
const LOGO_HEIGHT = 1684;

// Points traced in GIMP. The logo has only straight edges, so every curve is a straight line.
function drawLogo(ctx) {
  ctx.beginPath();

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

const scale = (logoCanvas.height * 0.8) / LOGO_HEIGHT;
logoCtx.translate((logoCanvas.width - LOGO_WIDTH * scale) / 2, (logoCanvas.height - LOGO_HEIGHT * scale) / 2);
logoCtx.scale(scale, scale);
drawLogo(logoCtx);


const zoomRow = document.getElementById("zoom-row");
const zoomButton = document.getElementById("zoom-button");

zoomButton.addEventListener("click", function () {
  const zoomed = zoomRow.classList.toggle("zoomed");
  zoomButton.setAttribute("aria-pressed", zoomed);
  zoomButton.setAttribute("aria-label", zoomed ? "Zoom out" : "Zoom in on an edge");
});
