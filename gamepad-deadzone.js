function applyDeadzone(x, y, { inner = 0.1, outer = 1.0, mode = "radial" } = {}) {
  const scale = (v) => (Math.min(v, outer) - inner) / (outer - inner);

  if (mode === "axial") {
    const axis = (v) => (Math.abs(v) < inner ? 0 : Math.sign(v) * scale(Math.abs(v)));
    return { x: axis(x), y: axis(y) };
  }

  // radial: judge the distance from center, keep the direction
  const m = Math.hypot(x, y);
  if (m === 0 || m < inner) return { x: 0, y: 0 };
  const s = scale(m) / m;
  return { x: x * s, y: y * s };
}
module.exports = applyDeadzone;
