const logoCanvas = document.getElementById("logo-canvas");
const logoCtx = logoCanvas.getContext("2d");

const LOGO_WIDTH = 1280;
const LOGO_HEIGHT = 1684;

// Corners traced in GIMP. The edges are straight, so every curve's control points sit on its own corners.
const LOGO_SHAPES = [
  [[448, 0], [576, 0], [127, 842], [512, 1561], [896, 842], [671, 421], [735, 302], [1022, 842], [576, 1684], [448, 1684], [0, 842]],
  [[704, 0], [832, 0], [1280, 842], [832, 1684], [704, 1684], [1153, 842], [768, 123], [384, 842], [608, 1263], [544, 1382], [256, 842]],
];

function drawLogo(ctx) {
  ctx.beginPath();
  for (const shape of LOGO_SHAPES) {
    ctx.moveTo(shape[0][0], shape[0][1]);
    for (let i = 0; i < shape.length; i++) {
      const from = shape[i];
      const to = shape[(i + 1) % shape.length];
      ctx.bezierCurveTo(from[0], from[1], to[0], to[1], to[0], to[1]);
    }
    ctx.closePath();
  }
  ctx.fillStyle = "#f4f4f2";
  ctx.fill();
}

logoCtx.scale(logoCanvas.width / LOGO_WIDTH, logoCanvas.height / LOGO_HEIGHT);
drawLogo(logoCtx);


const zoomRow = document.getElementById("zoom-row");
const zoomButton = document.getElementById("zoom-button");

zoomButton.addEventListener("click", function () {
  const zoomed = zoomRow.classList.toggle("zoomed");
  zoomButton.setAttribute("aria-pressed", zoomed);
  zoomButton.setAttribute("aria-label", zoomed ? "Zoom out" : "Zoom in on an edge");
});
