export type Attrs = Record<string, string | number | undefined>;

export function attrs(values: Attrs): string {
  return Object.entries(values)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => ` ${key}="${String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;')}"`)
    .join('');
}

export function el(tag: string, values: Attrs = {}, content = ''): string {
  const attrText = attrs(values);
  if (!content) return `<${tag}${attrText}/>`;
  return `<${tag}${attrText}>${content}</${tag}>`;
}

export function g(values: Attrs, content: string): string {
  return el('g', values, content);
}

export function path(d: string, values: Attrs = {}): string {
  return el('path', { d, ...values });
}

export function rect(x: number, y: number, width: number, height: number, values: Attrs = {}): string {
  return el('rect', { x, y, width, height, ...values });
}

export function circle(cx: number, cy: number, r: number, values: Attrs = {}): string {
  return el('circle', { cx, cy, r, ...values });
}

export function ellipse(cx: number, cy: number, rx: number, ry: number, values: Attrs = {}): string {
  return el('ellipse', { cx, cy, rx, ry, ...values });
}

export function line(x1: number, y1: number, x2: number, y2: number, values: Attrs = {}): string {
  return el('line', { x1, y1, x2, y2, ...values });
}

export function polygon(points: string, values: Attrs = {}): string {
  return el('polygon', { points, ...values });
}

export function roundedCapsulePath(x: number, y: number, width: number, height: number): string {
  const r = width / 2;
  return [
    `M ${x + r} ${y}`,
    `C ${x + width * 0.82} ${y + height * 0.02} ${x + width} ${y + height * 0.12} ${x + width} ${y + r}`,
    `L ${x + width} ${y + height - r}`,
    `C ${x + width} ${y + height * 0.91} ${x + width * 0.78} ${y + height} ${x + r} ${y + height}`,
    `C ${x + width * 0.2} ${y + height} ${x} ${y + height * 0.9} ${x} ${y + height - r}`,
    `L ${x} ${y + r}`,
    `C ${x} ${y + height * 0.11} ${x + width * 0.18} ${y + height * 0.02} ${x + r} ${y}`,
    'Z',
  ].join(' ');
}

export function heartPath(cx: number, cy: number, size: number): string {
  const s = size;
  return `M ${cx} ${cy + s * 0.45} C ${cx - s * 1.15} ${cy - s * 0.35} ${cx - s * 0.58} ${cy - s * 1.1} ${cx} ${cy - s * 0.35} C ${cx + s * 0.58} ${cy - s * 1.1} ${cx + s * 1.15} ${cy - s * 0.35} ${cx} ${cy + s * 0.45} Z`;
}

export function starPath(cx: number, cy: number, outer: number, inner: number, points = 5): string {
  const coords: string[] = [];
  for (let i = 0; i < points * 2; i += 1) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = -Math.PI / 2 + (i * Math.PI) / points;
    coords.push(`${cx + Math.cos(angle) * radius},${cy + Math.sin(angle) * radius}`);
  }
  return `M ${coords.join(' L ')} Z`;
}

export function svgDocument(width: number, height: number, defs: string, content: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs>${defs}</defs>${content}</svg>\n`;
}
