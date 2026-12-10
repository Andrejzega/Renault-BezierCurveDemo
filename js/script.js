const LOGO = [
  [[448, 0], [576, 0], [127, 842], [512, 1561], [896, 842], [671, 421], [735, 302], [1022, 842], [576, 1684], [448, 1684], [0, 842]],
  [[704, 0], [832, 0], [1280, 842], [832, 1684], [704, 1684], [1153, 842], [768, 123], [384, 842], [608, 1263], [544, 1382], [256, 842]],
];

function distance(x1, y1, x2, y2) {
  return Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));
}

function drawCircle(ctx, x, y, radius) {
  const reach = radius * 0.55;
  ctx.moveTo(x + radius, y);
  ctx.bezierCurveTo(x + radius, y + reach, x + reach, y + radius, x, y + radius);
  ctx.bezierCurveTo(x - reach, y + radius, x - radius, y + reach, x - radius, y);
  ctx.bezierCurveTo(x - radius, y - reach, x - reach, y - radius, x, y - radius);
  ctx.bezierCurveTo(x + reach, y - radius, x + radius, y - reach, x + radius, y);
}

function makeLogo(scale, left, top) {
  const shapes = [];
  for (const shape of LOGO) {
    const corners = [];
    for (const corner of shape) {
      const x = left + corner[0] * scale;
      const y = top + corner[1] * scale;
      corners.push({ x: x, y: y, homeX: x, homeY: y, speedX: 0, speedY: 0 });
    }
    shapes.push(corners);
  }
  return shapes;
}

function drawLogo(ctx, shapes, color) {
  ctx.beginPath();
  for (const corners of shapes) {
    ctx.moveTo(corners[0].x, corners[0].y);
    for (let i = 0; i < corners.length; i++) {
      const from = corners[i];
      let to = corners[0];
      if (i < corners.length - 1) {
        to = corners[i + 1];
      }
      ctx.bezierCurveTo(from.homeX, from.homeY, to.homeX, to.homeY, to.x, to.y);
    }
  }
  ctx.fillStyle = color;
  ctx.fill();
}


const curveCanvas = document.getElementById("curve-canvas");
const curveCtx = curveCanvas.getContext("2d");

function pointBetween(a, b, t) {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

function getStops() {
  const stops = [];
  const anchors = document.querySelectorAll(".curve-anchor");
  for (const anchor of anchors) {
    const box = anchor.getBoundingClientRect();
    const x = box.left + box.width / 2;
    if (box.height === 0) {
      stops.push({ x: x, y: box.top });
    } else {
      stops.push({ x: x, y: box.top - 16 });
      stops.push({ x: x, y: box.bottom + 16 });
    }
  }
  return stops;
}

function drawCurve() {
  curveCtx.clearRect(0, 0, curveCanvas.width, curveCanvas.height);
  curveCtx.strokeStyle = "white";
  curveCtx.fillStyle = "white";
  curveCtx.lineWidth = 4;

  const stops = getStops();
  const tipY = curveCanvas.height / 2;

  for (let i = 0; i < stops.length - 1; i++) {
    const start = stops[i];
    const end = stops[i + 1];

    let t = (tipY - start.y) / (end.y - start.y);
    if (t <= 0) {
      break;
    }
    if (t > 1) {
      t = 1;
    }

    const reach = (end.y - start.y) * 0.85;
    const control1 = { x: start.x, y: start.y + reach };
    const control2 = { x: end.x, y: end.y - reach };

    const a = pointBetween(start, control1, t);
    const b = pointBetween(control1, control2, t);
    const c = pointBetween(control2, end, t);
    const d = pointBetween(a, b, t);
    const e = pointBetween(b, c, t);
    const tip = pointBetween(d, e, t);

    curveCtx.beginPath();
    curveCtx.moveTo(start.x, start.y);
    curveCtx.bezierCurveTo(a.x, a.y, d.x, d.y, tip.x, tip.y);
    curveCtx.stroke();

    curveCtx.beginPath();
    drawCircle(curveCtx, start.x, start.y, 5);
    drawCircle(curveCtx, tip.x, tip.y, 7);
    curveCtx.fill();
  }
}

function resizeCurve() {
  curveCanvas.width = window.innerWidth;
  curveCanvas.height = window.innerHeight;
  drawCurve();
}

window.addEventListener("scroll", drawCurve);
window.addEventListener("resize", resizeCurve);
window.addEventListener("load", resizeCurve);
resizeCurve();


const logoCanvas = document.getElementById("logo-canvas");
const logoCtx = logoCanvas.getContext("2d");
drawLogo(logoCtx, makeLogo(0.0475, 0, 0), "#f4f4f2");


const zoomRow = document.getElementById("zoom-row");
const zoomButton = document.getElementById("zoom-button");

zoomButton.addEventListener("click", function () {
  zoomRow.classList.toggle("zoomed");
});


function showExample(title) {
  Swal.fire({
    icon: "info",
    title: title,
    text: "This button is only an example on this page.",
    background: "#111111",
    color: "#f4f4f2",
    confirmButtonColor: "#333333",
  });
}

document.getElementById("search-button").addEventListener("click", function () {
  showExample("Search");
});

document.getElementById("menu-button").addEventListener("click", function () {
  showExample("Menu");
});


const diamondCanvas = document.getElementById("diamond-canvas");
const diamondCtx = diamondCanvas.getContext("2d");
const colourSlider = document.getElementById("diamond-colour");
const diamond = makeLogo(0.31, 202, 39);

const corners = [];
for (const shape of diamond) {
  for (const corner of shape) {
    corners.push(corner);
  }
}

let dragged = null;
let moving = false;

function drawDiamond() {
  diamondCtx.clearRect(0, 0, diamondCanvas.width, diamondCanvas.height);
  drawLogo(diamondCtx, diamond, "hsl(" + colourSlider.value + ", 85%, 55%)");

  diamondCtx.beginPath();
  for (const corner of corners) {
    drawCircle(diamondCtx, corner.x, corner.y, 6);
  }
  diamondCtx.fillStyle = "white";
  diamondCtx.fill();
}

function getMouse(event) {
  const box = diamondCanvas.getBoundingClientRect();
  const x = (event.clientX - box.left) * diamondCanvas.width / box.width;
  const y = (event.clientY - box.top) * diamondCanvas.height / box.height;
  return { x: x, y: y };
}

function bounceBack() {
  moving = false;
  for (const corner of corners) {
    if (corner === dragged) {
      continue;
    }
    corner.speedX = (corner.speedX + (corner.homeX - corner.x) * 0.035) * 0.82;
    corner.speedY = (corner.speedY + (corner.homeY - corner.y) * 0.035) * 0.82;
    corner.x = corner.x + corner.speedX;
    corner.y = corner.y + corner.speedY;

    const away = distance(corner.x, corner.y, corner.homeX, corner.homeY);
    const speed = distance(0, 0, corner.speedX, corner.speedY);
    if (away > 0.1 || speed > 0.1) {
      moving = true;
    }
  }
  drawDiamond();
  if (moving) {
    requestAnimationFrame(bounceBack);
  }
}

diamondCanvas.addEventListener("pointerdown", function (event) {
  const mouse = getMouse(event);
  for (const corner of corners) {
    if (distance(corner.x, corner.y, mouse.x, mouse.y) < 20) {
      dragged = corner;
    }
  }
});

window.addEventListener("pointermove", function (event) {
  if (dragged !== null) {
    const mouse = getMouse(event);
    dragged.x = mouse.x;
    dragged.y = mouse.y;
    drawDiamond();
  }
});

window.addEventListener("pointerup", function () {
  if (dragged !== null) {
    dragged = null;
    if (!moving) {
      bounceBack();
    }
  }
});

colourSlider.addEventListener("input", drawDiamond);
drawDiamond();
