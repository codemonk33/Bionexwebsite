/* Isometric drawing helpers. x runs down-right, y runs down-left, z runs up. */
const COS = Math.cos(Math.PI / 6);
export const iso = (x, y, z = 0) => [(x - y) * COS, (x + y) / 2 - z];
const points = (list) =>
  list.map((p) => iso(...p).map((n) => n.toFixed(2)).join(',')).join(' ');

export function add(parent, tag, attributes = {}) {
  const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  parent.append(element);
  return element;
}

// A solid centered on x, y. Mutate its state, then call draw() to move or resize it.
export function box(parent, state, className = '') {
  const group = add(parent, 'g', { class: `solid ${className}` });
  const [left, right, top] = ['left', 'right', 'top'].map((face) => add(group, 'polygon', { class: `face-${face}` }));
  function draw() {
    const { x, y, z = 0, w, d = w, h } = state;
    const [x0, x1, y0, y1, z1] = [x - w / 2, x + w / 2, y - d / 2, y + d / 2, z + h];
    left.setAttribute('points', points([[x0, y1, z1], [x1, y1, z1], [x1, y1, z], [x0, y1, z]]));
    right.setAttribute('points', points([[x1, y0, z1], [x1, y1, z1], [x1, y1, z], [x1, y0, z]]));
    top.setAttribute('points', points([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]));
  }
  draw();
  return { group, state, draw };
}

export const flat = (parent, x, y, size, className) =>
  add(parent, 'polygon', {
    class: className,
    points: points([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x + (a * size) / 2, y + (b * size) / 2])),
  });
// Length counts as 100, so a line can be drawn by moving its dash offset from 100 to 0.
export const line = (parent, list, className) =>
  add(parent, 'polyline', { class: className, points: points(list), pathLength: 100 });
// A circle lying on the floor projects to this ellipse.
export const ring = (parent, radius, className = 'ring') =>
  add(parent, 'ellipse', { class: className, rx: radius * Math.sqrt(1.5), ry: radius * Math.SQRT1_2 });
export function label(parent, x, y, text, anchor = 'middle') {
  const element = add(parent, 'text', { class: 'label', x, y, 'text-anchor': anchor });
  element.textContent = text;
  return element;
}
