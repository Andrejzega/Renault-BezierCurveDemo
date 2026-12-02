// Traced in GIMP from img/twingo/twingo-original.jpg (see img/twingo/twingo.xcf).
const CAR_SHAPES = [
  {
    style: "paint",
    closed: true,
    start: [106, 100],
    curves: [
      [132, 85, 173, 82, 214, 77],
      [255, 72, 315, 73, 352, 73],
      [389, 73, 414, 74, 436, 76],
      [458, 78, 485, 87, 485, 87],
      [485, 87, 532, 117, 556, 134],
      [580, 151, 629, 186, 629, 186],
      [629, 186, 648, 197, 661, 205],
      [674, 214, 692, 227, 706, 238],
      [720, 248, 735, 255, 744, 268],
      [753, 281, 757, 300, 760, 317],
      [763, 334, 764, 354, 764, 371],
      [763, 388, 759, 419, 759, 419],
      [759, 419, 758, 446, 724, 455],
      [690, 464, 615, 467, 556, 472],
      [497, 476, 371, 483, 371, 483],
      [371, 483, 363, 426, 352, 401],
      [341, 376, 319, 342, 304, 335],
      [289, 328, 270, 341, 261, 356],
      [252, 371, 250, 426, 250, 426],
      [250, 426, 190, 404, 166, 395],
      [142, 386, 103, 371, 103, 371],
      [103, 371, 102, 320, 95, 302],
      [89, 284, 75, 265, 65, 262],
      [56, 258, 39, 282, 39, 282],
      [39, 282, 34, 253, 38, 233],
      [41, 213, 47, 186, 58, 164],
      [69, 142, 80, 114, 106, 100],
    ],
  },
  {
    style: "glass",
    closed: true,
    start: [245, 99],
    curves: [
      [245, 99, 314, 91, 352, 90],
      [390, 89, 473, 93, 473, 93],
      [473, 93, 524, 121, 550, 137],
      [576, 153, 629, 190, 629, 190],
      [629, 190, 525, 195, 472, 198],
      [419, 202, 309, 210, 309, 210],
      [309, 210, 291, 180, 280, 161],
      [269, 142, 245, 99, 245, 99],
    ],
  },
  {
    style: "glass",
    closed: true,
    start: [98, 185],
    curves: [
      [98, 185, 105, 132, 118, 118],
      [131, 104, 153, 102, 173, 100],
      [193, 97, 239, 103, 239, 103],
      [239, 103, 259, 147, 265, 167],
      [271, 187, 273, 226, 273, 226],
      [273, 226, 243, 220, 214, 215],
      [185, 210, 119, 201, 100, 196],
      [81, 191, 98, 185, 98, 185],
    ],
  },
  {
    style: "lamp",
    closed: true,
    start: [399, 323],
    curves: [
      [399, 323, 405, 293, 413, 286],
      [421, 278, 433, 277, 446, 277],
      [458, 278, 478, 282, 486, 289],
      [495, 297, 496, 322, 496, 322],
      [496, 322, 498, 338, 490, 342],
      [482, 346, 461, 347, 447, 347],
      [433, 347, 415, 346, 407, 342],
      [399, 338, 399, 323, 399, 323],
    ],
  },
  {
    style: "lamp",
    closed: true,
    start: [698, 262],
    curves: [
      [698, 262, 710, 249, 718, 250],
      [726, 250, 737, 256, 743, 264],
      [749, 273, 753, 300, 753, 300],
      [753, 300, 747, 313, 742, 316],
      [737, 318, 728, 320, 722, 316],
      [716, 312, 710, 301, 706, 292],
      [702, 283, 698, 262, 698, 262],
    ],
  },
  {
    style: "paint",
    closed: true,
    start: [196, 192],
    curves: [
      [198, 186, 206, 178, 212, 175],
      [218, 173, 227, 173, 232, 179],
      [237, 185, 239, 214, 239, 214],
      [239, 214, 257, 223, 257, 223],
      [257, 223, 224, 224, 214, 222],
      [204, 220, 200, 215, 197, 210],
      [194, 205, 194, 198, 196, 192],
    ],
  },
  {
    style: "glass",
    closed: true,
    start: [432, 372],
    curves: [
      [440, 372, 455, 385, 456, 395],
      [458, 405, 450, 426, 443, 431],
      [437, 436, 422, 431, 417, 425],
      [411, 419, 407, 404, 410, 395],
      [412, 386, 425, 372, 432, 372],
    ],
  },
  {
    style: "line",
    closed: false,
    start: [314, 215],
    curves: [
      [314, 215, 313, 230, 343, 232],
      [373, 233, 443, 229, 496, 225],
      [549, 221, 662, 208, 662, 208],
    ],
  },
  {
    style: "line",
    closed: false,
    start: [518, 335],
    curves: [
      [518, 335, 699, 313, 699, 313],
    ],
  },
  {
    style: "line",
    closed: false,
    start: [443, 454],
    curves: [
      [443, 454, 552, 442, 604, 433],
      [656, 424, 756, 400, 756, 400],
    ],
  },
];

const CAR_WHEELS = [
  [308, 431, 53, 97, -0.06],
  [76, 338, 38, 71, -0.05],
];

const carCanvas = document.getElementById("car-canvas");
const carCtx = carCanvas.getContext("2d");
const colourSlider = document.getElementById("car-colour");

const HOVER_RADIUS = 130;
const GRAB_RADIUS = 30;

function makePoint(x, y) {
  return { x: x, y: y, homeX: x, homeY: y, speedX: 0, speedY: 0, anchor: null };
}

// Each curve gets its own control points; the end of one curve is the start of the next.
const carPoints = [];
for (const shape of CAR_SHAPES) {
  shape.start = makePoint(shape.start[0], shape.start[1]);
  carPoints.push(shape.start);

  let previous = shape.start;
  shape.curves = shape.curves.map(function (c, i) {
    const last = shape.closed && i === shape.curves.length - 1;
    const end = last ? shape.start : makePoint(c[4], c[5]);
    const curve = { cp1: makePoint(c[0], c[1]), cp2: makePoint(c[2], c[3]), end: end };
    curve.cp1.anchor = previous;
    curve.cp2.anchor = end;
    carPoints.push(curve.cp1, curve.cp2);
    if (!last) {
      carPoints.push(end);
    }
    previous = end;
    return curve;
  });
}

let mouse = null;
let dragged = null;
let settling = false;

function shapePath(shape) {
  carCtx.beginPath();
  carCtx.moveTo(shape.start.x, shape.start.y);
  for (const c of shape.curves) {
    carCtx.bezierCurveTo(c.cp1.x, c.cp1.y, c.cp2.x, c.cp2.y, c.end.x, c.end.y);
  }
}

function drawWheels() {
  for (const [x, y, rx, ry, tilt] of CAR_WHEELS) {
    carCtx.beginPath();
    carCtx.ellipse(x, y, rx, ry, tilt, 0, Math.PI * 2);
    carCtx.fillStyle = "#1a1a1a";
    carCtx.fill();
    carCtx.stroke();
    carCtx.beginPath();
    carCtx.ellipse(x, y, rx * 0.6, ry * 0.6, tilt, 0, Math.PI * 2);
    carCtx.stroke();
  }
}

function fillFor(style) {
  if (style === "paint") {
    return "hsl(" + colourSlider.value + ", 55%, 38%)";
  }
  if (style === "glass") {
    return "#0c0c0c";
  }
  if (style === "lamp") {
    return "#2a2a2a";
  }
  return null;
}

function distanceToMouse(point) {
  return Math.hypot(point.x - mouse.x, point.y - mouse.y);
}

function drawPoints() {
  for (const point of carPoints) {
    const distance = mouse ? distanceToMouse(point) : Infinity;
    const opacity = point === dragged ? 1 : 1 - distance / HOVER_RADIUS;
    if (opacity <= 0) {
      continue;
    }
    carCtx.globalAlpha = opacity;
    carCtx.beginPath();
    if (point.anchor) {
      carCtx.moveTo(point.anchor.x, point.anchor.y);
      carCtx.lineTo(point.x, point.y);
      carCtx.lineWidth = 2;
      carCtx.stroke();
      carCtx.beginPath();
      carCtx.arc(point.x, point.y, 8, 0, Math.PI * 2);
      carCtx.lineWidth = 3;
      carCtx.stroke();
    } else {
      carCtx.arc(point.x, point.y, 10, 0, Math.PI * 2);
      carCtx.fillStyle = "white";
      carCtx.fill();
    }
  }
  carCtx.globalAlpha = 1;
}

function drawCar() {
  carCtx.clearRect(0, 0, carCanvas.width, carCanvas.height);
  carCtx.strokeStyle = "#f4f4f2";
  carCtx.lineWidth = 3;
  drawWheels();

  for (const shape of CAR_SHAPES) {
    shapePath(shape);
    const fill = fillFor(shape.style);
    if (fill) {
      carCtx.closePath();
      carCtx.fillStyle = fill;
      carCtx.fill();
    }
    carCtx.lineWidth = shape.style === "lamp" ? 8 : 3;
    carCtx.stroke();
  }

  drawPoints();
}

function toCanvas(event) {
  const box = carCanvas.getBoundingClientRect();
  return {
    x: (event.clientX - box.left) * (carCanvas.width / box.width),
    y: (event.clientY - box.top) * (carCanvas.height / box.height),
  };
}

function closestPoint() {
  let best = null;
  let bestDistance = GRAB_RADIUS;
  for (const point of carPoints) {
    const distance = distanceToMouse(point);
    if (distance < bestDistance) {
      best = point;
      bestDistance = distance;
    }
  }
  return best;
}

// A spring pulls every point back home and overshoots a little, so it bounces.
function settle() {
  let moving = false;
  for (const point of carPoints) {
    if (point === dragged) {
      continue;
    }
    point.speedX = (point.speedX + (point.homeX - point.x) * 0.12) * 0.82;
    point.speedY = (point.speedY + (point.homeY - point.y) * 0.12) * 0.82;
    point.x += point.speedX;
    point.y += point.speedY;
    if (Math.abs(point.homeX - point.x) + Math.abs(point.homeY - point.y) + Math.abs(point.speedX) + Math.abs(point.speedY) > 0.2) {
      moving = true;
    } else {
      point.x = point.homeX;
      point.y = point.homeY;
    }
  }
  drawCar();
  settling = moving;
  if (moving) {
    requestAnimationFrame(settle);
  }
}

carCanvas.addEventListener("pointermove", function (event) {
  mouse = toCanvas(event);
  if (dragged) {
    dragged.x = mouse.x;
    dragged.y = mouse.y;
  }
  carCanvas.style.cursor = dragged || closestPoint() ? "grab" : "default";
  drawCar();
});

carCanvas.addEventListener("pointerdown", function (event) {
  mouse = toCanvas(event);
  dragged = closestPoint();
  if (dragged) {
    carCanvas.setPointerCapture(event.pointerId);
  }
});

function release() {
  dragged = null;
  if (!settling) {
    settling = true;
    settle();
  }
}

carCanvas.addEventListener("pointerup", release);
carCanvas.addEventListener("pointercancel", release);

carCanvas.addEventListener("pointerleave", function () {
  mouse = null;
  drawCar();
});

colourSlider.addEventListener("input", drawCar);

drawCar();
