import { circle, ellipse, g, heartPath, line, path, polygon, rect, roundedCapsulePath, starPath } from './svg.ts';
import { palette as p } from './palette.ts';

const inkStroke = { stroke: p.ink, 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' };

function eyes(cx: number, cy: number, gap: number, size: number, lookX: number, lookY: number, alarm = 0): string {
  const eye = (x: number) => [
    ellipse(x, cy, size * 0.72, size + alarm, { fill: '#fffdf1', stroke: p.ink, 'stroke-width': 3 }),
    circle(x + lookX, cy + lookY, size * 0.29, { fill: p.ink }),
    circle(x + lookX - size * 0.08, cy + lookY - size * 0.1, size * 0.08, { fill: '#ffffff' }),
  ].join('');
  return eye(cx - gap / 2) + eye(cx + gap / 2);
}

function sweatDrop(x: number, y: number, scale = 1): string {
  const s = scale;
  return [
    path(`M ${x} ${y} C ${x + 8 * s} ${y + 9 * s} ${x + 9 * s} ${y + 17 * s} ${x} ${y + 18 * s} C ${x - 9 * s} ${y + 17 * s} ${x - 8 * s} ${y + 9 * s} ${x} ${y} Z`, {
      fill: '#9feaff', stroke: '#d9fbff', 'stroke-width': 1.7, opacity: 0.92,
    }),
    circle(x - 2.5 * scale, y + 10 * scale, 1.8 * scale, { fill: '#ffffff', opacity: 0.75 }),
  ].join('');
}

function mouth(kind: 'o' | 'grimace' | 'flat' | 'smirk', cx: number, cy: number, scale = 1): string {
  if (kind === 'o') {
    return ellipse(cx, cy, 8 * scale, 11 * scale, { fill: '#241119', stroke: p.ink, 'stroke-width': 3 });
  }
  if (kind === 'grimace') {
    return path(`M ${cx - 15 * scale} ${cy} Q ${cx} ${cy - 9 * scale} ${cx + 15 * scale} ${cy}`, {
      fill: 'none', stroke: p.ink, 'stroke-width': 4, 'stroke-linecap': 'round',
    }) + line(cx - 8 * scale, cy - 2 * scale, cx - 8 * scale, cy + 4 * scale, { stroke: '#fff2d5', 'stroke-width': 2 }) + line(cx + 5 * scale, cy - 3 * scale, cx + 5 * scale, cy + 4 * scale, { stroke: '#fff2d5', 'stroke-width': 2 });
  }
  if (kind === 'smirk') {
    return path(`M ${cx - 12 * scale} ${cy} Q ${cx + 2 * scale} ${cy + 8 * scale} ${cx + 17 * scale} ${cy - 3 * scale}`, {
      fill: 'none', stroke: p.ink, 'stroke-width': 4, 'stroke-linecap': 'round',
    });
  }
  return line(cx - 12 * scale, cy, cx + 12 * scale, cy, { stroke: p.ink, 'stroke-width': 4, 'stroke-linecap': 'round' });
}

function pickleBody(options: {
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
  pose: 'cards' | 'dealer' | 'cheat' | 'front';
  expression: 'o' | 'grimace' | 'smirk';
}): string {
  const { x, y, pose, expression } = options;
  const rotate = options.rotate ?? 0;
  const scale = options.scale ?? 1;
  const bodyMarks = [
    circle(-16, -122, 4, { fill: p.pickleBump, opacity: 0.85 }),
    circle(12, -112, 3.4, { fill: p.pickleBump, opacity: 0.8 }),
    circle(-18, -78, 3.2, { fill: p.pickleBump, opacity: 0.72 }),
    circle(16, -61, 4.3, { fill: p.pickleBump, opacity: 0.75 }),
    circle(-4, -35, 3.2, { fill: p.pickleBump, opacity: 0.7 }),
    path('M -15 -133 C -25 -111 -25 -49 -12 -12', { fill: 'none', stroke: p.pickleLight, 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.42 }),
    path('M 20 -130 C 27 -101 27 -47 15 -14', { fill: 'none', stroke: '#ffe38a', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.58 }),
  ].join('');

  let poseMarkup = '';
  if (pose === 'cards') {
    poseMarkup = [
      path('M -23 -72 C -56 -67 -72 -55 -83 -39', { fill: 'none', stroke: p.pickleDark, 'stroke-width': 10, 'stroke-linecap': 'round' }),
      circle(-84, -38, 8, { fill: p.pickleLight, stroke: p.ink, 'stroke-width': 3 }),
      path('M 22 -74 C 48 -65 54 -51 62 -39', { fill: 'none', stroke: p.pickleDark, 'stroke-width': 10, 'stroke-linecap': 'round' }),
      circle(63, -38, 8, { fill: p.pickleLight, stroke: p.ink, 'stroke-width': 3 }),
      g({ transform: 'translate(-89 -67) rotate(-16)' }, [
        rect(-3, 0, 31, 45, { rx: 4, fill: p.card, stroke: p.ink, 'stroke-width': 2.5 }),
        path(heartPath(12, 19, 7), { fill: p.chipRed }),
      ].join('')),
      g({ transform: 'translate(-68 -72) rotate(-4)' }, [
        rect(-3, 0, 31, 45, { rx: 4, fill: p.card, stroke: p.ink, 'stroke-width': 2.5 }),
        circle(12, 18, 6, { fill: p.ink }),
      ].join('')),
      g({ transform: 'translate(-48 -68) rotate(10)' }, [
        rect(-3, 0, 31, 45, { rx: 4, fill: p.card, stroke: p.ink, 'stroke-width': 2.5 }),
        path('M 12 8 L 20 20 L 12 32 L 4 20 Z', { fill: p.chipRed }),
      ].join('')),
      sweatDrop(28, -141, 0.88),
    ].join('');
  } else if (pose === 'dealer') {
    poseMarkup = [
      path('M -22 -72 C -48 -60 -60 -44 -69 -23', { fill: 'none', stroke: p.pickleDark, 'stroke-width': 10, 'stroke-linecap': 'round' }),
      circle(-70, -22, 8, { fill: p.pickleLight, stroke: p.ink, 'stroke-width': 3 }),
      path('M 22 -76 C 54 -79 76 -68 96 -55', { fill: 'none', stroke: p.pickleDark, 'stroke-width': 10, 'stroke-linecap': 'round' }),
      circle(97, -54, 8, { fill: p.pickleLight, stroke: p.ink, 'stroke-width': 3 }),
      g({ transform: 'translate(91 -72) rotate(19)' }, [
        rect(0, 0, 31, 44, { rx: 4, fill: p.card, stroke: p.ink, 'stroke-width': 2.4 }),
        circle(15, 18, 6, { fill: p.chipRed }),
      ].join('')),
      path('M -17 -141 Q 0 -151 18 -141 L 13 -132 Q 0 -139 -13 -132 Z', { fill: '#204b69', stroke: p.ink, 'stroke-width': 3 }),
      sweatDrop(-30, -137, 0.78),
    ].join('');
  } else if (pose === 'cheat') {
    poseMarkup = [
      path('M -23 -73 C -49 -69 -59 -49 -64 -31', { fill: 'none', stroke: p.pickleDark, 'stroke-width': 10, 'stroke-linecap': 'round' }),
      circle(-65, -30, 8, { fill: p.pickleLight, stroke: p.ink, 'stroke-width': 3 }),
      path('M 22 -76 C 41 -82 46 -96 36 -110', { fill: 'none', stroke: p.pickleDark, 'stroke-width': 10, 'stroke-linecap': 'round' }),
      g({ transform: 'translate(-64 -136) rotate(-22)' }, [
        rect(0, 0, 28, 41, { rx: 4, fill: p.card, stroke: p.ink, 'stroke-width': 2.4 }),
        path(heartPath(14, 18, 6), { fill: p.chipRed }),
      ].join('')),
      circle(-34, -115, 8, { fill: p.pickleLight, stroke: p.ink, 'stroke-width': 3 }),
      path('M 31 -145 C 43 -154 50 -142 41 -134', { fill: '#9feaff', stroke: '#d9fbff', 'stroke-width': 2, opacity: 0.9 }),
    ].join('');
  } else {
    poseMarkup = [
      path('M -22 -70 C -50 -91 -66 -124 -73 -156', { fill: 'none', stroke: p.pickleDark, 'stroke-width': 12, 'stroke-linecap': 'round' }),
      path('M -22 -70 C -50 -91 -66 -124 -73 -156', { fill: 'none', stroke: '#77c761', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.92 }),
      circle(-74, -159, 9.5, { fill: p.pickleLight, stroke: p.ink, 'stroke-width': 3 }),
      path('M 22 -70 C 50 -91 66 -124 73 -156', { fill: 'none', stroke: p.pickleDark, 'stroke-width': 12, 'stroke-linecap': 'round' }),
      path('M 22 -70 C 50 -91 66 -124 73 -156', { fill: 'none', stroke: '#77c761', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.92 }),
      circle(74, -159, 9.5, { fill: p.pickleLight, stroke: p.ink, 'stroke-width': 3 }),
      line(-19, -3, -23, 20, { stroke: p.pickleDark, 'stroke-width': 9, 'stroke-linecap': 'round' }),
      line(19, -3, 23, 20, { stroke: p.pickleDark, 'stroke-width': 9, 'stroke-linecap': 'round' }),
      sweatDrop(28, -139, 0.82),
    ].join('');
  }

  const face = [
    eyes(0, -105, 27, 9.2, 3.5, 2.3, expression === 'o' ? 1.5 : 0),
    expression === 'grimace'
      ? path('M -20 -123 L -7 -119 M 7 -119 L 21 -124', { fill: 'none', stroke: p.ink, 'stroke-width': 4, 'stroke-linecap': 'round' })
      : '',
    mouth(expression, 2, -82, expression === 'o' ? 0.92 : 1),
  ].join('');

  return g({ transform: `translate(${x} ${y}) rotate(${rotate}) scale(${scale})`, filter: 'url(#foodShadow)' }, [
    ellipse(0, 3, 38, 11, { fill: p.shadow, opacity: 0.38 }),
    path(roundedCapsulePath(-29, -143, 58, 146), { fill: 'url(#pickleGrad)', ...inkStroke }),
    bodyMarks,
    poseMarkup,
    face,
  ].join(''));
}

export function drawRearPicklePlayers(): string {
  return [
    pickleBody({ x: 354, y: 652, rotate: -8, scale: 1.05, pose: 'cards', expression: 'o' }),
    pickleBody({ x: 515, y: 608, rotate: 2, scale: 0.98, pose: 'dealer', expression: 'grimace' }),
    pickleBody({ x: 675, y: 650, rotate: 9, scale: 1.03, pose: 'cheat', expression: 'grimace' }),
  ].join('');
}

export function drawFrontPicklePlayer(): string {
  return pickleBody({ x: 505, y: 749, rotate: -2, scale: 1.04, pose: 'front', expression: 'o' });
}

export function drawMilkGuard(): string {
  return g({ transform: 'translate(795 755)', filter: 'url(#foodShadow)' }, [
    ellipse(0, 7, 70, 17, { fill: p.shadow, opacity: 0.48 }),
    path('M -55 -164 L -55 -214 L -7 -249 L 54 -215 L 54 -164 Z', { fill: 'url(#milkGrad)', stroke: p.ink, 'stroke-width': 5, 'stroke-linejoin': 'round' }),
    polygon('-7,-249 54,-215 54,-164 10,-183 10,-229', { fill: p.milkShade, opacity: 0.82, stroke: p.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' }),
    rect(-55, -173, 109, 174, { fill: 'url(#milkGrad)', stroke: p.ink, 'stroke-width': 5 }),
    polygon('10,-183 54,-164 54,0 10,0', { fill: '#d5e4e7', opacity: 0.76 }),
    path('M -55 -128 L 54 -128 L 54 -94 L -55 -102 Z', { fill: p.milkBlue, opacity: 0.95 }),
    path('M -5 -80 C -22 -63 -29 -49 -20 -39 C -12 -30 4 -30 12 -39 C 21 -49 12 -64 -5 -80 Z', { fill: p.milkBlue, stroke: p.ink, 'stroke-width': 3, opacity: 0.96 }),
    circle(-11, -50, 4.5, { fill: '#c9f4ff', opacity: 0.88 }),
    path('M -30 -159 L -8 -151 M 8 -151 L 30 -159', { fill: 'none', stroke: p.ink, 'stroke-width': 5, 'stroke-linecap': 'round' }),
    ellipse(-18, -139, 10, 12, { fill: '#fffdf1', stroke: p.ink, 'stroke-width': 3 }),
    ellipse(18, -139, 10, 12, { fill: '#fffdf1', stroke: p.ink, 'stroke-width': 3 }),
    circle(-22, -137, 3.7, { fill: p.ink }),
    circle(14, -137, 3.7, { fill: p.ink }),
    line(-32, -120, 31, -120, { stroke: p.ink, 'stroke-width': 4.5, 'stroke-linecap': 'round' }),
    path('M -42 -221 L 34 -221 L 46 -203 L -53 -203 Z', { fill: p.milkNavy, stroke: p.ink, 'stroke-width': 4, 'stroke-linejoin': 'round' }),
    rect(-36, -241, 69, 25, { rx: 8, fill: p.milkNavy, stroke: p.ink, 'stroke-width': 4 }),
    path(starPath(-1, -203, 10, 4.5), { fill: '#f2c85b', stroke: '#7a521d', 'stroke-width': 1.5 }),
    path('M -52 -108 C -89 -111 -105 -128 -119 -148', { fill: 'none', stroke: p.milkNavy, 'stroke-width': 11, 'stroke-linecap': 'round' }),
    circle(-121, -149, 9, { fill: '#e9f3ef', stroke: p.ink, 'stroke-width': 3 }),
    g({ transform: 'translate(-136 -154) rotate(12)' }, [
      rect(-39, -12, 55, 24, { rx: 9, fill: '#263143', stroke: p.ink, 'stroke-width': 4 }),
      ellipse(-41, 0, 12, 15, { fill: '#ffed91', stroke: p.ink, 'stroke-width': 3 }),
      ellipse(-45, 0, 6, 9, { fill: '#fff9c7' }),
    ].join('')),
    path('M 51 -103 C 74 -100 86 -84 88 -62', { fill: 'none', stroke: p.milkNavy, 'stroke-width': 11, 'stroke-linecap': 'round' }),
    circle(88, -61, 9, { fill: '#e9f3ef', stroke: p.ink, 'stroke-width': 3 }),
    circle(84, -61, 13, { fill: 'none', stroke: '#f3c95d', 'stroke-width': 4 }),
    line(84, -61, 84, -70, { stroke: p.ink, 'stroke-width': 2.4, 'stroke-linecap': 'round' }),
    line(84, -61, 92, -61, { stroke: p.ink, 'stroke-width': 2.4, 'stroke-linecap': 'round' }),
  ].join(''));
}

export function drawFlashlightBeam(): string {
  return g({ style: 'mix-blend-mode:screen' }, [
    polygon('620,594 319,493 292,696 626,631', { fill: p.beam, opacity: 0.18 }),
    polygon('620,594 319,493 292,696 626,631', { fill: 'url(#beamGrad)', opacity: 0.95 }),
    polygon('618,604 386,548 379,643 623,619', { fill: p.beamHot, opacity: 0.28 }),
    ellipse(620, 604, 28, 17, { fill: '#fff7bb', opacity: 0.38, filter: 'url(#smallBlur)' }),
    ellipse(477, 595, 205, 92, { fill: p.beam, opacity: 0.12, filter: 'url(#smallBlur)' }),
  ].join(''));
}

export function drawEggAudience(): string {
  const eggs: string[] = [];
  const xs = [-84, -50, -16, 18, 52, 86];
  for (let i = 0; i < xs.length; i += 1) {
    const x = xs[i];
    const height = i === 2 || i === 3 ? 55 : 49;
    const crack = i === 4 ? path('M -7 -42 L -1 -35 L -6 -29 L 2 -22', { fill: 'none', stroke: '#9f9078', 'stroke-width': 2.2, 'stroke-linecap': 'round' }) : '';
    eggs.push(g({ transform: `translate(${x} ${i % 2 === 0 ? 0 : 3})` }, [
      ellipse(0, -height / 2, 18, height / 2, { fill: 'url(#eggGrad)', stroke: p.ink, 'stroke-width': 3.2 }),
      ellipse(-6, -height * 0.58, 4.4, 5.4, { fill: '#fffdf1', stroke: p.ink, 'stroke-width': 1.4 }),
      ellipse(7, -height * 0.58, 4.4, 5.4, { fill: '#fffdf1', stroke: p.ink, 'stroke-width': 1.4 }),
      circle(-4.5, -height * 0.56, 1.9, { fill: p.ink }),
      circle(8.5, -height * 0.56, 1.9, { fill: p.ink }),
      path(`M -4 ${-height * 0.39} Q 2 ${-height * 0.33} 8 ${-height * 0.39}`, { fill: 'none', stroke: p.ink, 'stroke-width': 2.1, 'stroke-linecap': 'round' }),
      crack,
      path('M -10 -36 Q -4 -42 3 -37', { fill: 'none', stroke: '#fff9e8', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.65 }),
    ].join('')));
  }
  return g({ transform: 'translate(316 313)', filter: 'url(#foodShadow)' }, [
    path('M -118 -22 L -104 -82 L 105 -82 L 118 -22 Z', { fill: '#8798ae', stroke: p.ink, 'stroke-width': 4, opacity: 0.94, 'stroke-linejoin': 'round' }),
    path('M -98 -71 L 96 -71', { stroke: '#c2cedd', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.43 }),
    eggs.join(''),
    path('M -116 -19 L 116 -19 L 104 28 L -104 28 Z', { fill: p.cartonPaper, stroke: p.ink, 'stroke-width': 4, 'stroke-linejoin': 'round' }),
    path('M -104 -10 L 104 -10 M -73 -18 L -78 27 M -36 -18 L -38 28 M 0 -18 L 0 28 M 36 -18 L 38 28 M 73 -18 L 78 27', { fill: 'none', stroke: '#46566d', 'stroke-width': 3, opacity: 0.65 }),
  ].join(''));
}

export function drawButterWitness(): string {
  return g({ transform: 'translate(704 313)', filter: 'url(#foodShadow)' }, [
    ellipse(4, 13, 94, 14, { fill: p.shadow, opacity: 0.34 }),
    rect(-84, -24, 168, 43, { rx: 15, fill: '#b9edf7', opacity: 0.34, stroke: '#d9fbff', 'stroke-width': 3 }),
    polygon('-60,-58 -34,-76 72,-76 50,-58', { fill: '#ffe27a', stroke: p.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }),
    polygon('50,-58 72,-76 75,-39 52,-20', { fill: '#dca839', stroke: p.ink, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }),
    rect(-60, -58, 110, 39, { rx: 5, fill: '#f3ce4f', stroke: p.ink, 'stroke-width': 4 }),
    ellipse(-16, -41, 9, 10, { fill: '#fffdf1', stroke: p.ink, 'stroke-width': 2.6 }),
    ellipse(12, -41, 9, 10, { fill: '#fffdf1', stroke: p.ink, 'stroke-width': 2.6 }),
    circle(-13, -39, 3.1, { fill: p.ink }),
    circle(15, -39, 3.1, { fill: p.ink }),
    line(-2, -27, 12, -27, { stroke: p.ink, 'stroke-width': 3, 'stroke-linecap': 'round' }),
    path('M -78 -25 Q -4 -2 82 -25', { fill: 'none', stroke: '#effdff', 'stroke-width': 5, opacity: 0.48 }),
  ].join(''));
}

export function drawPickleJar(): string {
  return g({ transform: 'translate(222 754)', filter: 'url(#foodShadow)' }, [
    ellipse(3, 10, 72, 15, { fill: p.shadow, opacity: 0.42 }),
    pickleBody({ x: -7, y: -86, rotate: -11, scale: 0.54, pose: 'front', expression: 'o' }),
    ellipse(41, -143, 41, 12, { fill: '#72909c', stroke: p.ink, 'stroke-width': 4, transform: 'rotate(-17 41 -143)' }),
    path('M -51 -124 L -42 -8 Q -39 8 0 8 Q 39 8 42 -8 L 51 -124 Z', { fill: 'url(#glassJar)', stroke: p.ink, 'stroke-width': 5, 'stroke-linejoin': 'round', opacity: 0.94 }),
    ellipse(0, -124, 52, 17, { fill: '#b9fff4', opacity: 0.37, stroke: p.ink, 'stroke-width': 4 }),
    ellipse(0, -104, 43, 11, { fill: p.pickleBrine, opacity: 0.48 }),
    path('M -25 -103 C -32 -77 -29 -32 -19 -3 M 11 -106 C 6 -72 9 -35 20 -4', { fill: 'none', stroke: p.pickleDark, 'stroke-width': 13, 'stroke-linecap': 'round', opacity: 0.75 }),
    line(49, -116, 99, -40, { stroke: '#e5c17b', 'stroke-width': 5, 'stroke-linecap': 'round' }),
    line(39, -104, 92, -27, { stroke: '#e5c17b', 'stroke-width': 5, 'stroke-linecap': 'round' }),
    line(64, -95, 52, -83, { stroke: '#e5c17b', 'stroke-width': 4, 'stroke-linecap': 'round' }),
    line(76, -76, 63, -64, { stroke: '#e5c17b', 'stroke-width': 4, 'stroke-linecap': 'round' }),
    line(87, -57, 74, -45, { stroke: '#e5c17b', 'stroke-width': 4, 'stroke-linecap': 'round' }),
    path('M -36 -113 C -47 -83 -43 -29 -31 -2', { fill: 'none', stroke: '#e4fff8', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.42 }),
  ].join(''));
}

export function drawDoorWitnesses(): string {
  const ketchup = g({ transform: 'translate(64 548) rotate(-4)', filter: 'url(#foodShadow)' }, [
    ellipse(0, 66, 34, 9, { fill: p.shadow, opacity: 0.4 }),
    path('M -22 -54 L 22 -54 L 29 54 Q 0 70 -29 54 Z', { fill: p.ketchup, stroke: p.ink, 'stroke-width': 4 }),
    rect(-15, -79, 30, 27, { rx: 6, fill: '#d9e5e8', stroke: p.ink, 'stroke-width': 4 }),
    path('M -14 -26 Q 0 -37 16 -26 L 15 9 Q 0 18 -15 9 Z', { fill: '#f4ead2', opacity: 0.82, stroke: p.ink, 'stroke-width': 2.5 }),
    circle(-7, -11, 3.1, { fill: p.ink }),
    circle(8, -11, 3.1, { fill: p.ink }),
    path('M -5 3 Q 1 7 8 3', { fill: 'none', stroke: p.ink, 'stroke-width': 2.2, 'stroke-linecap': 'round' }),
  ].join(''));
  const mustard = g({ transform: 'translate(963 553) rotate(5)', filter: 'url(#foodShadow)' }, [
    ellipse(0, 66, 34, 9, { fill: p.shadow, opacity: 0.4 }),
    path('M -22 -54 L 22 -54 L 29 54 Q 0 70 -29 54 Z', { fill: p.mustard, stroke: p.ink, 'stroke-width': 4 }),
    rect(-15, -79, 30, 27, { rx: 6, fill: '#e8eef0', stroke: p.ink, 'stroke-width': 4 }),
    path('M -14 -26 Q 0 -37 16 -26 L 15 9 Q 0 18 -15 9 Z', { fill: '#fff1c8', opacity: 0.86, stroke: p.ink, 'stroke-width': 2.5 }),
    circle(-7, -11, 3.1, { fill: p.ink }),
    circle(8, -11, 3.1, { fill: p.ink }),
    ellipse(1, 3, 5, 7, { fill: '#2a1418' }),
  ].join(''));
  return ketchup + mustard;
}
