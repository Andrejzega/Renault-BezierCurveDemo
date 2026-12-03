const CONFIG = {
  lineColor: "white",
  lineWidth: 4,
  pointColor: "#aaaaaa",
  pointSize: 10,
  tipHeight: 0.5,
  anchorGap: 16,
  cornerSharpness: 0.85,
};

const canvas = document.getElementById("curve-canvas");
const ctx = canvas.getContext("2d");


function lerp(a, b, t) {
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
  };
}

// De Casteljau's algorithm: tip is the point on the curve at t.
function splitCurve(curve, t) {
  const a = lerp(curve.p0, curve.p1, t);
  const b = lerp(curve.p1, curve.p2, t);
  const c = lerp(curve.p2, curve.p3, t);
  const d = lerp(a, b, t);
  const e = lerp(b, c, t);
  const tip = lerp(d, e, t);
  return { a: a, d: d, tip: tip };
}

function makeCurve(start, end) {
  const reach = (end.y - start.y) * CONFIG.cornerSharpness;
  return {
    p0: start,
    p1: { x: start.x, y: start.y + reach },
    p2: { x: end.x, y: end.y - reach },
    p3: end,
  };
}

function getProgress(curve, tipY) {
  const t = (tipY - curve.p0.y) / (curve.p3.y - curve.p0.y);
  if (t < 0) {
    return 0;
  }
  if (t > 1) {
    return 1;
  }
  return t;
}


function topOf(element) {
  const box = element.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.top - CONFIG.anchorGap };
}

function bottomOf(element) {
  const box = element.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.bottom + CONFIG.anchorGap };
}

function getCurves() {
  const rows = document.querySelectorAll(".curve-row");
  const curves = [];

  for (let i = 0; i < rows.length; i++) {
    const anchors = rows[i].querySelectorAll(".curve-anchor");

    for (const anchor of anchors) {
      curves.push(makeCurve(topOf(anchor), bottomOf(anchor)));

      if (i + 1 < rows.length) {
        const nextAnchors = rows[i + 1].querySelectorAll(".curve-anchor");
        for (const next of nextAnchors) {
          curves.push(makeCurve(bottomOf(anchor), topOf(next)));
        }
      }
    }
  }
  return curves;
}


// An ellipse made of four Bézier curves. 0.5523 is how far the control points reach for a round quarter.
function bezierEllipse(context, x, y, rx, ry, angle) {
  const k = 0.5523;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);

  function at(u, v) {
    return { x: x + u * rx * cos - v * ry * sin, y: y + u * rx * sin + v * ry * cos };
  }

  const quarters = [
    [1, k, k, 1, 0, 1],
    [-k, 1, -1, k, -1, 0],
    [-1, -k, -k, -1, 0, -1],
    [k, -1, 1, -k, 1, 0],
  ];

  const start = at(1, 0);
  context.moveTo(start.x, start.y);
  for (const q of quarters) {
    const c1 = at(q[0], q[1]);
    const c2 = at(q[2], q[3]);
    const end = at(q[4], q[5]);
    context.bezierCurveTo(c1.x, c1.y, c2.x, c2.y, end.x, end.y);
  }
  context.closePath();
}

function drawDot(point, size, color) {
  ctx.beginPath();
  bezierEllipse(ctx, point.x, point.y, size / 2, size / 2, 0);
  ctx.fillStyle = color;
  ctx.fill();
}

function drawRing(point, size, color) {
  ctx.beginPath();
  bezierEllipse(ctx, point.x, point.y, size / 2, size / 2, 0);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.stroke();
}


function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const tipY = canvas.height * CONFIG.tipHeight;
  const curves = getCurves();

  drawDot(curves[0].p0, CONFIG.pointSize, CONFIG.pointColor);

  for (const curve of curves) {
    const t = getProgress(curve, tipY);

    if (t === 0) {
      continue;
    }

    const s = splitCurve(curve, t);

    ctx.beginPath();
    ctx.moveTo(curve.p0.x, curve.p0.y);
    ctx.bezierCurveTo(s.a.x, s.a.y, s.d.x, s.d.y, s.tip.x, s.tip.y);
    ctx.strokeStyle = CONFIG.lineColor;
    ctx.lineWidth = CONFIG.lineWidth;
    ctx.stroke();

    drawDot(curve.p0, CONFIG.pointSize, CONFIG.pointColor);
    if (t === 1) {
      drawDot(curve.p3, CONFIG.pointSize, CONFIG.pointColor);
    } else {
      drawRing(curve.p3, CONFIG.pointSize, CONFIG.pointColor);
      drawDot(s.tip, CONFIG.pointSize + 4, CONFIG.lineColor);
    }
  }
}

function resize() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
  draw();
}

window.addEventListener("scroll", draw);
window.addEventListener("resize", resize);
window.addEventListener("load", resize);
resize();
