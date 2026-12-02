// Original stone-and-bronze records for the desert rooms. These images tell
// the city's solar history; they do not encode a second set of puzzle controls.
const TAU = Math.PI * 2;
const loop = (x, y, r, start = 0, end = TAU, count = 32) =>
  Array.from({ length: count + 1 }, (_, i) => {
    const a = start + ((end - start) * i) / count;
    return [x + Math.cos(a) * r, y + Math.sin(a) * r];
  });

// Extrusion caps and side walls must share the same contour. Earcut removes
// collinear cap vertices; remove them here too, before constructing the sides.
function cleanContour(points) {
  let result = points;
  for (;;) {
    const next = result.filter((b, i) => {
      const a = result[(i + result.length - 1) % result.length],
        c = result[(i + 1) % result.length],
        ax = b[0] - a[0],
        ay = b[1] - a[1],
        bx = c[0] - b[0],
        by = c[1] - b[1];
      return (
        Math.abs(ax * by - ay * bx) >
          1e-5 * Math.hypot(ax, ay) * Math.hypot(bx, by) ||
        ax * bx + ay * by < 0
      );
    });
    if (next.length === result.length) return result;
    result = next;
  }
}

function stroke(points, width) {
  const normals = points.slice(1).map((b, i) => {
    const a = points[i],
      dx = b[0] - a[0],
      dy = b[1] - a[1],
      d = Math.hypot(dx, dy);
    return [-dy / d, dx / d];
  });
  const edge = (sign) =>
    points.map((p, i) => {
      const a = normals[Math.max(0, i - 1)],
        b = normals[Math.min(i, normals.length - 1)];
      const x = a[0] + b[0],
        y = a[1] + b[1],
        d = x * b[0] + y * b[1];
      return [
        p[0] + (sign * width * x) / (2 * d),
        p[1] + (sign * width * y) / (2 * d),
      ];
    });
  return [...edge(1), ...edge(-1).reverse()];
}

export function solarRecordPlan(stage, panel = 0) {
  const pieces = [];
  const polygon = (points, stone = false, holes = []) =>
    pieces.push({
      points: cleanContour(points),
      holes: holes.map(cleanContour),
      stone,
    });
  const line = (points, width = 0.055) => polygon(stroke(points, width));
  const ring = (x, y, r, width = 0.055, count = 32) =>
    polygon(loop(x, y, r, 0, TAU, count).slice(0, -1), false, [
      loop(x, y, r - width, 0, TAU, count).slice(0, -1),
    ]);
  const disk = (x, y, r) =>
    polygon(loop(x, y, r, 0, TAU, 24).slice(0, -1), true);
  const sun = (x, y, r, rays = 12) => {
    disk(x, y, r);
    for (let i = 0; i < rays; i++) {
      const a = (i * TAU) / rays,
        c = Math.cos(a),
        s = Math.sin(a),
        w = 0.035;
      polygon([
        [x + c * (r + 0.08) - s * w, y + s * (r + 0.08) + c * w],
        [x + c * (r + 0.08) + s * w, y + s * (r + 0.08) - c * w],
        [x + c * (r + 0.29), y + s * (r + 0.29)],
      ]);
    }
  };
  const diamond = (x, y, r) =>
    polygon([
      [x, y + r],
      [x + r, y],
      [x, y - r],
      [x - r, y],
    ]);
  // Bonded lower registers and small maker's notches ground the pictorial field.
  line(
    [
      [-0.91, -1.17],
      [0.91, -1.17],
    ],
    0.065,
  );
  for (let i = 0; i < 3 + (panel % 3); i++)
    diamond((i - (2 + (panel % 3)) / 2) * 0.19, -1.34, 0.035);
  switch (stage) {
    case 0: // Balanced portals beneath the city's sun.
      sun(0, 0.72, 0.23);
      for (const sign of [-1, 1]) {
        polygon(
          [
            [sign * 0.27, -0.93],
            [sign * 0.74, -0.93],
            [sign * 0.67, 0.2],
            [sign * 0.38, 0.2],
          ],
          true,
        );
        line(
          [
            [sign * 0.78, -0.99],
            [sign * 0.23, -0.99],
          ],
          0.065,
        );
      }
      line(
        [
          [-0.23, -0.42],
          [0, -0.12],
          [0.23, -0.42],
        ],
        0.065,
      );
      break;
    case 1: // The first sunlight rises through a stepped eastern horizon.
      sun(((panel % 3) - 1) * 0.13, 0.42, 0.35, 10);
      line(
        [
          [-0.87, -0.28],
          [-0.57, -0.28],
          [-0.57, -0.51],
          [0.15, -0.51],
          [0.15, -0.74],
          [0.87, -0.74],
        ],
        0.09,
      );
      line([
        [-0.87, -0.88],
        [-0.25, -0.88],
        [-0.25, -0.99],
        [0.87, -0.99],
      ]);
      break;
    case 2: // Three aqueduct arches carry a bronze water register.
      for (const x of [-0.59, 0, 0.59]) {
        line(
          [
            [x - 0.23, -0.48],
            [x - 0.23, 0.18],
            ...loop(x, 0.18, 0.23, Math.PI, 0, 12).slice(1),
            [x + 0.23, -0.48],
          ],
          0.065,
        );
      }
      line(
        [
          [-0.88, 0.55],
          [0.88, 0.55],
        ],
        0.08,
      );
      sun(0, 1.03, 0.11, 8);
      for (const y of [-0.7, -0.93])
        line(
          Array.from({ length: 21 }, (_, i) => [
            i * 0.085 - 0.85,
            y + Math.sin((i * Math.PI) / 5 + panel * 0.5) * 0.055,
          ]),
        );
      break;
    case 3: // Noon rays converge on the reflecting stone.
      sun(0, 0.7, 0.29, 12);
      diamond(0, -0.7, 0.22);
      line([
        [-0.87, -0.95],
        [-0.37, -0.95],
        [-0.37, -0.79],
      ]);
      line([
        [0.87, -0.95],
        [0.37, -0.95],
        [0.37, -0.79],
      ]);
      for (const sign of [-1, 1]) {
        line(
          [
            [sign * 0.73, 0.32],
            [sign * 0.73, -0.08],
            [sign * 0.19, -0.61],
          ],
          0.065,
        );
        line([
          [sign * 0.38, 0.1],
          [sign * 0.12, -0.39],
        ]);
      }
      break;
    case 4: // A page of the ephemeris: celestial arcs and measured stars.
      for (const r of [0.48, 0.78, 1.05])
        line(loop(-0.14, -0.15, r, -0.8, 1.8, 24), 0.045);
      sun(-0.25, -0.22, 0.15, 8);
      for (const [x, y, r] of [
        [0.37, 0.17, 0.09],
        [0.49, 0.66, 0.065],
        [-0.56, 0.92, 0.07],
        [-0.64, -0.74, 0.07],
      ])
        diamond(x, y, r);
      line(
        [
          [-0.83, -0.97],
          [0.72, -0.97],
        ],
        0.045,
      );
      break;
    case 5: // A ray crosses the eastern and western reflecting mounts.
      sun(-0.55, 0.88, 0.15, 8);
      diamond(-0.49, -0.08, 0.17);
      diamond(0.5, -0.66, 0.17);
      line([
        [-0.49, 0.42],
        [-0.49, 0.16],
      ]);
      line(
        [
          [-0.27, -0.13],
          [0.5, -0.4],
          [0.5, 0.74],
        ],
        0.065,
      );
      line(
        [
          [-0.73, -0.32],
          [-0.25, -0.32],
        ],
        0.07,
      );
      line(
        [
          [0.25, -0.91],
          [0.75, -0.91],
        ],
        0.07,
      );
      break;
    case 6: // Sunlight descends into an open well.
      sun(0, 0.79, 0.24, 12);
      for (const x of [-0.47, 0, 0.47])
        line(
          [
            [x, 0.1],
            [x, -0.37],
          ],
          0.055,
        );
      ring(0, -0.68, 0.3, 0.065, 8);
      line(
        [
          [-0.87, -0.26],
          [-0.68, -0.26],
          [-0.68, -0.99],
          [-0.33, -0.99],
        ],
        0.075,
      );
      line(
        [
          [0.87, -0.26],
          [0.68, -0.26],
          [0.68, -0.99],
          [0.33, -0.99],
        ],
        0.075,
      );
      break;
    case 7: // The restored circuit links four stations around the collector.
      ring(0, 0, 0.36, 0.065);
      disk(0, 0, 0.15);
      for (let i = 0; i < 4; i++) {
        const a = Math.PI / 4 + (i * Math.PI) / 2,
          c = Math.cos(a),
          s = Math.sin(a);
        line(
          [
            [c * 0.45, s * 0.45],
            [c * 0.83, s * 0.83],
          ],
          0.065,
        );
        diamond(c * 1.04, s * 1.04, 0.12);
      }
      line(
        [
          [-0.85, 1.1],
          [0.85, 1.1],
        ],
        0.045,
      );
      break;
    case 8: // A sealed burial portal keeps the last light.
      line(
        [
          [-0.74, -0.97],
          [-0.74, 0.47],
          [-0.47, 0.47],
          [-0.47, 0.83],
          [0.47, 0.83],
          [0.47, 0.47],
          [0.74, 0.47],
          [0.74, -0.97],
        ],
        0.075,
      );
      line(
        [
          [-0.4, -0.97],
          [-0.4, 0.22],
          [0, 0.54],
          [0.4, 0.22],
          [0.4, -0.97],
        ],
        0.065,
      );
      sun(0, -0.2, 0.17, 8);
      line(
        [
          [0, -0.69],
          [0, -0.97],
        ],
        0.055,
      );
      break;
  }
  return pieces;
}

export function buildSolarWallRecord(prism, m, stage, niche, panel, frame) {
  const sx = niche.radius * 0.72,
    sy = (niche.top - niche.bottom - 1.5) / 2.8,
    cy = niche.bottom + 0.35 + sy * 1.4,
    point = ([x, y]) => [niche.x + x * sx, cy + y * sy];
  for (const piece of solarRecordPlan(stage, panel))
    prism(
      piece.points.map(point),
      0.08,
      piece.stone ? m.trim : m.metal,
      `solar record ${stage}/${panel}`,
      -0.3,
      frame,
      piece.holes.map((h) => h.map(point)),
      "cut",
    );
}
