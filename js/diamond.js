const diamondCanvas = document.getElementById("diamond-canvas");
const diamondCtx = diamondCanvas.getContext("2d");
const colourSlider = document.getElementById("diamond-colour");

const HOVER_RADIUS = 130;
const GRAB_RADIUS = 30;
const DIAMOND_SCALE = 520 / LOGO_HEIGHT;
const DIAMOND_LEFT = (diamondCanvas.width - LOGO_WIDTH * DIAMOND_SCALE) / 2;
const DIAMOND_TOP = (diamondCanvas.height - LOGO_HEIGHT * DIAMOND_SCALE) / 2;

function makePoint(corner) {
  const x = DIAMOND_LEFT + corner[0] * DIAMOND_SCALE;
  const y = DIAMOND_TOP + corner[1] * DIAMOND_SCALE;
  return { x: x, y: y, homeX: x, homeY: y, speedX: 0, speedY: 0 };
}

const diamondShapes = LOGO_SHAPES.map(function (shape) {
  return shape.map(makePoint);
});
const corners = diamondShapes.flat();

let mouse = null;
let dragged = null;
let settling = false;

// The control points stay on the corners' home spots, so a dragged corner bends its straight edges into curves.
function drawDiamond() {
  diamondCtx.clearRect(0, 0, diamondCanvas.width, diamondCanvas.height);

  diamondCtx.beginPath();
  for (const shape of diamondShapes) {
    diamondCtx.moveTo(shape[0].x, shape[0].y);
    for (let i = 0; i < shape.length; i++) {
      const from = shape[i];
      const to = shape[(i + 1) % shape.length];
      diamondCtx.bezierCurveTo(from.homeX, from.homeY, to.homeX, to.homeY, to.x, to.y);
    }
    diamondCtx.closePath();
  }
  diamondCtx.fillStyle = "hsl(" + colourSlider.value + ", 85%, 55%)";
  diamondCtx.fill();

  for (const corner of corners) {
    const distance = mouse ? distanceToMouse(corner) : Infinity;
    const opacity = corner === dragged ? 1 : 1 - distance / HOVER_RADIUS;
    if (opacity <= 0) {
      continue;
    }
    diamondCtx.globalAlpha = opacity;
    diamondCtx.beginPath();
    bezierEllipse(diamondCtx, corner.x, corner.y, 9, 9, 0);
    diamondCtx.fillStyle = "white";
    diamondCtx.fill();
    diamondCtx.lineWidth = 2;
    diamondCtx.strokeStyle = "black";
    diamondCtx.stroke();
  }
  diamondCtx.globalAlpha = 1;
}

function distanceToMouse(point) {
  return Math.hypot(point.x - mouse.x, point.y - mouse.y);
}

function toCanvas(event) {
  const box = diamondCanvas.getBoundingClientRect();
  return {
    x: (event.clientX - box.left) * (diamondCanvas.width / box.width),
    y: (event.clientY - box.top) * (diamondCanvas.height / box.height),
  };
}

function closestCorner() {
  let best = null;
  let bestDistance = GRAB_RADIUS;
  for (const corner of corners) {
    const distance = distanceToMouse(corner);
    if (distance < bestDistance) {
      best = corner;
      bestDistance = distance;
    }
  }
  return best;
}

// A spring pulls every corner back home, overshooting once before it settles.
function settle() {
  let moving = false;
  for (const corner of corners) {
    if (corner === dragged) {
      continue;
    }
    corner.speedX = (corner.speedX + (corner.homeX - corner.x) * 0.035) * 0.82;
    corner.speedY = (corner.speedY + (corner.homeY - corner.y) * 0.035) * 0.82;
    corner.x += corner.speedX;
    corner.y += corner.speedY;
    if (Math.abs(corner.homeX - corner.x) + Math.abs(corner.homeY - corner.y) + Math.abs(corner.speedX) + Math.abs(corner.speedY) > 0.2) {
      moving = true;
    } else {
      corner.x = corner.homeX;
      corner.y = corner.homeY;
    }
  }
  drawDiamond();
  settling = moving;
  if (moving) {
    requestAnimationFrame(settle);
  }
}

diamondCanvas.addEventListener("pointermove", function (event) {
  mouse = toCanvas(event);
  if (dragged) {
    dragged.x = mouse.x;
    dragged.y = mouse.y;
  }
  diamondCanvas.style.cursor = dragged || closestCorner() ? "grab" : "default";
  drawDiamond();
});

diamondCanvas.addEventListener("pointerdown", function (event) {
  mouse = toCanvas(event);
  dragged = closestCorner();
  if (dragged) {
    diamondCanvas.setPointerCapture(event.pointerId);
  }
});

function release() {
  dragged = null;
  if (!settling) {
    settling = true;
    settle();
  }
}

diamondCanvas.addEventListener("pointerup", release);
diamondCanvas.addEventListener("pointercancel", release);

diamondCanvas.addEventListener("pointerleave", function () {
  mouse = null;
  drawDiamond();
});

colourSlider.addEventListener("input", drawDiamond);

drawDiamond();
