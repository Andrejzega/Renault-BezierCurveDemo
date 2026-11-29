// ---------- Settings ----------
const CONFIG = {
  lineColor: "white",
  lineWidth: 4,
  pointColor: "#aaaaaa",  // points the line has passed, and the point it is heading for
  handleColor: "#aaaaaa", // the moving control points and their handles
  guideColor: "#555555",  // the full curve's control points and the construction lines
  pointSize: 10,
  tipHeight: 0.5,         // where the tip of the line sits: 0 = top of the screen, 1 = bottom
  anchorGap: 16,          // space between a picture and the point above or below it
  cornerSharpness: 0.85,  // 0.5 = soft corners, close to 1 = sharp corners
};

const canvas = document.getElementById("curve-canvas");
const ctx = canvas.getContext("2d");


// ---------- Maths ----------

// Returns the point that is a fraction t of the way from point a to point b.
function lerp(a, b, t) {
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
  };
}

// De Casteljau's algorithm for a cubic Bézier curve (points p0, p1, p2, p3).
// We interpolate between neighbouring points three times. The last point
// we get, "tip", is the point on the curve at t.
function splitCurve(curve, t) {
  const a = lerp(curve.p0, curve.p1, t);
  const b = lerp(curve.p1, curve.p2, t);
  const c = lerp(curve.p2, curve.p3, t);
  const d = lerp(a, b, t);
  const e = lerp(b, c, t);
  const tip = lerp(d, e, t);
  // The part of the curve from p0 to tip is a smaller Bézier curve
  // with the control points a and d. It has exactly the same shape.
  return { a: a, b: b, c: c, d: d, e: e, tip: tip };
}

// Makes a curve from start to end. The control points sit straight below
// the start and straight above the end, so the curve always leaves and
// arrives vertically. If start and end line up, the curve is a straight line.
function makeCurve(start, end) {
  const reach = (end.y - start.y) * CONFIG.cornerSharpness;
  return {
    p0: start,
    p1: { x: start.x, y: start.y + reach },
    p2: { x: end.x, y: end.y - reach },
    p3: end,
  };
}

// How much of a curve should be drawn: 0 = nothing, 1 = all of it.
// It depends on where the tip height is between the curve's start and end.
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


// ---------- Reading the page ----------

// The points just above and just below an element, in the middle.
// getBoundingClientRect() gives the element's position on the screen.
function topOf(element) {
  const box = element.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.top - CONFIG.anchorGap };
}

function bottomOf(element) {
  const box = element.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.bottom + CONFIG.anchorGap };
}

// Builds the whole line from the page. Each .curve-row is a stop on the
// timeline and each .curve-anchor is something the line passes through.
// Every anchor is connected to every anchor in the next row, so one anchor
// followed by two makes the line split, and two followed by one rejoins it.
function getCurves() {
  const rows = document.querySelectorAll(".curve-row");
  const curves = [];

  for (let i = 0; i < rows.length; i++) {
    const anchors = rows[i].querySelectorAll(".curve-anchor");

    for (const anchor of anchors) {
      // The line through the picture itself.
      curves.push(makeCurve(topOf(anchor), bottomOf(anchor)));

      // The lines to the next row.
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


// ---------- Drawing helpers ----------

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

// A filled circle on the point. "size" is the circle's width.
function drawDot(point, size, color) {
  ctx.beginPath();
  ctx.arc(point.x, point.y, size / 2, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

// An empty circle on the point.
function drawRing(point, size, color) {
  ctx.beginPath();
  ctx.arc(point.x, point.y, size / 2, 0, Math.PI * 2);
  ctx.setLineDash([]);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.stroke();
}


// ---------- Drawing one frame ----------

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const tipY = canvas.height * CONFIG.tipHeight;
  const curves = getCurves();

  // The start of the line is always shown, so the visitor sees where it begins.
  drawDot(curves[0].p0, CONFIG.pointSize, CONFIG.pointColor);

  for (const curve of curves) {
    const t = getProgress(curve, tipY);

    // The line has not reached this curve yet, so nothing is shown.
    if (t === 0) {
      continue;
    }

    const s = splitCurve(curve, t);

    // While a curve is being drawn, show how De Casteljau works.
    if (t < 1) {
      drawLine([curve.p0, curve.p1, curve.p2, curve.p3], CONFIG.guideColor, true);
      drawLine([s.a, s.b, s.c], CONFIG.guideColor, false);
      drawLine([s.d, s.e], CONFIG.guideColor, false);
      drawLine([curve.p0, s.a], CONFIG.handleColor, false);
      drawLine([s.tip, s.d], CONFIG.handleColor, false);
      drawDot(s.a, 6, CONFIG.handleColor);
      drawDot(s.d, 6, CONFIG.handleColor);
    }

    // The drawn part of the line: from p0 to the tip, with control points a and d.
    ctx.beginPath();
    ctx.moveTo(curve.p0.x, curve.p0.y);
    ctx.bezierCurveTo(s.a.x, s.a.y, s.d.x, s.d.y, s.tip.x, s.tip.y);
    ctx.setLineDash([]);
    ctx.strokeStyle = CONFIG.lineColor;
    ctx.lineWidth = CONFIG.lineWidth;
    ctx.stroke();

    // Passed points are filled. The point the line is heading for is empty.
    drawDot(curve.p0, CONFIG.pointSize, CONFIG.pointColor);
    if (t === 1) {
      drawDot(curve.p3, CONFIG.pointSize, CONFIG.pointColor);
    } else {
      drawRing(curve.p3, CONFIG.pointSize, CONFIG.pointColor);
      drawDot(s.tip, CONFIG.pointSize + 4, CONFIG.lineColor);
    }
  }
}

// Makes the canvas as big as the screen, then draws again.
function resize() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
  draw();
}

window.addEventListener("scroll", draw);
window.addEventListener("resize", resize);
window.addEventListener("load", resize); // the images have loaded, so the layout is final
resize();
