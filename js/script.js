const LOGO = [
  [[448, 0], [576, 0], [127, 842], [512, 1561], [896, 842], [671, 421], [735, 302], [1022, 842], [576, 1684], [448, 1684], [0, 842]],
  [[704, 0], [832, 0], [1280, 842], [832, 1684], [704, 1684], [1153, 842], [768, 123], [384, 842], [608, 1263], [544, 1382], [256, 842]],
];

function circle(ctx, x, y, r) {
  const k = 0.5523 * r;
  ctx.moveTo(x + r, y);
  ctx.bezierCurveTo(x + r, y + k, x + k, y + r, x, y + r);
  ctx.bezierCurveTo(x - k, y + r, x - r, y + k, x - r, y);
  ctx.bezierCurveTo(x - r, y - k, x - k, y - r, x, y - r);
  ctx.bezierCurveTo(x + k, y - r, x + r, y - k, x + r, y);
}

function makeLogo(scale, left, top) {
  return LOGO.map(function (shape) {
    return shape.map(function (corner) {
      const x = left + corner[0] * scale;
      const y = top + corner[1] * scale;
      return { x: x, y: y, homeX: x, homeY: y, speedX: 0, speedY: 0 };
    });
  });
}

function drawLogo(ctx, logo, color) {
  ctx.beginPath();
  for (const shape of logo) {
    ctx.moveTo(shape[0].x, shape[0].y);
    for (let i = 0; i < shape.length; i++) {
      const from = shape[i];
      const to = shape[(i + 1) % shape.length];
      ctx.bezierCurveTo(from.homeX, from.homeY, to.homeX, to.homeY, to.x, to.y);
    }
  }
  ctx.fillStyle = color;
  ctx.fill();
}


const curveCanvas = document.getElementById("curve-canvas");
const curveCtx = curveCanvas.getContext("2d");

function mix(a, b, t) {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

function anchorPoints() {
  const points = [];
  for (const anchor of document.querySelectorAll(".curve-anchor")) {
    const box = anchor.getBoundingClientRect();
    const x = box.left + box.width / 2;
    if (box.height === 0) {
      points.push({ x: x, y: box.top });
    } else {
      points.push({ x: x, y: box.top - 16 }, { x: x, y: box.bottom + 16 });
    }
  }
  return points;
}

function drawCurve() {
  curveCtx.clearRect(0, 0, curveCanvas.width, curveCanvas.height);
  curveCtx.strokeStyle = "white";
  curveCtx.fillStyle = "white";
  curveCtx.lineWidth = 4;

  const points = anchorPoints();
  const tipY = curveCanvas.height / 2;

  for (let i = 0; i + 1 < points.length; i++) {
    const start = points[i];
    const end = points[i + 1];
    const t = Math.min(1, (tipY - start.y) / (end.y - start.y));
    if (t <= 0) {
      break;
    }

    const reach = (end.y - start.y) * 0.85;
    const control1 = { x: start.x, y: start.y + reach };
    const control2 = { x: end.x, y: end.y - reach };

    const a = mix(start, control1, t);
    const b = mix(control1, control2, t);
    const c = mix(control2, end, t);
    const d = mix(a, b, t);
    const tip = mix(d, mix(b, c, t), t);

    curveCtx.beginPath();
    curveCtx.moveTo(start.x, start.y);
    curveCtx.bezierCurveTo(a.x, a.y, d.x, d.y, tip.x, tip.y);
    curveCtx.stroke();

    curveCtx.beginPath();
    circle(curveCtx, start.x, start.y, 5);
    circle(curveCtx, tip.x, tip.y, 7);
    curveCtx.fill();
  }
}

function resize() {
  curveCanvas.width = innerWidth;
  curveCanvas.height = innerHeight;
  drawCurve();
}

addEventListener("scroll", drawCurve);
addEventListener("resize", resize);
addEventListener("load", resize);
resize();


const logoCanvas = document.getElementById("logo-canvas");
drawLogo(logoCanvas.getContext("2d"), makeLogo(logoCanvas.height / 1684, 0, 0), "#f4f4f2");


const zoomRow = document.getElementById("zoom-row");
const zoomButton = document.getElementById("zoom-button");

zoomButton.addEventListener("click", function () {
  const zoomed = zoomRow.classList.toggle("zoomed");
  zoomButton.setAttribute("aria-pressed", zoomed);
});


for (const button of document.querySelectorAll("nav button")) {
  button.addEventListener("click", function () {
    Swal.fire({
      icon: "info",
      title: button.getAttribute("aria-label"),
      text: "This button is only an example on this page.",
      background: "#111111",
      color: "#f4f4f2",
      confirmButtonColor: "#333333",
    });
  });
}


const diamondCanvas = document.getElementById("diamond-canvas");
const diamondCtx = diamondCanvas.getContext("2d");
const colourSlider = document.getElementById("diamond-colour");
const diamond = makeLogo(0.31, 202, 39);
const corners = diamond.flat();
let dragged = null;
let moving = false;

function drawDiamond() {
  diamondCtx.clearRect(0, 0, diamondCanvas.width, diamondCanvas.height);
  drawLogo(diamondCtx, diamond, "hsl(" + colourSlider.value + ", 85%, 55%)");

  diamondCtx.beginPath();
  for (const corner of corners) {
    circle(diamondCtx, corner.x, corner.y, 6);
  }
  diamondCtx.fillStyle = "white";
  diamondCtx.fill();
}

function mousePosition(event) {
  const box = diamondCanvas.getBoundingClientRect();
  return {
    x: (event.clientX - box.left) * diamondCanvas.width / box.width,
    y: (event.clientY - box.top) * diamondCanvas.height / box.height,
  };
}

function settle() {
  moving = false;
  for (const corner of corners) {
    if (corner === dragged) {
      continue;
    }
    corner.speedX = (corner.speedX + (corner.homeX - corner.x) * 0.035) * 0.82;
    corner.speedY = (corner.speedY + (corner.homeY - corner.y) * 0.035) * 0.82;
    corner.x += corner.speedX;
    corner.y += corner.speedY;
    if (Math.hypot(corner.homeX - corner.x, corner.homeY - corner.y) + Math.hypot(corner.speedX, corner.speedY) > 0.1) {
      moving = true;
    }
  }
  drawDiamond();
  if (moving) {
    requestAnimationFrame(settle);
  }
}

diamondCanvas.addEventListener("pointerdown", function (event) {
  const mouse = mousePosition(event);
  dragged = corners.find(function (corner) {
    return Math.hypot(corner.x - mouse.x, corner.y - mouse.y) < 20;
  });
  if (dragged) {
    diamondCanvas.setPointerCapture(event.pointerId);
  }
});

diamondCanvas.addEventListener("pointermove", function (event) {
  if (dragged) {
    Object.assign(dragged, mousePosition(event));
    drawDiamond();
  }
});

function release() {
  dragged = null;
  if (!moving) {
    settle();
  }
}

diamondCanvas.addEventListener("pointerup", release);
diamondCanvas.addEventListener("pointercancel", release);
colourSlider.addEventListener("input", drawDiamond);
drawDiamond();
