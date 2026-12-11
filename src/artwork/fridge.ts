import { circle, ellipse, g, line, path, polygon, rect } from './svg.ts';
import { palette as p } from './palette.ts';

export function fridgeDefs(): string {
  return `
    <linearGradient id="kitchenGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#081426"/>
      <stop offset="0.62" stop-color="#030711"/>
      <stop offset="1" stop-color="#01030a"/>
    </linearGradient>
    <linearGradient id="gasketGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2f3a52"/>
      <stop offset="0.24" stop-color="#111a2a"/>
      <stop offset="0.78" stop-color="#070c16"/>
      <stop offset="1" stop-color="#1b2436"/>
    </linearGradient>
    <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${p.backWallTop}"/>
      <stop offset="0.45" stop-color="${p.backWallMid}"/>
      <stop offset="1" stop-color="${p.backWallLow}"/>
    </linearGradient>
    <radialGradient id="bulbGlow" cx="50%" cy="4%" r="76%">
      <stop offset="0" stop-color="#fff3ae" stop-opacity="0.86"/>
      <stop offset="0.18" stop-color="#ffd36a" stop-opacity="0.43"/>
      <stop offset="0.44" stop-color="#6db7d3" stop-opacity="0.12"/>
      <stop offset="1" stop-color="#06101f" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="bulbCore" cx="45%" cy="34%" r="66%">
      <stop offset="0" stop-color="#fffbe1"/>
      <stop offset="0.55" stop-color="#ffe083"/>
      <stop offset="1" stop-color="#d98b2e"/>
    </radialGradient>
    <linearGradient id="shelfGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d6f6ff" stop-opacity="0.36"/>
      <stop offset="0.55" stop-color="#87c9dc" stop-opacity="0.15"/>
      <stop offset="1" stop-color="#366275" stop-opacity="0.28"/>
    </linearGradient>
    <linearGradient id="drawerGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a9e8f4" stop-opacity="0.32"/>
      <stop offset="0.48" stop-color="#59a7c1" stop-opacity="0.18"/>
      <stop offset="1" stop-color="#1a4158" stop-opacity="0.38"/>
    </linearGradient>
    <linearGradient id="beamGrad" gradientUnits="userSpaceOnUse" x1="620" y1="604" x2="320" y2="598">
      <stop offset="0" stop-color="#fff8bf" stop-opacity="0.88"/>
      <stop offset="0.24" stop-color="#ffe28a" stop-opacity="0.58"/>
      <stop offset="0.68" stop-color="#ffd05b" stop-opacity="0.3"/>
      <stop offset="1" stop-color="#ffd05b" stop-opacity="0.08"/>
    </linearGradient>
    <radialGradient id="vignette" cx="50%" cy="52%" r="71%">
      <stop offset="0" stop-color="#000000" stop-opacity="0"/>
      <stop offset="0.63" stop-color="#000000" stop-opacity="0.08"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0.68"/>
    </radialGradient>
    <linearGradient id="glassJar" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#c9fff6" stop-opacity="0.56"/>
      <stop offset="0.4" stop-color="#4fbfae" stop-opacity="0.34"/>
      <stop offset="1" stop-color="#0e5d5f" stop-opacity="0.58"/>
    </linearGradient>
    <linearGradient id="pickleGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#62ad4b"/>
      <stop offset="0.45" stop-color="#3f8d3f"/>
      <stop offset="1" stop-color="#286b34"/>
    </linearGradient>
    <linearGradient id="milkGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="0.58" stop-color="#f3f7f0"/>
      <stop offset="1" stop-color="#cfdee2"/>
    </linearGradient>
    <radialGradient id="eggGrad" cx="36%" cy="24%" r="82%">
      <stop offset="0" stop-color="#fff9e8"/>
      <stop offset="0.65" stop-color="#f2e8d0"/>
      <stop offset="1" stop-color="#c9bda5"/>
    </radialGradient>
    <radialGradient id="feltGrad" cx="48%" cy="35%" r="78%">
      <stop offset="0" stop-color="#27ad6e"/>
      <stop offset="0.62" stop-color="#168353"/>
      <stop offset="1" stop-color="#0a4a32"/>
    </radialGradient>
    <filter id="softBlur" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="10"/>
    </filter>
    <filter id="smallBlur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3"/>
    </filter>
    <filter id="foodShadow" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#01040c" flood-opacity="0.55"/>
    </filter>
    <clipPath id="fridgeClip"><rect x="78" y="56" width="868" height="908" rx="34"/></clipPath>
  `;
}

function condensation(): string {
  const drops = [
    [190, 158, 4], [232, 201, 2.8], [768, 226, 3.4], [828, 278, 2.4],
    [161, 414, 3], [846, 432, 4], [207, 543, 2.6], [790, 532, 3.2],
    [318, 126, 2.4], [681, 126, 2.6], [862, 642, 2.7], [171, 685, 3.1],
  ];
  return drops.map(([x, y, r]) =>
    circle(x, y, r, {
      fill: p.condensation,
      opacity: 0.22,
    }) + circle(x - r * 0.3, y - r * 0.35, r * 0.28, { fill: '#efffff', opacity: 0.42 }),
  ).join('');
}

function wallRibs(): string {
  const ribs: string[] = [];
  for (const x of [180, 300, 420, 540, 660, 780]) {
    ribs.push(line(x, 104, x, 910, {
      stroke: '#6ea3b6', 'stroke-width': 2, opacity: 0.08,
    }));
  }
  for (const y of [214, 430, 648, 842]) {
    ribs.push(line(142, y, 882, y, {
      stroke: '#d6f5ff', 'stroke-width': 2, opacity: 0.045,
    }));
  }
  return ribs.join('');
}

function magneticTimer(): string {
  return g({ transform: 'translate(807 150) rotate(7)', filter: 'url(#foodShadow)' }, [
    circle(0, 0, 35, { fill: '#f3e4c6', stroke: '#8c7660', 'stroke-width': 5 }),
    circle(0, 0, 25, { fill: '#fff5d9', stroke: '#d0b995', 'stroke-width': 2 }),
    line(0, -22, 0, -17, { stroke: '#8c7660', 'stroke-width': 2, 'stroke-linecap': 'round' }),
    line(22, 0, 17, 0, { stroke: '#8c7660', 'stroke-width': 2, 'stroke-linecap': 'round' }),
    line(0, 22, 0, 17, { stroke: '#8c7660', 'stroke-width': 2, 'stroke-linecap': 'round' }),
    line(-22, 0, -17, 0, { stroke: '#8c7660', 'stroke-width': 2, 'stroke-linecap': 'round' }),
    line(0, 0, 0, -18, { stroke: p.ink, 'stroke-width': 4, 'stroke-linecap': 'round' }),
    line(0, 0, 16, 0, { stroke: p.ink, 'stroke-width': 4, 'stroke-linecap': 'round' }),
    circle(0, 0, 3.5, { fill: p.ink }),
  ].join(''));
}

function shelfBackPlane(y: number): string {
  const surface = polygon(
    `138,${y - 14} 886,${y - 14} 912,${y + 8} 112,${y + 8}`,
    { fill: 'url(#shelfGrad)', stroke: '#c8f4ff', 'stroke-width': 2, opacity: 0.84 },
  );
  const wires: string[] = [];
  for (let x = 160; x <= 860; x += 56) {
    wires.push(line(x, y - 12, x - 14, y + 7, {
      stroke: p.wire, 'stroke-width': 2, opacity: 0.28,
    }));
  }
  wires.push(line(126, y + 2, 898, y + 2, {
    stroke: '#e4fbff', 'stroke-width': 3, opacity: 0.35,
  }));
  return surface + wires.join('');
}

export function drawFridgeBack(): string {
  const outer = [
    rect(0, 0, 1024, 1024, { fill: 'url(#kitchenGrad)' }),
    ellipse(517, 1050, 560, 130, { fill: '#000000', opacity: 0.45, filter: 'url(#softBlur)' }),
    rect(35, 24, 954, 976, { rx: 46, fill: 'url(#gasketGrad)' }),
    rect(55, 42, 914, 940, { rx: 39, fill: '#050a13', opacity: 0.96 }),
    rect(78, 56, 868, 908, { rx: 34, fill: 'url(#wallGrad)' }),
  ].join('');

  const cavity = g({ 'clip-path': 'url(#fridgeClip)' }, [
    rect(78, 56, 868, 908, { fill: 'url(#wallGrad)' }),
    rect(78, 56, 868, 908, { fill: 'url(#bulbGlow)' }),
    polygon('78,56 143,88 137,934 78,964', { fill: '#07111f', opacity: 0.72 }),
    polygon('946,56 881,88 887,934 946,964', { fill: '#050c17', opacity: 0.74 }),
    polygon('78,56 946,56 884,96 140,96', { fill: '#223c55', opacity: 0.34 }),
    wallRibs(),
    condensation(),
    shelfBackPlane(322),
    shelfBackPlane(762),
    line(151, 118, 151, 900, { stroke: '#9fcbd7', 'stroke-width': 5, opacity: 0.18 }),
    line(873, 118, 873, 900, { stroke: '#9fcbd7', 'stroke-width': 5, opacity: 0.18 }),
    magneticTimer(),
  ].join(''));

  const bulb = g({ filter: 'url(#foodShadow)' }, [
    path('M 464 58 L 560 58 L 548 108 Q 512 125 476 108 Z', { fill: '#6e8391', stroke: '#263747', 'stroke-width': 5 }),
    ellipse(512, 113, 39, 46, { fill: 'url(#bulbCore)', stroke: '#fff2ad', 'stroke-width': 4 }),
    path('M 488 92 Q 512 79 536 92', { fill: 'none', stroke: '#fff9ce', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.72 }),
    line(492, 139, 532, 139, { stroke: '#b06f2e', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.5 }),
  ].join(''));

  return outer + cavity + bulb;
}

function shelfFront(y: number): string {
  const rods: string[] = [];
  for (let x = 143; x <= 885; x += 38) {
    rods.push(line(x, y + 9, x + 6, y + 27, {
      stroke: '#d5f7ff', 'stroke-width': 2.2, opacity: 0.42,
    }));
  }
  return [
    polygon(`112,${y + 8} 912,${y + 8} 904,${y + 35} 120,${y + 35}`, {
      fill: 'url(#shelfGrad)', stroke: '#d8f8ff', 'stroke-width': 2.5, opacity: 0.93,
    }),
    line(121, y + 14, 903, y + 14, { stroke: '#f2feff', 'stroke-width': 3, opacity: 0.45 }),
    rods.join(''),
  ].join('');
}

function drawer(x: number, width: number, veggieKind: 'greens' | 'roots'): string {
  const silhouettes = veggieKind === 'greens'
    ? [
        path('M 35 82 C 24 43 48 20 83 35 C 107 7 143 25 139 61 C 170 62 180 96 151 112 L 52 116 C 35 109 29 96 35 82 Z', { fill: '#1b7b4b', opacity: 0.54 }),
        ellipse(103, 103, 48, 16, { fill: '#45a852', opacity: 0.32 }),
        ellipse(83, 76, 8, 10, { fill: '#effff7', opacity: 0.64 }),
        ellipse(113, 77, 8, 10, { fill: '#effff7', opacity: 0.64 }),
        circle(86, 74, 3, { fill: p.ink, opacity: 0.78 }),
        circle(116, 75, 3, { fill: p.ink, opacity: 0.78 }),
        path('M 93 91 Q 102 96 112 91', { fill: 'none', stroke: '#062315', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.52 }),
      ].join('')
    : [
        path('M 40 105 L 96 79 Q 112 76 108 91 L 50 112 Z', { fill: '#f29b3f', opacity: 0.8 }),
        path('M 102 101 L 164 77 Q 180 75 174 91 L 112 110 Z', { fill: '#f5a849', opacity: 0.7 }),
        path('M 98 76 Q 110 48 125 74 M 158 75 Q 171 48 185 76', { fill: 'none', stroke: '#49b95a', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.68 }),
        ellipse(74, 86, 5.5, 7, { fill: '#fff6dd', opacity: 0.66 }),
        ellipse(91, 84, 5.5, 7, { fill: '#fff6dd', opacity: 0.66 }),
        circle(76, 84, 2.1, { fill: p.ink, opacity: 0.8 }),
        circle(93, 83, 2.1, { fill: p.ink, opacity: 0.8 }),
        line(132, 84, 151, 86, { stroke: '#73351f', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.62 }),
        line(132, 93, 153, 94, { stroke: '#73351f', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.5 }),
      ].join('');
  return g({ transform: `translate(${x} 820)` }, [
    rect(0, 0, width, 126, { rx: 20, fill: 'url(#drawerGrad)', stroke: '#bceeff', 'stroke-width': 3, opacity: 0.9 }),
    silhouettes,
    rect(38, 15, width - 76, 17, { rx: 8, fill: '#d8f8ff', opacity: 0.28 }),
    path(`M ${width * 0.32} 45 Q ${width * 0.5} 62 ${width * 0.68} 45`, { fill: 'none', stroke: '#e7fbff', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0.38 }),
  ].join(''));
}

function sideDoorBins(): string {
  const left = g({ opacity: 0.94 }, [
    polygon('0,258 66,293 84,881 0,932', { fill: '#07101d', opacity: 0.88 }),
    polygon('24,392 92,419 99,564 19,548', { fill: '#18324a', stroke: '#5f93a7', 'stroke-width': 3, opacity: 0.9 }),
    polygon('17,636 101,652 104,824 10,830', { fill: '#152c42', stroke: '#5f93a7', 'stroke-width': 3, opacity: 0.9 }),
  ].join(''));
  const right = g({ opacity: 0.94 }, [
    polygon('1024,258 958,293 940,881 1024,932', { fill: '#060d18', opacity: 0.9 }),
    polygon('1000,392 932,419 925,564 1005,548', { fill: '#18324a', stroke: '#5f93a7', 'stroke-width': 3, opacity: 0.9 }),
    polygon('1007,636 923,652 920,824 1014,830', { fill: '#152c42', stroke: '#5f93a7', 'stroke-width': 3, opacity: 0.9 }),
  ].join(''));
  return left + right;
}

export function drawFridgeFront(): string {
  return [
    shelfFront(322),
    shelfFront(762),
    drawer(143, 357, 'greens'),
    drawer(524, 357, 'roots'),
    sideDoorBins(),
    rect(0, 0, 1024, 1024, { fill: 'url(#vignette)', 'pointer-events': 'none' }),
  ].join('');
}
