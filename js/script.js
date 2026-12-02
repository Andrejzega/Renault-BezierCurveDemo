const CONFIG = {
  lineColor: "white",
  lineWidth: 4,
  pointColor: "#aaaaaa",
  handleColor: "#aaaaaa",
  guideColor: "#4a4a4a",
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
  return { a: a, b: b, c: c, d: d, e: e, tip: tip };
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


function drawLine(points, color, dashed) {
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }
  if (dashed) {
    ctx.setLineDash([6, 6]);
  } else {
    ctx.setLineDash([]);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.stroke();
}

function drawDot(point, size, color) {
  ctx.beginPath();
  ctx.arc(point.x, point.y, size / 2, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

function drawRing(point, size, color) {
  ctx.beginPath();
  ctx.arc(point.x, point.y, size / 2, 0, Math.PI * 2);
  ctx.setLineDash([]);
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

    if (t < 1) {
      drawLine([curve.p0, curve.p1, curve.p2, curve.p3], CONFIG.guideColor, true);
      drawLine([s.a, s.b, s.c], CONFIG.guideColor, false);
      drawLine([s.d, s.e], CONFIG.guideColor, false);
      drawLine([curve.p0, s.a], CONFIG.handleColor, false);
      drawLine([s.tip, s.d], CONFIG.handleColor, false);
      drawDot(s.a, 6, CONFIG.handleColor);
      drawDot(s.d, 6, CONFIG.handleColor);
    }

    ctx.beginPath();
    ctx.moveTo(curve.p0.x, curve.p0.y);
    ctx.bezierCurveTo(s.a.x, s.a.y, s.d.x, s.d.y, s.tip.x, s.tip.y);
    ctx.setLineDash([]);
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
