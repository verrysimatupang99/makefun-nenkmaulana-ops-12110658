import { circle, ellipse, g, heartPath, line, path, rect } from './svg.ts';
import { palette as p } from './palette.ts';

function card(x: number, y: number, rotate: number, suit: 'heart' | 'club' | 'diamond'): string {
  const mark = suit === 'heart'
    ? path(heartPath(17, 24, 8), { fill: p.chipRed })
    : suit === 'diamond'
      ? path('M 17 10 L 26 24 L 17 38 L 8 24 Z', { fill: p.chipRed })
      : [circle(17, 19, 6, { fill: p.ink }), circle(12, 27, 6, { fill: p.ink }), circle(22, 27, 6, { fill: p.ink }), path('M 17 24 L 17 35', { stroke: p.ink, 'stroke-width': 3, 'stroke-linecap': 'round' })].join('');
  return g({ transform: `translate(${x} ${y}) rotate(${rotate})` }, [
    rect(0, 0, 34, 48, { rx: 4.5, fill: p.card, stroke: p.ink, 'stroke-width': 2.6 }),
    rect(3, 3, 28, 42, { rx: 3, fill: 'none', stroke: p.cardShade, 'stroke-width': 1.2, opacity: 0.8 }),
    mark,
  ].join(''));
}

function chipStack(x: number, y: number, color: string, count: number, centerColor: string): string {
  const pieces: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const yy = y - i * 7;
    pieces.push(rect(x - 18, yy - 5, 36, 8, { fill: color, stroke: p.ink, 'stroke-width': 1.7 }));
    pieces.push(ellipse(x, yy - 5, 18, 6.5, { fill: color, stroke: p.ink, 'stroke-width': 1.7 }));
    pieces.push(line(x - 10, yy - 5, x + 10, yy - 5, { stroke: '#fff7d8', 'stroke-width': 2, opacity: 0.32 }));
  }
  const topY = y - (count - 1) * 7 - 5;
  pieces.push(ellipse(x, topY, 10.5, 3.8, { fill: centerColor, stroke: p.ink, 'stroke-width': 1.2, opacity: 0.95 }));
  pieces.push(circle(x - 3, topY - 0.5, 1.2, { fill: p.ink, opacity: 0.28 }));
  pieces.push(circle(x + 4, topY + 0.5, 1.1, { fill: p.ink, opacity: 0.24 }));
  return pieces.join('');
}

export function drawPokerTable(): string {
  const rimRidges: string[] = [];
  for (let i = 0; i < 32; i += 1) {
    const angle = (i / 32) * Math.PI * 2;
    const x1 = 512 + Math.cos(angle) * 190;
    const y1 = 640 + Math.sin(angle) * 73;
    const x2 = 512 + Math.cos(angle) * 202;
    const y2 = 642 + Math.sin(angle) * 82;
    rimRidges.push(line(x1, y1, x2, y2, { stroke: '#d99b54', 'stroke-width': 2.2, opacity: 0.45 }));
  }
  return g({ filter: 'url(#foodShadow)' }, [
    ellipse(512, 719, 210, 32, { fill: p.shadow, opacity: 0.42 }),
    path('M 334 640 C 352 703 671 703 690 640 L 690 670 C 670 735 354 735 334 670 Z', { fill: '#472716', stroke: p.ink, 'stroke-width': 5, 'stroke-linejoin': 'round' }),
    ellipse(512, 640, 202, 81, { fill: p.tableRim, stroke: p.ink, 'stroke-width': 6 }),
    rimRidges.join(''),
    ellipse(512, 632, 180, 65, { fill: p.feltDark, stroke: '#3b1f10', 'stroke-width': 4 }),
    ellipse(512, 628, 164, 55, { fill: 'url(#feltGrad)', opacity: 0.96 }),
    path('M 357 629 C 443 612 582 612 668 629', { fill: 'none', stroke: '#8be3a8', 'stroke-width': 3.5, 'stroke-linecap': 'round', opacity: 0.23 }),
    path('M 512 620 C 492 601 462 594 431 596 M 512 620 C 534 600 566 594 596 598 M 512 625 C 488 641 455 650 421 647 M 512 625 C 537 642 572 650 607 646', { fill: 'none', stroke: '#b5f0bf', 'stroke-width': 2.4, 'stroke-linecap': 'round', opacity: 0.18 }),
    path('M 374 617 C 439 586 585 583 651 616', { fill: 'none', stroke: '#55d28c', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.28 }),
    card(459, 598, -8, 'heart'),
    card(501, 594, 3, 'club'),
    card(543, 599, 10, 'diamond'),
    chipStack(420, 636, '#df7d32', 5, '#f4c166'),
    chipStack(608, 634, '#5d9f45', 6, '#c7e58b'),
    chipStack(646, 650, '#d84d4a', 3, '#f4d8c6'),
    ellipse(477, 654, 14, 7, { fill: '#f2d66b', stroke: p.ink, 'stroke-width': 2 }),
    path('M 470 653 L 484 653 M 477 648 L 477 658', { stroke: p.ink, 'stroke-width': 1.8, 'stroke-linecap': 'round' }),
  ].join(''));
}

export function drawPokerCommotion(): string {
  return [
    g({ transform: 'translate(438 505) rotate(-19)' }, [
      rect(0, 0, 35, 49, { rx: 5, fill: p.card, stroke: p.ink, 'stroke-width': 2.7 }),
      path(heartPath(17, 24, 8), { fill: p.chipRed }),
    ].join('')),
    line(477, 515, 500, 506, { stroke: '#ffeaa1', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.76 }),
    line(474, 534, 501, 537, { stroke: '#ffeaa1', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.58 }),
    line(456, 486, 469, 464, { stroke: '#ffeaa1', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.52 }),
    circle(632, 565, 5, { fill: p.chipRed, stroke: p.ink, 'stroke-width': 1.6 }),
    circle(649, 554, 4.5, { fill: p.chipBlue, stroke: p.ink, 'stroke-width': 1.5 }),
    circle(620, 547, 4, { fill: p.chipCream, stroke: p.ink, 'stroke-width': 1.4 }),
  ].join('');
}
